#!/usr/bin/env python3
"""
BrainMap AI - Backend Runner Script
Quick start script for development
"""

import uvicorn
import os
import sys

# Add the backend directory to Python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), 'backend')))

if __name__ == "__main__":
    print("🚀 Starting BrainMap AI Backend...")
    print("📚 AI-Powered Study Helper")
    print("🌐 API will be available at: http://localhost:8000")
    print("📖 API docs at: http://localhost:8000/api/docs")
    print("🔍 Health check at: http://localhost:8000/health")
    print("\nPress Ctrl+C to stop the server\n")
    
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )

