from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.routers import auth, onboarding, posts, scheduler, webhooks, analytics, payments
from app.database import engine, Base, AsyncSessionLocal
from sqlalchemy import text
import logging

# Configure Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

from fastapi.staticfiles import StaticFiles
import os

app = FastAPI(title="AI Social Media Manager API")

# Ensure temp directory exists
TEMP_IMAGE_DIR = "/tmp/ai_social"
if not os.path.exists(TEMP_IMAGE_DIR):
    os.makedirs(TEMP_IMAGE_DIR, exist_ok=True)

# Mount static files
app.mount("/static/images", StaticFiles(directory=TEMP_IMAGE_DIR), name="static_images")

# Configure CORS
origins = [
    "http://localhost:3000",
    "https://ai-social-manager.vercel.app", # Placeholder for production
    "*" # Adjust in production to specific domains
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Startup Event: Verify DB Connection
@app.on_event("startup")
async def startup_event():
    logger.info("Starting up API...")
    try:
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
        logger.info("Database connection verified.")
    except Exception as e:
        logger.error(f"Database connection failed: {e}")

# Include Routers with /api/v1 prefix
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Auth"])
app.include_router(onboarding.router, prefix="/api/v1/onboarding", tags=["Onboarding"])
app.include_router(posts.router, prefix="/api/v1/posts", tags=["Posts"])
app.include_router(scheduler.router, prefix="/api/v1/scheduler", tags=["Scheduler"])
app.include_router(webhooks.router, prefix="/api/v1/webhooks", tags=["Webhooks"])
app.include_router(analytics.router, prefix="/api/v1/analytics", tags=["Analytics"])
app.include_router(payments.router, prefix="/api/v1/payments", tags=["Payments"])

# Health Check
@app.get("/health")
async def health_check():
    db_status = "connected"
    try:
        async with engine.connect() as conn:
            await conn.execute(text("SELECT 1"))
    except Exception:
        db_status = "disconnected"
    
    return {
        "success": True,
        "data": {"status": "ok", "db": db_status},
        "message": "Health check successful"
    }

# Global Exception Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Global exception: {exc}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "data": None,
            "message": "An unexpected error occurred. Please try again later."
        }
    )

@app.get("/")
async def root():
    return {
        "success": True,
        "data": {"version": "1.0.0"},
        "message": "Welcome to AI Social Manager API"
    }
