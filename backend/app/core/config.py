import os
from typing import Optional
from pydantic import field_validator
from pydantic_settings import BaseSettings
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class Settings(BaseSettings):
    """Application settings"""
    
    # App settings
    APP_NAME: str = "BrainMap AI"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    
    # API Keys
    GROK_API_KEY: Optional[str] = None
    OPENAI_API_KEY: Optional[str] = None
    
    # Database
    CHROMA_PERSIST_DIRECTORY: str = "./chroma_db"
    
    # File upload settings
    MAX_FILE_SIZE: int = 10 * 1024 * 1024  # 10MB
    ALLOWED_IMAGE_TYPES: list = ["image/jpeg", "image/png", "image/jpg", "image/webp"]
    UPLOAD_DIR: str = "./uploads"
    
    # AI Processing settings
    MAX_IMAGE_DIMENSION: int = 4096
    OCR_CONFIDENCE_THRESHOLD: float = 0.7
    
    # CORS settings
    ALLOWED_ORIGINS: list = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://localhost:4173"
    ]
    
    class Config:
        env_file = ".env"
        case_sensitive = True

# Create settings instance
settings = Settings()

def validate_settings():
    """Validate critical settings"""
    if not settings.GROK_API_KEY and not settings.OPENAI_API_KEY:
        print("Warning: No AI API key configured. Some features may not work.")
    
    # Create necessary directories
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    os.makedirs(settings.CHROMA_PERSIST_DIRECTORY, exist_ok=True)

