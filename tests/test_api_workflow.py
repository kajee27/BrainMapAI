import pytest
from fastapi.testclient import TestClient
import os
import sys
from unittest.mock import MagicMock, AsyncMock
import json

# Add the backend app directory to the Python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend')))

from app.main import app
from app.services.storage_service import storage_service

# Define a helper for pretty printing JSON
def pp_json(data):
    print(json.dumps(data, indent=2))

@pytest.fixture(scope="module")
def client():
    """Create a test client for the FastAPI app."""
    with TestClient(app) as c:
        yield c

@pytest.fixture(autouse=True)
def clear_storage():
    """Clear storage before each test."""
    storage_service.images.clear()
    storage_service.analyses.clear()
    storage_service.mindmaps.clear()
    storage_service.quizzes.clear()
    yield

def test_health_check(client):
    """Test the health check endpoint."""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_full_e2e_workflow_with_real_image(client, monkeypatch):
    """
    Tests the full end-to-end workflow with a real image upload:
    1. Upload a sample image.
    2. Trigger analysis of the image content.
    3. Generate a mind map from the analysis.
    4. Generate a quiz from the analysis.
    5. Submit answers to the quiz and check the score.
    """
    # Mock the AI services to avoid external API calls and ensure consistent results
    mock_analysis_result = {
        "summary": "This is a mock summary from the AI.",
        "explanation": "This is a mock explanation.",
        "concepts": [{"id": "c1", "name": "Mock Concept", "description": "A concept for testing.", "importance": 0.95}],
        "subject_area": "Mocking",
        "difficulty_level": "easy",
        "confidence": 0.98
    }
    mock_quiz_questions = [
        {"id": "q1", "type": "multiple_choice", "question": "Is this a mocked test?", "options": ["Yes", "No"], "correct_answer": "Yes", "explanation": "Because we are mocking the service.", "difficulty": "easy", "points": 10}
    ]

    # Mock the external AI and OCR services
    monkeypatch.setattr("app.services.ai_analysis_service.AIAnalysisService.analyze_content", AsyncMock(return_value=mock_analysis_result))
    monkeypatch.setattr("app.services.ai_analysis_service.AIAnalysisService.generate_quiz_questions", AsyncMock(return_value=mock_quiz_questions))
    
    # 1. Upload a sample image
    image_path = os.path.join(os.path.dirname(__file__), 'f099f275eab219c4561dde273c6b762ff00e68dc-at800.jpg')
    with open(image_path, "rb") as f:
        response = client.post("/api/v1/images/upload", files={"file": ("test_image.jpg", f, "image/jpeg")})
    
    print("\n--- 1. Image Upload ---")
    print(f"Response Status: {response.status_code}")
    print("Response Body:")
    pp_json(response.json())
    
    assert response.status_code == 200
    upload_data = response.json()
    image_id = upload_data["image_id"]
    assert image_id is not None

    # 2. Trigger analysis
    analysis_payload = {"image_id": image_id}
    print("\n--- 2. Trigger Analysis ---")
    print("Request Body:")
    pp_json(analysis_payload)
    
    response = client.post("/api/v1/analysis/analyze", json=analysis_payload)
    analysis_data = response.json()
    
    print(f"Response Status: {response.status_code}")
    print("Response Body:")
    pp_json(analysis_data)
    
    assert response.status_code == 200
    assert analysis_data["summary"] == mock_analysis_result["summary"]
    analysis_id = analysis_data["id"]

    # 3. Generate a mind map
    mindmap_payload = {"analysis_id": analysis_id}
    print("\n--- 3. Generate Mind Map ---")
    print("Request Body:")
    pp_json(mindmap_payload)

    response = client.post("/api/v1/mindmaps/generate", json=mindmap_payload)
    mindmap_data = response.json()

    print(f"Response Status: {response.status_code}")
    print("Response Body:")
    pp_json(mindmap_data)
    
    assert response.status_code == 200
    assert "nodes" in mindmap_data and len(mindmap_data["nodes"]) > 0

    # 4. Generate a quiz
    quiz_payload = {"analysis_id": analysis_id}
    print("\n--- 4. Generate Quiz ---")
    print("Request Body:")
    pp_json(quiz_payload)

    response = client.post("/api/v1/quizzes/generate", json=quiz_payload)
    quiz_data = response.json()

    print(f"Response Status: {response.status_code}")
    print("Response Body:")
    pp_json(quiz_data)

    assert response.status_code == 200
    assert len(quiz_data["questions"]) == 1
    quiz_id = quiz_data["id"]

    # 5. Submit the quiz
    answers_payload = {"q1": "Yes"}
    print("\n--- 5. Submit Quiz ---")
    print("Request Body:")
    pp_json(answers_payload)

    response = client.post(f"/api/v1/quizzes/{quiz_id}/submit", json=answers_payload)
    results = response.json()

    print(f"Response Status: {response.status_code}")
    print("Response Body:")
    pp_json(results)

    assert response.status_code == 200
    assert results["score"] == 100.0
    assert results["correct_answers"] == 1
