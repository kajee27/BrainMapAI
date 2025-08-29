from fastapi import HTTPException, status
from typing import Any, Dict, Optional

class BrainMapAIException(Exception):
    """Base exception for BrainMapAI"""
    
    def __init__(
        self,
        message: str,
        status_code: int = status.HTTP_500_INTERNAL_SERVER_ERROR,
        details: Optional[Dict[str, Any]] = None
    ):
        self.message = message
        self.status_code = status_code
        self.details = details or {}
        super().__init__(self.message)

class ImageProcessingError(BrainMapAIException):
    """Raised when image processing fails"""
    
    def __init__(self, message: str, details: Optional[Dict[str, Any]] = None):
        super().__init__(
            message=message,
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            details=details
        )

class OCRProcessingError(BrainMapAIException):
    """Raised when OCR processing fails"""
    
    def __init__(self, message: str, details: Optional[Dict[str, Any]] = None):
        super().__init__(
            message=message,
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            details=details
        )

class AIAnalysisError(BrainMapAIException):
    """Raised when AI analysis fails"""
    
    def __init__(self, message: str, details: Optional[Dict[str, Any]] = None):
        super().__init__(
            message=message,
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            details=details
        )

class FileValidationError(BrainMapAIException):
    """Raised when file validation fails"""
    
    def __init__(self, message: str, details: Optional[Dict[str, Any]] = None):
        super().__init__(
            message=message,
            status_code=status.HTTP_400_BAD_REQUEST,
            details=details
        )

def handle_exception(exc: Exception) -> HTTPException:
    """Convert custom exceptions to HTTP exceptions"""
    
    if isinstance(exc, BrainMapAIException):
        return HTTPException(
            status_code=exc.status_code,
            detail={
                "message": exc.message,
                "details": exc.details,
                "type": exc.__class__.__name__
            }
        )
    
    # Handle other exceptions
    return HTTPException(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        detail={
            "message": "Internal server error",
            "details": {"error": str(exc)},
            "type": "InternalError"
        }
    )

