from fastapi import APIRouter
from app.api.v1.endpoints import images, analysis, mindmaps, quizzes
from app.services.storage_service import storage_service

# Create main API router
api_router = APIRouter()

# Include endpoint routers
api_router.include_router(images.router, prefix="/images", tags=["images"])
api_router.include_router(analysis.router, prefix="/analysis", tags=["analysis"])
api_router.include_router(mindmaps.router, prefix="/mindmaps", tags=["mindmaps"])
api_router.include_router(quizzes.router, prefix="/quizzes", tags=["quizzes"])

# Root endpoint
@api_router.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to BrainMap AI API",
        "version": "1.0.0",
        "description": "AI-powered study helper that converts photos to mind maps, summaries, and quizzes"
    }

@api_router.get("/data")
async def get_all_data():
    """Get all data from storage for debugging"""
    return {
        "images": storage_service.images,
        "analyses": storage_service.analyses,
        "mindmaps": storage_service.mindmaps,
        "quizzes": storage_service.quizzes,
    }

