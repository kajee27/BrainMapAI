from fastapi import APIRouter, HTTPException, status, Body
from fastapi.responses import JSONResponse
from typing import Dict, Any, List
import uuid
from datetime import datetime

from app.services.storage_service import storage_service
from app.services.ai_analysis_service import AIAnalysisService

router = APIRouter()
ai_service = AIAnalysisService()

@router.post("/generate")
async def generate_quiz(
    analysis_id: str = Body(...),
    difficulty: str = Body("medium"),
    num_questions: int = Body(5)
):
    """Generate quiz from analysis"""
    
    analysis_data = storage_service.get_analysis(analysis_id)
    if not analysis_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Analysis with id {analysis_id} not found"
        )
        
    try:
        questions = await ai_service.generate_quiz_questions(analysis_data, num_questions)
        
        # Transform questions to match React Quiz component format
        formatted_questions = []
        for i, q in enumerate(questions):
            formatted_question = {
                "id": q.get("id", f"q{i+1}"),
                "question": q.get("question", ""),
                "questionType": q.get("type", "multiple_choice"),
                "answerSelectionType": "single",
                "answers": q.get("options", []),
                "correctAnswer": q.get("correct_answer", ""),
                "messageForCorrectAnswer": "Correct! " + q.get("explanation", ""),
                "messageForIncorrectAnswer": "Incorrect. " + q.get("explanation", ""),
                "explanation": q.get("explanation", ""),
                "point": q.get("points", 10),
                "difficulty": q.get("difficulty", "medium")
            }
            formatted_questions.append(formatted_question)
        
        quiz_id = f"quiz_{uuid.uuid4()}"
        quiz_data = {
            "id": quiz_id,
            "analysis_id": analysis_id,
            "title": "AI-Generated Quiz",
            "description": "Test your understanding of the analyzed content",
            "questions": formatted_questions,
            "difficulty": difficulty,
            "estimated_time": num_questions * 2,
            "created_at": datetime.utcnow().isoformat(),
            "total_points": sum(q.get("point", 10) for q in formatted_questions)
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

@router.get("/{quiz_id}")
async def get_quiz(quiz_id: str):
    """Get quiz by ID"""
    
    quiz_data = storage_service.get_quiz(quiz_id)
    if not quiz_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Quiz with id {quiz_id} not found"
        )
    
    return JSONResponse(
        status_code=status.HTTP_200_OK,
        content=quiz_data
    )

@router.post("/{quiz_id}/submit")
async def submit_quiz_answers(
    quiz_id: str,
    answers: Dict[str, str] = Body(...)
):
    """Submit quiz answers and get results"""
    
    quiz_data = storage_service.get_quiz(quiz_id)
    if not quiz_data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Quiz with id {quiz_id} not found"
        )

    try:
        score = 0
        correct_answers = 0
        feedback_per_question = {}

        for q in quiz_data.get("questions", []):
            q_id = q.get("id")
            user_answer = answers.get(q_id)
            correct_answer = q.get("correct_answer")
            
            is_correct = user_answer and user_answer.lower().strip() == correct_answer.lower().strip()
            
            if is_correct:
                score += q.get("points", 0)
                correct_answers += 1

            feedback_per_question[q_id] = {
                "correct": is_correct,
                "user_answer": user_answer,
                "correct_answer": correct_answer,
                "explanation": q.get("explanation")
            }

        total_questions = len(quiz_data.get("questions", []))
        score_percent = (correct_answers / total_questions) * 100 if total_questions > 0 else 0
        
        results = {
            "quiz_id": quiz_id,
            "score": round(score_percent, 2),
            "total_questions": total_questions,
            "correct_answers": correct_answers,
            "incorrect_answers": total_questions - correct_answers,
            "feedback": "Good job!" if score_percent > 70 else "You can do better, review the explanations.",
            "details": feedback_per_question,
            "submitted_at": datetime.utcnow().isoformat()
        }
        
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content=results
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"message": f"Failed to submit quiz: {str(e)}"}
        )

