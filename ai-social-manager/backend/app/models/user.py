from sqlalchemy import Column, String, Boolean, ForeignKey, DateTime, Enum, Integer
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID
from app.database import Base
from datetime import datetime
import uuid
import enum

class UserPlan(str, enum.Enum):
    starter = "starter"
    growth = "growth"
    pro = "pro"

class BusinessType(str, enum.Enum):
    restaurant = "restaurant"
    boutique = "boutique"
    salon = "salon"
    property = "property"
    electronics = "electronics"
    other = "other"

class BrandTone(str, enum.Enum):
    professional = "professional"
    funny = "funny"
    inspirational = "inspirational"
    casual = "casual"

class LanguagePreference(str, enum.Enum):
    urdu = "urdu"
    english = "english"
    mix = "mix"

class User(Base):
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    name = Column(String)
    phone = Column(String(20))
    plan = Column(Enum(UserPlan, name="user_plan"), default=UserPlan.starter)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    
    businesses = relationship("Business", back_populates="owner", cascade="all, delete-orphan")

class Business(Base):
    __tablename__ = "businesses"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), index=True)
    name = Column(String, nullable=False)
    type = Column(Enum(BusinessType, name="business_type"), default=BusinessType.other)
    city = Column(String(100))
    logo_url = Column(String)
    primary_color = Column(String(20))
    secondary_color = Column(String(20))
    tone = Column(Enum(BrandTone, name="brand_tone"), default=BrandTone.professional)
    language_pref = Column(Enum(LanguagePreference, name="language_preference"), default=LanguagePreference.english)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    
    owner = relationship("User", back_populates="businesses")
