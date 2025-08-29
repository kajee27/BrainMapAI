from typing import Dict, Any, Optional

class StorageService:
    """Simple in-memory storage for session data"""
    
    def __init__(self):
        self.images: Dict[str, Any] = {}
        self.analyses: Dict[str, Any] = {}
        self.mindmaps: Dict[str, Any] = {}
        self.quizzes: Dict[str, Any] = {}
        print("✅ In-memory storage initialized")

    # Image methods
    def save_image(self, image_id: str, data: Dict[str, Any]):
        self.images[image_id] = data
        print(f"🖼️  Image '{image_id}' saved to storage")

    def get_image(self, image_id: str) -> Optional[Dict[str, Any]]:
        return self.images.get(image_id)

    # Analysis methods
    def save_analysis(self, analysis_id: str, data: Dict[str, Any]):
        self.analyses[analysis_id] = data
        print(f"🧠 Analysis '{analysis_id}' saved to storage")

    def get_analysis(self, analysis_id: str) -> Optional[Dict[str, Any]]:
        return self.analyses.get(analysis_id)

    # Mind map methods
    def save_mindmap(self, mindmap_id: str, data: Dict[str, Any]):
        self.mindmaps[mindmap_id] = data
        print(f"🗺️  Mind map '{mindmap_id}' saved to storage")

    def get_mindmap(self, mindmap_id: str) -> Optional[Dict[str, Any]]:
        return self.mindmaps.get(mindmap_id)

    # Quiz methods
    def save_quiz(self, quiz_id: str, data: Dict[str, Any]):
        self.quizzes[quiz_id] = data
        print(f"❓ Quiz '{quiz_id}' saved to storage")

    def get_quiz(self, quiz_id: str) -> Optional[Dict[str, Any]]:
        return self.quizzes.get(quiz_id)

# Singleton instance
storage_service = StorageService()
