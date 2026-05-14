from sqlalchemy import Column, String, Text, ForeignKey, DateTime, Enum, Boolean
from sqlalchemy.dialects.postgresql import UUID
from app.database import Base
from datetime import datetime
import uuid
import enum

class CommentCategory(str, enum.Enum):
    PRICE_QUERY = "price_query"
    ORDER_QUERY = "order_query"
    COMPLAINT = "complaint"
    COMPLIMENT = "compliment"
    SPAM = "spam"
    OTHER = "other"

class Comment(Base):
    __tablename__ = "comments"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True)
    post_id = Column(UUID(as_uuid=True), ForeignKey("posts.id", ondelete="CASCADE"), index=True)
    platform_comment_id = Column(String(255), unique=True)
    commenter_name = Column(String(255))
    comment_text = Column(Text)
    category = Column(Enum(CommentCategory), default=CommentCategory.OTHER)
    reply_text = Column(Text)
    replied_at = Column(DateTime(timezone=True))
    is_flagged = Column(Boolean, default=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
