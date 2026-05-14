import json
import time
import asyncio
from typing import List, Dict, Any, Optional
from groq import Groq
from app.config import settings
from app.utils.logger import logger

client = Groq(api_key=settings.GROQ_API_KEY)
MODEL = "llama-3.3-70b-versatile"

async def groq_request_with_retry(messages: List[Dict], temperature: float, max_tokens: int, retries: int = 3) -> Optional[Dict]:
    for i in range(retries):
        try:
            start_time = time.time()
            completion = client.chat.completions.create(
                model=MODEL,
                messages=messages,
                temperature=temperature,
                max_tokens=max_tokens,
                response_format={"type": "json_object"}
            )
            
            # Log usage
            duration = time.time() - start_time
            usage = completion.usage
            logger.info(f"Groq API call successful. Model: {MODEL}, Duration: {duration:.2f}s, Tokens: {usage.total_tokens} (Prompt: {usage.prompt_tokens}, Completion: {usage.completion_tokens})")
            
            return json.loads(completion.choices[0].message.content)
            
        except Exception as e:
            logger.error(f"Groq API Error (Attempt {i+1}/{retries}): {e}")
            if "rate_limit" in str(e).lower() and i < retries - 1:
                await asyncio.sleep(2)
                continue
            if i == retries - 1:
                raise e
            await asyncio.sleep(1)
    return None

async def generate_weekly_content(business_profile: Dict[str, Any]) -> List[Dict]:
    system_prompt = f"""
    You are an expert Social Media Manager for Pakistani businesses. 
    Generate a 7-day social media content plan (Mon-Sun) for the following business:
    Name: {business_profile.get('name')}
    Type: {business_profile.get('type')}
    City: {business_profile.get('city')}
    Tone: {business_profile.get('tone')}
    Language Preference: {business_profile.get('language_pref')}

    Guidelines:
    1. Context: Use Pakistan-specific cultural references, local events, or seasonal context.
    2. Language: If language_pref is 'mix', use an Urdu-English (Roman Urdu) blend that sounds natural to Pakistanis.
    3. Content: 
       - Mon-Sun schedule.
       - Each post needs a theme, caption_fb (150-200 words), caption_ig (100-150 words), and image_prompt.
       - Always include a relevant Call-To-Action (CTA) at the end of captions.
    4. Hashtags: Exactly 12 hashtags (6 Urdu/Roman Urdu + 6 English).
    5. Output: Return ONLY a JSON object with a key "posts" containing a list of 7 post objects.
    """
    
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": "Generate the 7-day plan now."}
    ]
    
    response = await groq_request_with_retry(messages, temperature=0.7, max_tokens=2000)
    return response.get("posts", []) if response else []

async def classify_comment(comment_text: str, business_context: Dict[str, Any]) -> Dict:
    system_prompt = f"""
    Analyze the following social media comment for a business in Pakistan.
    Business Name: {business_context.get('name')}
    Tone: {business_context.get('tone')}

    Classify the comment into one of these categories: price_query, order_query, complaint, compliment, spam, other.
    
    Return a JSON object with:
    - category: The chosen category.
    - suggested_reply: A natural reply in the SAME language as the comment, following the brand tone.
    - confidence: A score from 0.0 to 1.0.
    - should_flag: Boolean (True if complaint, abusive, or highly negative).
    """
    
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": f"Comment: \"{comment_text}\""}
    ]
    
    response = await groq_request_with_retry(messages, temperature=0.3, max_tokens=500)
    return response if response else {"category": "other", "suggested_reply": "", "confidence": 0, "should_flag": False}

async def generate_single_post(topic: str, business_profile: Dict[str, Any], platform: str) -> Dict:
    system_prompt = f"""
    Generate a single social media post about '{topic}' for:
    Business: {business_profile.get('name')} ({business_profile.get('type')})
    Platform: {platform}
    Tone: {business_profile.get('tone')}
    Language: {business_profile.get('language_pref')}

    Return JSON with:
    - caption: Engaging caption for {platform}.
    - hashtags: List of 10 relevant hashtags.
    - image_prompt: Detailed prompt for image generation.
    """
    
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": "Generate the post."}
    ]
    
    response = await groq_request_with_retry(messages, temperature=0.7, max_tokens=500)
    return response if response else {}

async def generate_comment_reply(comment: str, category: str, business_profile: Dict[str, Any]) -> str:
    system_prompt = f"""
    Generate a natural, brand-consistent reply to a customer comment.
    Comment: "{comment}"
    Category: {category}
    Business Name: {business_profile.get('name')}
    Tone: {business_profile.get('tone')}

    Rules:
    - Reply in the SAME language as the comment.
    - Be helpful and polite.
    - Keep it concise.
    - Return JSON with key "reply".
    """
    
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": "Generate reply."}
    ]
    
    response = await groq_request_with_retry(messages, temperature=0.5, max_tokens=300)
    return response.get("reply", "") if response else ""
