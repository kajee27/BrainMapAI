from fastapi import APIRouter, HTTPException, status, Body
from fastapi.responses import JSONResponse
from typing import Dict, Any
import uuid
from datetime import datetime

from app.services.storage_service import storage_service
from app.services.ai_analysis_service import AIAnalysisService

router = APIRouter()
ai_service = AIAnalysisService()

@router.post("/generate")
async def generate_mindmap(
    analysis_id: str = Body(...),
    layout: str = Body("hierarchical")
):
    """Generate mind map from analysis"""
    
    analysis_data = storage_service.get_analysis(analysis_id)
    if not analysis_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Analysis with id {analysis_id} not found"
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

@router.get("/{mindmap_id}")
async def get_mindmap(mindmap_id: str):
    """Get mind map by ID"""
    
    mindmap_data = storage_service.get_mindmap(mindmap_id)
    if not mindmap_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Mindmap with id {mindmap_id} not found"
        )
    
    return JSONResponse(
        status_code=status.HTTP_200_OK,
        content=mindmap_data
    )

