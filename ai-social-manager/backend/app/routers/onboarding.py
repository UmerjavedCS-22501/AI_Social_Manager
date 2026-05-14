from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.database import get_db
from app.models.user import User, Business
from app.schemas.user import BusinessCreate, Business as BusinessSchema
from app.utils.jwt import get_current_user
from typing import Any

router = APIRouter()

def create_response(success: bool, data: Any = None, message: str = ""):
    return {
        "success": success,
        "data": data,
        "message": message
    }

@router.post("/setup")
async def setup_business(
    business_data: BusinessCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """
    Creates or updates the business profile for the current user.
    This is called during the professional onboarding wizard.
    """
    # Check if business already exists for this user
    result = await db.execute(select(Business).where(Business.user_id == current_user.id))
    existing_business = result.scalars().first()
    
    if existing_business:
        # Update existing
        for key, value in business_data.model_dump().items():
            setattr(existing_business, key, value)
        await db.commit()
        await db.refresh(existing_business)
        return create_response(True, BusinessSchema.model_validate(existing_business), "Business profile updated")
    
    # Create new business record
    new_business = Business(
        user_id=current_user.id,
        **business_data.model_dump()
    )
    db.add(new_business)
    try:
        await db.commit()
        await db.refresh(new_business)
        return create_response(True, BusinessSchema.model_validate(new_business), "Business profile created")
    except Exception as e:
        await db.rollback()
        raise HTTPException(status_code=500, detail=create_response(False, None, f"Failed to save business profile: {str(e)}"))

@router.post("/connect-social")
async def connect_social(current_user: User = Depends(get_current_user)):
    # Placeholder for Meta OAuth flow initiation
    return create_response(True, {"url": "https://facebook.com/dialog/oauth?client_id=YOUR_APP_ID&redirect_uri=YOUR_REDIRECT_URI"})
