from fastapi import APIRouter, HTTPException, status, Body
from fastapi.responses import JSONResponse
from typing import Dict, Any
import uuid
from datetime import datetime
from pydantic import BaseModel

from app.core.exceptions import AIAnalysisError
from app.services.ai_analysis_service import AIAnalysisService
from app.services.storage_service import storage_service

router = APIRouter()
ai_service = AIAnalysisService()

class AnalysisPayload(BaseModel):
    image_id: str
    analysis_type: str = "comprehensive"

@router.post("/analyze")
async def analyze_content(payload: AnalysisPayload):
    """Analyze content from an uploaded image using its OCR text"""
    
    image_data = storage_service.get_image(payload.image_id)
    if not image_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"message": f"Image with ID '{payload.image_id}' not found"}
        )
    
    content = image_data.get("processed_info", {}).get("extracted_text", "")
    if not content:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail={"message": "No text content found in the image to analyze"}
        )
        
    try:
        analysis_result = await ai_service.analyze_content(
            content=content,
            analysis_type=payload.analysis_type
        )
        
        analysis_id = f"analysis_{uuid.uuid4()}"
        analysis_result["id"] = analysis_id
        analysis_result["image_id"] = payload.image_id
        analysis_result["original_content"] = content
        
        storage_service.save_analysis(analysis_id, analysis_result)
        
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content=analysis_result
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": f"Analysis failed: {str(e)}"}
        )

@router.post("/mindmap")
async def generate_mindmap(
    analysis_id: str = Body(...),
    layout: str = Body("hierarchical")
):
    """Generate mind map from a real AI analysis"""
    
    analysis_data = storage_service.get_analysis(analysis_id)
    if not analysis_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"message": f"Analysis with ID '{analysis_id}' not found"}
        )
        
    try:
        mindmap_data = await ai_service.generate_mindmap_data(analysis_data)
        
        mindmap_id = f"mindmap_{uuid.uuid4()}"
        full_mindmap_data = {
            "id": mindmap_id,
            "analysis_id": analysis_id,
            "layout": layout,
            "created_at": datetime.utcnow().isoformat(),
            **mindmap_data
        }
        
        storage_service.save_mindmap(mindmap_id, full_mindmap_data)
        
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content=full_mindmap_data
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": f"Mind map generation failed: {str(e)}"}
        )

@router.post("/quiz")
async def generate_quiz(
    analysis_id: str = Body(...),
    difficulty: str = Body("medium"),
    num_questions: int = Body(5)
):
    """Generate quiz from a real AI analysis"""
    
    analysis_data = storage_service.get_analysis(analysis_id)
    if not analysis_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"message": f"Analysis with ID '{analysis_id}' not found"}
        )
        
    try:
        questions = await ai_service.generate_quiz_questions(analysis_data, num_questions)
        
        quiz_id = f"quiz_{uuid.uuid4()}"
        quiz_data = {
            "id": quiz_id,
            "analysis_id": analysis_id,
            "title": "AI-Generated Quiz",
            "description": "Test your understanding of the analyzed content",
            "questions": questions,
            "difficulty": difficulty,
            "estimated_time": num_questions * 2,
            "created_at": datetime.utcnow().isoformat()
        }
        
        storage_service.save_quiz(quiz_id, quiz_data)
        
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content=quiz_data
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": f"Quiz generation failed: {str(e)}"}
        )

@router.get("/{analysis_id}")
async def get_analysis(analysis_id: str):
    """Get analysis result by ID"""
    
    analysis_data = storage_service.get_analysis(analysis_id)
    if not analysis_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"message": f"Analysis with ID '{analysis_id}' not found"}
        )
    
    return JSONResponse(
        status_code=status.HTTP_200_OK,
        content=analysis_data
    )
