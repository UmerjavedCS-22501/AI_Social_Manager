from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime
from uuid import UUID
from app.models.post import PostStatus

class PostBase(BaseModel):
    caption_fb: Optional[str] = None
    caption_ig: Optional[str] = None
    caption_tiktok: Optional[str] = None
    image_url: Optional[str] = None
    image_prompt: Optional[str] = None
    scheduled_at: Optional[datetime] = None

class PostCreate(PostBase):
    user_id: UUID

class Post(PostBase):
    id: UUID
    status: PostStatus
    published_at: Optional[datetime] = None
    fb_post_id: Optional[str] = None
    ig_post_id: Optional[str] = None
    reach: int
    impressions: int
    likes: int
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class PostQueueBase(BaseModel):
    platform: str
    scheduled_time: datetime

class PostQueue(PostQueueBase):
    id: int
    post_id: UUID
    retry_count: int
    last_error: Optional[str] = None
    
    model_config = ConfigDict(from_attributes=True)
