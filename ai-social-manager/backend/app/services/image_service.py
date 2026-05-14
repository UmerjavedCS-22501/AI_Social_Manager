import os
import requests
import logging
import base64
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from app.config import settings
from typing import Optional
import httpx

logger = logging.getLogger(__name__)

# Font Configuration
FONT_DIR = "/tmp/fonts/"
NOTO_SANS_URL = "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoSans/NotoSans-Bold.ttf"
NOTO_URDU_URL = "https://github.com/googlefonts/noto-fonts/raw/main/hinted/ttf/NotoNastaliqUrdu/NotoNastaliqUrdu-Regular.ttf"

def get_font(font_type: str = "sans", size: int = 48):
    """Download and cache fonts if they don't exist, then return ImageFont object."""
    if not os.path.exists(FONT_DIR):
        os.makedirs(FONT_DIR, exist_ok=True)
    
    font_filename = "NotoSans-Bold.ttf" if font_type == "sans" else "NotoNastaliqUrdu-Regular.ttf"
    font_path = os.path.join(FONT_DIR, font_filename)
    url = NOTO_SANS_URL if font_type == "sans" else NOTO_URDU_URL

    if not os.path.exists(font_path):
        logger.info(f"Downloading font: {font_filename}")
        try:
            response = requests.get(url)
            response.raise_for_status()
            with open(font_path, "wb") as f:
                f.write(response.content)
        except Exception as e:
            logger.error(f"Failed to download font: {e}")
            return ImageFont.load_default()

    try:
        return ImageFont.truetype(font_path, size)
    except Exception as e:
        logger.error(f"Error loading font {font_filename}: {e}")
        return ImageFont.load_default()

def generate_base_image(prompt: str, style: str = "social_media") -> bytes:
    """Calls local AUTOMATIC1111 API to generate a base image."""
    # Use environment variable for SD URL, default to localhost
    sd_url = os.getenv("SD_API_URL", "http://localhost:7860")
    endpoint = f"{sd_url}/sdapi/v1/txt2img"
    
    logger.info(f"Generating image via AUTOMATIC1111: {endpoint}")

    payload = {
        "prompt": f"{prompt}, professional photography, high resolution, masterpiece, social media style",
        "negative_prompt": "blurry, low quality, watermark, text, signature, deformed, ugly, bad anatomy",
        "steps": 25,
        "cfg_scale": 7,
        "width": 1024,
        "height": 1024,
        "sampler_name": "DPM++ 2M Karras",
        "batch_size": 1
    }

    try:
        # AUTOMATIC1111 usually doesn't need auth unless configured
        response = requests.post(endpoint, json=payload, timeout=120)
        response.raise_for_status()
        data = response.json()
        
        # AUTOMATIC1111 returns a list of base64 images in 'images'
        if "images" in data and len(data["images"]) > 0:
            image_base64 = data["images"][0]
            return base64.b64decode(image_base64)
        else:
            raise ValueError("No images returned from Stable Diffusion API")
            
    except Exception as e:
        logger.error(f"Error generating image from Stable Diffusion (A1111): {e}")
        # Fallback to Stability AI if API key exists, otherwise placeholder
        api_key = os.getenv("STABILITY_API_KEY")
        if api_key and api_key != "your_stability_api_key":
            logger.info("Attempting Stability AI fallback...")
            return generate_base_image_stability(prompt)
        
        return create_placeholder_image("#2563EB", "AI Generation Error")

def generate_base_image_stability(prompt: str) -> bytes:
    """Fallback: Calls Stability AI API if local SD is unavailable."""
    api_key = os.getenv("STABILITY_API_KEY")
    url = "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image"
    
    headers = {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
    }

    body = {
        "text_prompts": [
            {"text": prompt, "weight": 1.0},
            {"text": "blurry, low quality, watermark, text, signature", "weight": -1.0}
        ],
        "cfg_scale": 7,
        "height": 1024,
        "width": 1024,
        "samples": 1,
        "steps": 30,
    }

    try:
        response = requests.post(url, headers=headers, json=body)
        response.raise_for_status()
        data = response.json()
        image_base64 = data["artifacts"][0]["base64"]
        return base64.b64decode(image_base64)
    except Exception as e:
        logger.error(f"Stability AI fallback failed: {e}")
        return create_placeholder_image("#2563EB", "Generation Error")

