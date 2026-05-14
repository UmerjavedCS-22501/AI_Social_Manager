from sqlalchemy import Column, Integer, String, Date, ForeignKey, DateTime, Numeric, Boolean
from sqlalchemy.dialects.postgresql import UUID
from app.database import Base
from datetime import datetime

class Analytics(Base):
    __tablename__ = "analytics"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True)
    date = Column(Date, nullable=False, index=True)
    platform = Column(String(50), nullable=False)
    reach = Column(Integer, default=0)
    impressions = Column(Integer, default=0)
    new_followers = Column(Integer, default=0)
    engagement_rate = Column(Numeric(5, 2), default=0)
    post_count = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)

class Hashtag(Base):
    __tablename__ = "hashtags"
    
    id = Column(Integer, primary_key=True, index=True)
    tag = Column(String(100), unique=True, nullable=False)
    category = Column(String(100))
    use_count = Column(Integer, default=0)
    last_trending = Column(DateTime(timezone=True))
    is_trending = Column(Boolean, default=False)
