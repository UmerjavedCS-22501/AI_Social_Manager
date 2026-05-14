from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime
from uuid import UUID
from app.models.comment import CommentCategory

class CommentBase(BaseModel):
    platform_comment_id: str
    commenter_name: str
    comment_text: str
    category: CommentCategory
    reply_text: Optional[str] = None
    replied_at: Optional[datetime] = None
    is_flagged: bool = False
    is_read: bool = False

class CommentCreate(CommentBase):
    user_id: UUID
    post_id: UUID

class Comment(CommentBase):
    id: UUID
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)
