from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.database import get_db
from app.models.user import User
from app.schemas.user import UserCreate, User as UserSchema, Token
from app.utils.jwt import (
    get_password_hash, 
    verify_password, 
    create_access_token, 
    get_current_user
)
from fastapi.security import OAuth2PasswordRequestForm
from typing import Any

router = APIRouter()

def create_response(success: bool, data: Any = None, message: str = ""):
    return {
        "success": success,
        "data": data,
        "message": message
    }

@router.post("/register")
async def register(user_in: UserCreate, db: AsyncSession = Depends(get_db)):
    # Normalize email
    email = user_in.email.lower()
    
    # Password length check
    if len(user_in.password) < 8:
        raise HTTPException(
            status_code=400, 
            detail=create_response(False, None, "Password must be at least 8 characters long")
        )
    
    # Check if user exists
    result = await db.execute(select(User).where(User.email == email))
    if result.scalars().first():
        raise HTTPException(
            status_code=400, 
            detail=create_response(False, None, "Email already registered")
        )
    
    # Create user
    new_user = User(
        email=email,
        hashed_password=get_password_hash(user_in.password),
        name=user_in.name,
        phone=user_in.phone
    )
    db.add(new_user)
    await db.commit()
    await db.refresh(new_user)
    
    # Create token
    access_token = create_access_token(data={"sub": str(new_user.id)})
    
    return create_response(True, {
        "access_token": access_token,
        "token_type": "bearer",
        "user": UserSchema.model_validate(new_user)
    }, "User registered successfully")

@router.post("/login")
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db)
):
    # Check user
    result = await db.execute(select(User).where(User.email == form_data.username.lower()))
    user = result.scalars().first()
    
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=401,
            detail=create_response(False, None, "Incorrect email or password")
        )
    
    # Create token
    access_token = create_access_token(data={"sub": str(user.id)})
    
    return create_response(True, {
        "access_token": access_token,
        "token_type": "bearer",
        "user": UserSchema.model_validate(user)
    }, "Login successful")

@router.get("/me")
async def read_users_me(current_user: User = Depends(get_current_user)):
    return create_response(True, UserSchema.model_validate(current_user), "Current user profile fetched")
