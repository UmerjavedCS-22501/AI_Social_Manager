from pydantic import BaseModel, EmailStr, ConfigDict, Field
from typing import Optional, List
from datetime import datetime
from uuid import UUID
from app.models.user import UserPlan, BusinessType, BrandTone, LanguagePreference

class UserBase(BaseModel):
    email: EmailStr
    name: Optional[str] = None
    phone: Optional[str] = None

class UserCreate(UserBase):
    password: str = Field(..., min_length=8, max_length=72)

class User(UserBase):
    id: UUID
    plan: UserPlan
    is_active: bool
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class Token(BaseModel):
    access_token: str
    token_type: str

class BusinessBase(BaseModel):
    name: str
    type: BusinessType
    city: Optional[str] = None
    logo_url: Optional[str] = None
    primary_color: Optional[str] = None
    secondary_color: Optional[str] = None
    tone: BrandTone
    language_pref: LanguagePreference

class BusinessCreate(BusinessBase):
    pass

class Business(BusinessBase):
    id: int
    user_id: UUID
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)
