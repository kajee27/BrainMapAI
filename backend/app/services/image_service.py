import os
import uuid
import aiofiles
from datetime import datetime
from typing import Dict, Any, Optional
from fastapi import UploadFile
import cv2
import numpy as np
from PIL import Image, ImageEnhance
import easyocr
from paddleocr import PaddleOCR

from app.core.config import settings
from app.core.exceptions import ImageProcessingError, FileValidationError
from app.services.storage_service import storage_service

class ImageService:
    """Service for handling image processing and management"""
    
    def __init__(self):
        self.upload_dir = settings.UPLOAD_DIR
        self.max_file_size = settings.MAX_FILE_SIZE
        self.allowed_types = settings.ALLOWED_IMAGE_TYPES
        self.max_dimension = settings.MAX_IMAGE_DIMENSION
        
        # Initialize OCR engines
        try:
            self.easy_ocr = easyocr.Reader(['en'])
            self.paddle_ocr = PaddleOCR(use_angle_cls=True, lang='en')
        except Exception as e:
            print(f"Warning: OCR engines not fully initialized: {e}")
            self.easy_ocr = None
            self.paddle_ocr = None

    async def process_image(self, file: UploadFile, description: str = "") -> Dict[str, Any]:
        """Process and save uploaded image"""
        
        try:
            # Validate file
            await self._validate_file(file)
            
            # Generate unique filename
            file_id = str(uuid.uuid4())
            file_extension = self._get_file_extension(file.filename)
            filename = f"{file_id}{file_extension}"
            file_path = os.path.join(self.upload_dir, filename)
            
            # Save file
            await self._save_file(file, file_path)
            
            # Process image
            processed_info = await self._process_image_file(file_path)
            
            # Create image record
            image_data = {
                "image_id": file_id,
                "filename": filename,
                "content_type": file.content_type,
                "size": file.size or 0,
                "uploaded_at": datetime.utcnow().isoformat(),
                "description": description,
                "preview_url": f"/api/v1/images/{file_id}/preview",
                "processed_info": processed_info
            }
            
            # Save to in-memory storage
            storage_service.save_image(file_id, image_data)
            
            return image_data
            
        except Exception as e:
            raise ImageProcessingError(f"Failed to process image: {str(e)}")

    async def _validate_file(self, file: UploadFile) -> None:
        """Validate uploaded file"""
        
        if not file.filename:
            raise FileValidationError("No filename provided")
        
        if file.content_type not in self.allowed_types:
            raise FileValidationError(f"Invalid file type. Allowed: {', '.join(self.allowed_types)}")
        
        if file.size and file.size > self.max_file_size:
            raise FileValidationError(f"File too large. Max size: {self.max_file_size / (1024*1024):.1f}MB")

    async def _save_file(self, file: UploadFile, file_path: str) -> None:
        """Save uploaded file to disk"""
        
        try:
            async with aiofiles.open(file_path, 'wb') as f:
                content = await file.read()
                await f.write(content)
        except Exception as e:
            raise ImageProcessingError(f"Failed to save file: {str(e)}")

    async def _process_image_file(self, file_path: str) -> Dict[str, Any]:
        """Process image file for optimization and analysis"""
        
        try:
            # Load image
            image = cv2.imread(file_path)
            if image is None:
                raise ImageProcessingError("Failed to load image")
            
            # Get image info
            height, width = image.shape[:2]
            channels = image.shape[2] if len(image.shape) > 2 else 1
            
            # Check dimensions
            if max(height, width) > self.max_dimension:
                # Resize if too large
                scale = self.max_dimension / max(height, width)
                new_width = int(width * scale)
                new_height = int(height * scale)
                image = cv2.resize(image, (new_width, new_height))
                height, width = new_height, new_width
            
            # Enhance image quality
            enhanced_image = await self._enhance_image(image)
            
            # Save enhanced version
            enhanced_path = file_path.replace('.', '_enhanced.')
            cv2.imwrite(enhanced_path, enhanced_image)
            
            # Extract basic text (basic OCR)
            extracted_text = await self._extract_text_basic(enhanced_image)
            
            return {
                "dimensions": {"width": width, "height": height, "channels": channels},
                "enhanced_path": enhanced_path,
                "extracted_text": extracted_text,
                "processing_time": datetime.utcnow().isoformat()
            }
            
        except Exception as e:
            raise ImageProcessingError(f"Failed to process image: {str(e)}")

    async def _enhance_image(self, image: np.ndarray) -> np.ndarray:
        """Enhance image quality for better OCR"""
        
        try:
            # Convert to PIL Image for enhancement
            pil_image = Image.fromarray(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))
            
            # Enhance contrast
            enhancer = ImageEnhance.Contrast(pil_image)
            pil_image = enhancer.enhance(1.2)
            
            # Enhance sharpness
            enhancer = ImageEnhance.Sharpness(pil_image)
            pil_image = enhancer.enhance(1.1)
            
            # Convert back to OpenCV format
            enhanced_image = cv2.cvtColor(np.array(pil_image), cv2.COLOR_RGB2BGR)
            
            return enhanced_image
            
        except Exception as e:
            print(f"Warning: Image enhancement failed: {e}")
            return image

    async def _extract_text_basic(self, image: np.ndarray) -> str:
        """Extract text from image using basic OCR"""
        
        try:
            if self.easy_ocr:
                # Try EasyOCR first
                results = self.easy_ocr.readtext(image)
                text = " ".join([result[1] for result in results])
                return text
            elif self.paddle_ocr:
                # Fallback to PaddleOCR
                results = self.paddle_ocr.ocr(image)
                if results and results[0]:
                    text = " ".join([line[1][0] for line in results[0]])
                    return text
            else:
                # No OCR available
                return ""
                
        except Exception as e:
            print(f"Warning: OCR failed: {e}")
            return ""

    def _get_file_extension(self, filename: str) -> str:
        """Get file extension from filename"""
        
        if not filename:
            return ".jpg"
        
        # Extract extension
        if "." in filename:
            return "." + filename.split(".")[-1].lower()
        
        return ".jpg"

    async def list_images(self) -> list:
        """List all uploaded images"""
        
        try:
            images = []
            if os.path.exists(self.upload_dir):
                for image_id, image_data in storage_service.images.items():
                    images.append({
                        "image_id": image_id,
                        "filename": image_data["filename"],
                        "size": image_data["size"],
                        "uploaded_at": image_data["uploaded_at"],
                        "preview_url": image_data["preview_url"]
                    })
            
            return images
            
        except Exception as e:
            print(f"Error listing images: {e}")
            return []

    async def get_image(self, image_id: str) -> Optional[Dict[str, Any]]:
        """Get image details by ID"""
        return storage_service.get_image(image_id)

    async def delete_image(self, image_id: str) -> bool:
        """Delete image by ID"""
        
        image_data = storage_service.get_image(image_id)
        if not image_data:
            return False

        try:
            # Delete physical files
            file_path = os.path.join(self.upload_dir, image_data["filename"])
            if os.path.exists(file_path):
                os.remove(file_path)

            enhanced_path = image_data.get("processed_info", {}).get("enhanced_path")
            if enhanced_path and os.path.exists(enhanced_path):
                os.remove(enhanced_path)

            # Remove from storage
            if image_id in storage_service.images:
                del storage_service.images[image_id]
            
            return True
            
        except Exception as e:
            print(f"Error deleting image: {e}")
            return False

    async def get_image_preview(self, image_id: str) -> Optional[str]:
        """Get image preview path"""
        
        try:
            for filename in os.listdir(self.upload_dir):
                if filename.startswith(image_id):
                    file_path = os.path.join(self.upload_dir, filename)
                    if os.path.exists(file_path):
                        return file_path
            
            return None
            
        except Exception as e:
            print(f"Error getting image preview: {e}")
            return None

