import os
import asyncio
import aiohttp
from typing import Dict, Any, List, Optional
from datetime import datetime
import json

from app.core.config import settings
from app.core.exceptions import AIAnalysisError

class GrokService:
    """Real Grok API service for AI-powered analysis"""
    
    def __init__(self):
        self.api_key = settings.GROK_API_KEY
        self.base_url = "https://api.groq.com/openai/v1"
        self.model = "llama3-70b-8192"  # Grok's best model
        
        if not self.api_key:
            raise AIAnalysisError("Grok API key not configured")
    
    async def analyze_content(
        self, 
        content: str, 
        image_description: str = "",
        analysis_type: str = "comprehensive"
    ) -> Dict[str, Any]:
        """Analyze content using Grok AI"""
        
        try:
            if analysis_type == "comprehensive":
                return await self._comprehensive_analysis(content, image_description)
            elif analysis_type == "summary":
                return await self._summary_analysis(content, image_description)
            elif analysis_type == "concepts":
                return await self._concept_analysis(content, image_description)
            else:
                raise AIAnalysisError(f"Unknown analysis type: {analysis_type}")
                
        except Exception as e:
            raise AIAnalysisError(f"Grok AI analysis failed: {str(e)}")
    
    async def _comprehensive_analysis(self, content: str, image_description: str = "") -> Dict[str, Any]:
        """Perform comprehensive content analysis with Grok"""
        
        prompt = f"""
        You are an expert educational AI assistant. Analyze the following content and provide:

        1. A concise summary (2-3 sentences)
        2. A detailed explanation that a student would understand
        3. Key concepts identified with their importance scores (0.0-1.0)
        4. Relationships between concepts
        5. Subject area classification
        6. Difficulty level assessment

        Content: {content}
        Image Context: {image_description if image_description else "No image context provided"}

        Respond in this exact JSON format:
        {{
            "summary": "brief summary here",
            "explanation": "detailed explanation here",
            "concepts": [
                {{
                    "id": "concept_1",
                    "name": "Concept Name",
                    "description": "Concept description",
                    "importance": 0.9,
                    "related_concepts": ["concept_2"],
                    "subject_area": "Mathematics",
                    "difficulty": "intermediate"
                }}
            ],
            "subject_area": "Mathematics",
            "difficulty_level": "intermediate",
            "confidence": 0.85
        }}
        """
        
        response = await self._call_grok_api(prompt)
        return self._parse_analysis_response(response)
    
    async def _summary_analysis(self, content: str, image_description: str = "") -> Dict[str, Any]:
        """Generate content summary with Grok"""
        
        prompt = f"""
        Create a concise, student-friendly summary of this content in 2-3 sentences:

        Content: {content}
        Image Context: {image_description if image_description else "No image context provided"}

        Respond with just the summary text.
        """
        
        response = await self._call_grok_api(prompt)
        return {
            "summary": response.strip(),
            "confidence": 0.8,
            "processing_time": 1.0
        }
    
    async def _concept_analysis(self, content: str, image_description: str = "") -> Dict[str, Any]:
        """Extract key concepts with Grok"""
        
        prompt = f"""
        Extract the key concepts from this content. For each concept, provide:
        - Name
        - Description
        - Importance (0.0-1.0)
        - Subject area

        Content: {content}
        Image Context: {image_description if image_description else "No image context provided"}

        Respond in this exact JSON format:
        {{
            "concepts": [
                {{
                    "id": "concept_1",
                    "name": "Concept Name",
                    "description": "Concept description",
                    "importance": 0.9,
                    "subject_area": "Mathematics"
                }}
            ]
        }}
        """
        
        response = await self._call_grok_api(prompt)
        parsed = self._parse_analysis_response(response)
        return {
            "concepts": parsed.get("concepts", []),
            "confidence": parsed.get("confidence", 0.75),
            "processing_time": 1.5
        }
    
    async def _call_grok_api(self, prompt: str) -> str:
        """Make API call to Grok"""
        
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
        
        data = {
            "model": self.model,
            "messages": [
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            "temperature": 0.3,
            "max_tokens": 2000
        }
        
        async with aiohttp.ClientSession() as session:
            async with session.post(
                f"{self.base_url}/chat/completions",
                headers=headers,
                json=data,
                timeout=30
            ) as response:
                
                if response.status != 200:
                    error_text = await response.text()
                    raise AIAnalysisError(f"Grok API error: {response.status} - {error_text}")
                
                result = await response.json()
                return result["choices"][0]["message"]["content"]
    
    def _parse_analysis_response(self, response: str) -> Dict[str, Any]:
        """Parse Grok API response"""
        
        try:
            # Try to extract JSON from response
            if "```json" in response:
                json_start = response.find("```json") + 7
                json_end = response.find("```", json_start)
                json_str = response[json_start:json_end].strip()
            elif "{" in response and "}" in response:
                json_start = response.find("{")
                json_end = response.rfind("}") + 1
                json_str = response[json_start:json_end]
            else:
                # Fallback to basic parsing
                return self._fallback_parsing(response)
            
            parsed = json.loads(json_str)
            
            # Ensure required fields exist
            if "concepts" not in parsed:
                parsed["concepts"] = []
            
            if "confidence" not in parsed:
                parsed["confidence"] = 0.8
            
            return parsed
            
        except json.JSONDecodeError as e:
            print(f"Warning: Failed to parse JSON response: {e}")
            return self._fallback_parsing(response)
    
    def _fallback_parsing(self, response: str) -> Dict[str, Any]:
        """Fallback parsing when JSON fails"""
        
        # Extract summary (first few sentences)
        sentences = response.split('.')[:3]
        summary = '. '.join(sentences) + '.'
        
        # Extract concepts (look for capitalized words)
        import re
        concept_words = re.findall(r'\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b', response)
        concepts = []
        
        for i, word in enumerate(concept_words[:5]):  # Limit to 5 concepts
            concepts.append({
                "id": f"concept_{i+1}",
                "name": word,
                "description": f"Key concept related to {word}",
                "importance": max(0.5, 1.0 - (i * 0.1)),
                "related_concepts": [],
                "subject_area": "General",
                "difficulty": "intermediate"
            })
        
        return {
            "summary": summary,
            "explanation": response,
            "concepts": concepts,
            "subject_area": "General",
            "difficulty_level": "intermediate",
            "confidence": 0.6
        }
    
    async def generate_mindmap_data(self, analysis: Dict[str, Any]) -> Dict[str, Any]:
        """Generate mind map data from AI analysis"""
        
        try:
            concepts = analysis.get("concepts", [])
            
            if not concepts:
                return {"nodes": [], "edges": [], "layout": "hierarchical"}
            
            # Create nodes
            nodes = []
            edges = []
            
            # Main concept node (highest importance)
            main_concept = max(concepts, key=lambda x: x.get("importance", 0))
            nodes.append({
                "id": main_concept["id"],
                "label": main_concept["name"],
                "type": "main",
                "position": {"x": 0, "y": 0},
                "data": {
                    "content": main_concept["description"],
                    "importance": main_concept["importance"],
                    "color": "#3b82f6",
                    "subject_area": main_concept.get("subject_area", "General")
                }
            })
            
            # Add related concepts in a radial layout
            for i, concept in enumerate(concepts):
                if concept["id"] == main_concept["id"]:
                    continue
                
                # Calculate position in a circle around main concept
                angle = (i * 2 * 3.14159) / (len(concepts) - 1)
                radius = 200
                x = radius * (i % 2 == 0 and 1 or -1) * (i // 2 + 1)
                y = radius * (i % 2 == 0 and 1 or -1) * (i // 2 + 1)
                
                nodes.append({
                    "id": concept["id"],
                    "label": concept["name"],
                    "type": "concept",
                    "position": {"x": x, "y": y},
                    "data": {
                        "content": concept["description"],
                        "importance": concept["importance"],
                        "color": "#8b5cf6",
                        "subject_area": concept.get("subject_area", "General")
                    }
                })
                
                # Add edge to main concept
                edges.append({
                    "id": f"edge_{i}",
                    "source": main_concept["id"],
                    "target": concept["id"],
                    "label": "relates to",
                    "type": "hierarchy"
                })
            
            return {
                "nodes": nodes,
                "edges": edges,
                "layout": "hierarchical"
            }
            
        except Exception as e:
            raise AIAnalysisError(f"Failed to generate mind map data: {str(e)}")
    
    async def generate_quiz_questions(self, analysis: Dict[str, Any], num_questions: int = 5) -> List[Dict[str, Any]]:
        """Generate quiz questions using Grok AI"""
        
        try:
            concepts = analysis.get("concepts", [])
            subject_area = analysis.get("subject_area", "General")
            
            if not concepts:
                return []
            
            prompt = f"""
            Generate {num_questions} quiz questions based on these concepts from {subject_area}:

            Concepts:
            {chr(10).join([f"- {c['name']}: {c['description']}" for c in concepts[:5]])}

            Create a mix of question types:
            - Multiple choice (with 4 options, 1 correct)
            - True/False
            - Fill in the blank
            - Short answer

            For each question, provide:
            - Question text
            - Question type
            - Options (for multiple choice)
            - Correct answer
            - Explanation
            - Difficulty (easy/medium/hard)
            - Points (5-20 based on difficulty)

            Respond in this exact JSON format:
            {{
                "questions": [
                    {{
                        "id": "q1",
                        "type": "multiple_choice",
                        "question": "Question text here?",
                        "options": ["Option A", "Option B", "Option C", "Option D"],
                        "correct_answer": "Option A",
                        "explanation": "Explanation here",
                        "difficulty": "medium",
                        "points": 10
                    }}
                ]
            }}
            """
            
            response = await self._call_grok_api(prompt)
            parsed = self._parse_analysis_response(response)
            
            questions = parsed.get("questions", [])
            
            # Ensure we have the right number of questions
            if len(questions) < num_questions:
                # Generate additional questions if needed
                additional = await self._generate_additional_questions(concepts, num_questions - len(questions))
                questions.extend(additional)
            
            return questions[:num_questions]
            
        except Exception as e:
            raise AIAnalysisError(f"Failed to generate quiz questions: {str(e)}")
    
    async def _generate_additional_questions(self, concepts: List[Dict], count: int) -> List[Dict]:
        """Generate additional questions if needed"""
        
        additional_questions = []
        question_types = ["multiple_choice", "true_false", "fill_blank", "short_answer"]
        
        for i in range(count):
            concept = concepts[i % len(concepts)]
            question_type = question_types[i % len(question_types)]
            
            if question_type == "multiple_choice":
                question = {
                    "id": f"q_additional_{i+1}",
                    "type": "multiple_choice",
                    "question": f"What is the main idea about {concept['name']}?",
                    "options": [
                        concept['description'],
                        f"Alternative explanation for {concept['name']}",
                        f"Unrelated concept",
                        f"Opposite of {concept['name']}"
                    ],
                    "correct_answer": concept['description'],
                    "explanation": f"This is the correct description of {concept['name']}.",
                    "difficulty": "medium",
                    "points": 10
                }
            elif question_type == "true_false":
                question = {
                    "id": f"q_additional_{i+1}",
                    "type": "true_false",
                    "question": f"{concept['name']} is an important concept in this context.",
                    "correct_answer": "True",
                    "explanation": f"{concept['name']} has high importance.",
                    "difficulty": "easy",
                    "points": 5
                }
            else:
                question = {
                    "id": f"q_additional_{i+1}",
                    "type": question_type,
                    "question": f"Explain the concept of {concept['name']}.",
                    "correct_answer": concept['description'],
                    "explanation": f"This concept is about {concept['description']}.",
                    "difficulty": "hard",
                    "points": 15
                }
            
            additional_questions.append(question)
        
        return additional_questions

