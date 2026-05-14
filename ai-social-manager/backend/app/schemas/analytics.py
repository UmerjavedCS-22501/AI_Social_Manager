from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime, date
from uuid import UUID
from decimal import Decimal

class AnalyticsBase(BaseModel):
    date: date
    platform: str
    reach: int
    impressions: int
    new_followers: int
    engagement_rate: Decimal
    post_count: int

class Analytics(AnalyticsBase):
    id: int
    user_id: UUID
    
    model_config = ConfigDict(from_attributes=True)

class HashtagBase(BaseModel):
    tag: str
    category: Optional[str] = None

class Hashtag(HashtagBase):
    id: int
    use_count: int
    last_trending: Optional[datetime] = None
    is_trending: bool
    
    model_config = ConfigDict(from_attributes=True)
