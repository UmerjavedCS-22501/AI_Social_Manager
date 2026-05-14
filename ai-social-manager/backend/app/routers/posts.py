from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete, update
from app.database import get_db
from app.models.user import User, Business
from app.models.post import Post, PostStatus
from app.schemas.post import PostCreate, Post as PostSchema, PostBase
from app.utils.jwt import get_current_user
from app.services.groq_service import generate_weekly_content, generate_single_post
from app.services.image_service import process_post_image
from typing import List, Optional, Any
from datetime import datetime, timedelta
from uuid import UUID

router = APIRouter()

def create_response(success: bool, data: Any = None, message: str = ""):
    return {
        "success": success,
        "data": data,
        "message": message
    }

@router.post("/generate-weekly")
async def create_weekly_plan(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    # Fetch business profile
    result = await db.execute(select(Business).where(Business.user_id == current_user.id))
    business = result.scalars().first()
    
    if not business:
        raise HTTPException(status_code=400, detail=create_response(False, None, "Business profile not found. Please complete onboarding first."))
    
    business_profile = {
        "name": business.name,
        "type": business.type.value,
        "city": business.city,
        "tone": business.tone.value,
        "language_pref": business.language_pref.value
    }
    
    # Generate content
    posts_data = await generate_weekly_content(business_profile)
    
    if not posts_data:
        raise HTTPException(status_code=500, detail=create_response(False, None, "Failed to generate content from AI."))
    
    # Save as drafts
    created_posts = []
    today = datetime.utcnow()
    for i, p in enumerate(posts_data):
        new_post = Post(
            user_id=current_user.id,
            caption_fb=p.get("caption_fb"),
            caption_ig=p.get("caption_ig"),
            image_prompt=p.get("image_prompt"),
            status=PostStatus.DRAFT,
            scheduled_at=today + timedelta(days=i+1)
        )
        db.add(new_post)
        created_posts.append(new_post)
        
    await db.commit()
    for p in created_posts: await db.refresh(p)
    
    return create_response(True, [PostSchema.model_validate(p) for p in created_posts], f"Successfully generated 7 draft posts for {business.name}")

@router.post("/generate-single")
async def create_single_ai_post(
    topic: str,
    platform: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Business).where(Business.user_id == current_user.id))
    business = result.scalars().first()
    
    if not business:
        raise HTTPException(status_code=400, detail="Business not found")
        
    business_profile = {
        "name": business.name,
        "type": business.type.value,
        "city": business.city,
        "tone": business.tone.value,
        "language_pref": business.language_pref.value
    }
    
    ai_post = await generate_single_post(topic, business_profile, platform)
    
    # Create draft
    new_post = Post(
        user_id=current_user.id,
        caption_fb=ai_post.get("caption") if platform == "facebook" else None,
        caption_ig=ai_post.get("caption") if platform == "instagram" else None,
        image_prompt=ai_post.get("image_prompt"),
        status=PostStatus.DRAFT
    )
    db.add(new_post)
    await db.commit()
    await db.refresh(new_post)
    
    return create_response(True, PostSchema.model_validate(new_post), "Single post generated and saved as draft")

@router.get("/", response_model=dict)
async def list_posts(
    status: Optional[PostStatus] = None,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    query = select(Post).where(Post.user_id == current_user.id)
    if status:
        query = query.where(Post.status == status)
    
    query = query.order_by(Post.created_at.desc())
    result = await db.execute(query)
    posts = result.scalars().all()
    
    return create_response(True, [PostSchema.model_validate(p) for p in posts], "Posts fetched successfully")

@router.patch("/{post_id}/approve")
async def approve_post(
    post_id: UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Post).where(Post.id == post_id, Post.user_id == current_user.id))
    post = result.scalars().first()
    
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    post.status = PostStatus.APPROVED
    await db.commit()
    
    return create_response(True, None, "Post approved for scheduling")

@router.patch("/{post_id}/reject")
async def reject_post(
    post_id: UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Post).where(Post.id == post_id, Post.user_id == current_user.id))
    post = result.scalars().first()
    
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    post.status = PostStatus.DRAFT
    await db.commit()
    
    return create_response(True, None, "Post moved back to drafts")

@router.delete("/{post_id}")
async def delete_post(
    post_id: UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(delete(Post).where(Post.id == post_id, Post.user_id == current_user.id))
    if result.rowcount == 0:
        raise HTTPException(status_code=404, detail="Post not found")
    
    await db.commit()
    return create_response(True, None, "Post deleted successfully")

@router.post("/{post_id}/generate-image")
async def generate_post_image(
    post_id: UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Post).where(Post.id == post_id, Post.user_id == current_user.id))
    post = result.scalars().first()
    
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
        
    if not post.image_prompt:
        raise HTTPException(status_code=400, detail="Post has no image prompt")
        
    # Get business profile for branding
    biz_result = await db.execute(select(Business).where(Business.user_id == current_user.id))
    business = biz_result.scalars().first()
    
    brand_config = {
        "business_name": business.name if business else "My Business",
        "primary_color": business.primary_color if business else "#2563EB",
        "secondary_color": business.secondary_color if business else "#10B981",
        "logo_url": None # TODO: Add logo support if needed
    }
    
    image_url = process_post_image(post.image_prompt, brand_config)
    
    if not image_url:
        raise HTTPException(status_code=500, detail="Failed to generate image")
        
    post.image_url = image_url
    await db.commit()
    await db.refresh(post)
    
    return create_response(True, PostSchema.model_validate(post), "Image generated successfully")