def create_placeholder_image(primary_color: str, text: str) -> bytes:
    """Pillow fallback when AI generation fails."""
    logger.info("Creating placeholder image with Pillow")
    img = Image.new('RGB', (1080, 1080), color=primary_color)
    draw = ImageDraw.Draw(img)
    
    for i in range(0, 1080, 100):
        for j in range(0, 1080, 100):
            draw.ellipse([i, j, i+50, j+50], fill=(255, 255, 255, 20))

    font = get_font("sans", 80)
    bbox = draw.textbbox((0, 0), text, font=font)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((1080-w)/2, (1080-h)/2), text, font=font, fill="white")
    
    img_byte_arr = BytesIO()
    img.save(img_byte_arr, format='PNG')
    return img_byte_arr.getvalue()

def add_brand_overlay(image_bytes: bytes, brand_config: dict) -> bytes:
    """Adds semi-transparent overlay, business name, logo, and border."""
    logger.info("Adding brand overlay to image")
    try:
        img = Image.open(BytesIO(image_bytes)).convert("RGBA")
        img = img.resize((1080, 1080), Image.Resampling.LANCZOS)
        
        overlay = Image.new('RGBA', img.size, (255, 255, 255, 0))
        draw = ImageDraw.Draw(overlay)
        
        primary_color = brand_config.get("primary_color", "#2563EB")
        rgb_color = tuple(int(primary_color.lstrip('#')[i:i+2], 16) for i in (0, 2, 4))
        
        # Overlay bar at bottom
        draw.rectangle([0, 880, 1080, 1080], fill=rgb_color + (102,)) 
        
        business_name = brand_config.get("business_name", "My Business")
        font = get_font("sans", 48)
        draw.text((40, 930), business_name, font=font, fill="white")
        
        logo_url = brand_config.get("logo_url")
        if logo_url:
            try:
                logo_response = requests.get(logo_url)
                logo_response.raise_for_status()
                logo = Image.open(BytesIO(logo_response.content)).convert("RGBA")
                logo = logo.resize((120, 120), Image.Resampling.LANCZOS)
                img.alpha_composite(logo, (940, 940))
            except Exception as e:
                logger.error(f"Failed to add logo: {e}")
        
        img = Image.alpha_composite(img, overlay)
        
        # Border
        draw_final = ImageDraw.Draw(img)
        draw_final.rectangle([0, 0, 1080, 1080], outline=rgb_color, width=4)
        
        final_img = img.convert("RGB")
        img_byte_arr = BytesIO()
        final_img.save(img_byte_arr, format='JPEG', quality=90)
        return img_byte_arr.getvalue()
        
    except Exception as e:
        logger.error(f"Error in add_brand_overlay: {e}")
        return image_bytes

def save_image_to_storage(image_bytes: bytes, filename: str) -> str:
    """Save to local /tmp/ folder."""
    temp_dir = "/tmp/ai_social/"
    if not os.path.exists(temp_dir):
        os.makedirs(temp_dir, exist_ok=True)
        
    file_path = os.path.join(temp_dir, filename)
    try:
        with open(file_path, "wb") as f:
            f.write(image_bytes)
        logger.info(f"Image saved to {file_path}")
        return f"/static/images/{filename}"
    except Exception as e:
        logger.error(f"Failed to save image: {e}")
        return f"data:image/jpeg;base64,{base64.b64encode(image_bytes).decode()}"

def process_post_image(image_prompt: str, brand_config: dict) -> str:
    """Orchestrator: generate_base_image → add_brand_overlay → save."""
    logger.info(f"Processing image for prompt: {image_prompt}")
    try:
        base_image_bytes = generate_base_image(image_prompt)
        branded_image_bytes = add_brand_overlay(base_image_bytes, brand_config)
        filename = f"post_{os.urandom(4).hex()}.jpg"
        image_path = save_image_to_storage(branded_image_bytes, filename)
        return image_path
    except Exception as e:
        logger.error(f"Failed to process post image: {e}")
        return ""
