from fastapi import APIRouter, UploadFile, File, HTTPException, status
from fastapi.responses import JSONResponse
from typing import List
import os
import uuid
from datetime import datetime

from app.core.config import settings
from app.core.exceptions import FileValidationError, ImageProcessingError
from app.services.image_service import ImageService

router = APIRouter()
image_service = ImageService()

@router.post("/upload")
async def upload_image(
    file: UploadFile = File(...),
    description: str = ""
):
    """Upload and process an image"""
    
    try:
        # Validate file type
        if file.content_type not in settings.ALLOWED_IMAGE_TYPES:
            raise FileValidationError(
                message="Invalid file type",
                details={"allowed_types": settings.ALLOWED_IMAGE_TYPES}
            )
        
        # Validate file size
        if file.size and file.size > settings.MAX_FILE_SIZE:
            raise FileValidationError(
                message="File too large",
                details={"max_size": settings.MAX_FILE_SIZE}
            )
        
        # Process and save image
        result = await image_service.process_image(file, description)
        
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content={
                "message": "Image uploaded successfully",
                "image_id": result["image_id"],
                "filename": result["filename"],
                "content_type": result["content_type"],
                "size": result["size"],
                "uploaded_at": result["uploaded_at"],
                "preview_url": result["preview_url"]
            }
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": f"Failed to upload image: {str(e)}"}
        )

@router.get("/list")
async def list_images():
    """List all uploaded images"""
    
    try:
        images = await image_service.list_images()
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content={
                "images": images,
                "total": len(images)
            }
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": f"Failed to list images: {str(e)}"}
        )

@router.get("/{image_id}")
async def get_image(image_id: str):
    """Get image details by ID"""
    
    try:
        image = await image_service.get_image(image_id)
        if not image:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail={"message": "Image not found"}
            )
        
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content=image
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": f"Failed to get image: {str(e)}"}
        )

@router.delete("/{image_id}")
async def delete_image(image_id: str):
    """Delete an image by ID"""
    
    try:
        success = await image_service.delete_image(image_id)
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail={"message": "Image not found"}
            )
        
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content={"message": "Image deleted successfully"}
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": f"Failed to delete image: {str(e)}"}
        )

