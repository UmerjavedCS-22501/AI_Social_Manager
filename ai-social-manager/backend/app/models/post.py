from sqlalchemy import Column, String, Text, ForeignKey, DateTime, Enum, Integer
from sqlalchemy.dialects.postgresql import UUID
from app.database import Base
from datetime import datetime
import uuid
import enum

class PostStatus(str, enum.Enum):
    draft = "draft"
    approved = "approved"
    published = "published"
    failed = "failed"

class Post(Base):
    __tablename__ = "posts"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True)
    caption_fb = Column(Text)
    caption_ig = Column(Text)
    caption_tiktok = Column(Text)
    image_url = Column(String)
    image_prompt = Column(Text)
    status = Column(Enum(PostStatus, name="post_status"), default=PostStatus.draft)
    scheduled_at = Column(DateTime(timezone=True))
    published_at = Column(DateTime(timezone=True))
    fb_post_id = Column(String(255))
    ig_post_id = Column(String(255))
    reach = Column(Integer, default=0)
    impressions = Column(Integer, default=0)
    likes = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)

class PostQueue(Base):
    __tablename__ = "post_queue"
    
    id = Column(Integer, primary_key=True, index=True)
    post_id = Column(UUID(as_uuid=True), ForeignKey("posts.id", ondelete="CASCADE"), index=True)
    platform = Column(String(50), nullable=False)
    scheduled_time = Column(DateTime(timezone=True), nullable=False)
    retry_count = Column(Integer, default=0)
    last_error = Column(Text)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
