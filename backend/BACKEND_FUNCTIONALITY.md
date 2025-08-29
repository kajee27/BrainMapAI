# BrainMap AI - Backend Functionality Documentation

## Overview
BrainMap AI is an AI-powered study helper that converts photos to mind maps, summaries, and quizzes. The backend is built with FastAPI and provides comprehensive AI analysis capabilities through Grok API integration.

## Architecture

### Technology Stack
- **Framework**: FastAPI (Python 3.8+)
- **AI Service**: Grok API (via Groq)
- **Image Processing**: OpenCV, PIL, EasyOCR, PaddleOCR
- **Database**: ChromaDB (vector database)
- **File Storage**: Local file system
- **API Documentation**: Auto-generated OpenAPI/Swagger docs

### Project Structure
```
backend/
├── app/
│   ├── api/v1/endpoints/     # API endpoint handlers
│   ├── core/                 # Core configuration and exceptions
│   ├── services/             # Business logic services
│   └── main.py              # FastAPI application entry point
├── chroma_db/               # Vector database storage
├── uploads/                 # Image upload storage
├── requirements.txt         # Python dependencies
├── run.py                  # Development server runner
└── env.example             # Environment variables template
```

## Core Components

### 1. Configuration (`app/core/config.py`)
- **Environment Variables**: Loaded from `.env` file
- **API Keys**: Grok API key, OpenAI API key (optional)
- **File Settings**: Upload limits, allowed image types, storage paths
- **AI Settings**: Image processing limits, OCR confidence thresholds
- **CORS Settings**: Allowed origins for frontend integration

**Key Settings:**
- Max file size: 10MB
- Allowed image types: JPEG, PNG, JPG, WebP
- Max image dimension: 4096px
- OCR confidence threshold: 0.7

### 2. Exception Handling (`app/core/exceptions.py`)
Custom exception classes for different error scenarios:
- `BrainMapAIException`: Base exception class
- `ImageProcessingError`: Image processing failures
- `OCRProcessingError`: OCR processing failures
- `AIAnalysisError`: AI analysis failures
- `FileValidationError`: File validation failures

### 3. Main Application (`app/main.py`)
- **FastAPI App**: Configured with CORS, middleware, and exception handlers
- **Request Timing**: Middleware to track processing time
- **Health Check**: `/health` endpoint for monitoring
- **API Documentation**: Available at `/api/docs` and `/api/redoc`

## API Endpoints

### Base URL: `/api/v1`

#### 1. Images (`/images`)
**POST** `/upload`
- Upload and process images
- File validation (type, size)
- Image enhancement and OCR text extraction
- Returns: image metadata and processing info

**GET** `/list`
- List all uploaded images
- Returns: array of image metadata

**GET** `/{image_id}`
- Get specific image details
- Returns: image metadata

**DELETE** `/{image_id}`
- Delete specific image
- Removes both original and enhanced versions

#### 2. Analysis (`/analysis`)
**POST** `/analyze`
- Analyze content using Grok AI
- Parameters: image_id, content, analysis_type
- Analysis types: comprehensive, summary, concepts
- Returns: AI-generated analysis with concepts and relationships

**POST** `/mindmap`
- Generate mind map data from analysis
- Parameters: analysis_id, layout
- Returns: mind map structure with nodes and edges

**POST** `/quiz`
- Generate quiz questions from analysis
- Parameters: analysis_id, difficulty, num_questions
- Returns: quiz with multiple question types

**GET** `/{analysis_id}`
- Get analysis result by ID
- Returns: analysis data (placeholder implementation)

#### 3. Mind Maps (`/mindmaps`)
**POST** `/generate`
- Generate mind map from analysis
- Parameters: analysis_id, layout
- Returns: complete mind map with nodes, edges, and positioning
- Layout options: hierarchical, radial, tree

**GET** `/{mindmap_id}`
- Get mind map by ID
- Returns: mind map data (placeholder implementation)

#### 4. Quizzes (`/quizzes`)
**POST** `/generate`
- Generate quiz from analysis
- Parameters: analysis_id, difficulty, num_questions
- Question types: multiple choice, true/false, fill-in-blank, short answer
- Returns: complete quiz with questions and scoring

**GET** `/{quiz_id}`
- Get quiz by ID
- Returns: quiz data (placeholder implementation)

**POST** `/{quiz_id}/submit`
- Submit quiz answers for grading
- Parameters: quiz_id, answers
- Returns: score, feedback, and performance metrics

## Services

### 1. Image Service (`app/services/image_service.py`)
**Core Functions:**
- Image upload and validation
- File storage management
- Image enhancement (contrast, sharpness)
- OCR text extraction using EasyOCR and PaddleOCR
- Image optimization and resizing
- File cleanup and deletion

**OCR Capabilities:**
- Primary: EasyOCR (English)
- Fallback: PaddleOCR (English)
- Text extraction with confidence scoring
- Support for various image formats

### 2. AI Analysis Service (`app/services/ai_analysis_service.py`)
**Core Functions:**
- Content analysis orchestration
- Mind map data generation
- Quiz question generation
- Confidence scoring
- Integration with Grok AI service

**Analysis Types:**
- Comprehensive: Full content analysis with concepts
- Summary: Concise content summaries
- Concepts: Key concept extraction

### 3. Grok Service (`app/services/grok_service.py`)
**Core Functions:**
- Direct integration with Grok API (via Groq)
- Model: llama3-70b-8192
- Content analysis with structured prompts
- Mind map data generation
- Quiz question generation with multiple types

**AI Capabilities:**
- Natural language understanding
- Concept relationship mapping
- Educational content analysis
- Structured output generation
- Fallback parsing for non-JSON responses

## Data Models

### Image Data
```json
{
  "image_id": "uuid",
  "filename": "string",
  "content_type": "string",
  "size": "number",
  "uploaded_at": "datetime",
  "description": "string",
  "preview_url": "string",
  "processed_info": {
    "dimensions": {"width": "number", "height": "number"},
    "enhanced_path": "string",
    "extracted_text": "string",
    "processing_time": "datetime"
  }
}
```

### Analysis Data
```json
{
  "id": "string",
  "image_id": "string",
  "content": "string",
  "summary": "string",
  "explanation": "string",
  "concepts": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "importance": "number",
      "related_concepts": ["string"],
      "subject_area": "string",
      "difficulty": "string"
    }
  ],
  "subject_area": "string",
  "difficulty_level": "string",
  "confidence": "number"
}
```

### Mind Map Data
```json
{
  "id": "string",
  "analysis_id": "string",
  "nodes": [
    {
      "id": "string",
      "label": "string",
      "type": "string",
      "position": {"x": "number", "y": "number"},
      "data": {
        "content": "string",
        "importance": "number",
        "color": "string",
        "subject_area": "string"
      }
    }
  ],
  "edges": [
    {
      "id": "string",
      "source": "string",
      "target": "string",
      "label": "string",
      "type": "string"
    }
  ],
  "layout": "string",
  "created_at": "datetime"
}
```

### Quiz Data
```json
{
  "id": "string",
  "analysis_id": "string",
  "title": "string",
  "description": "string",
  "questions": [
    {
      "id": "string",
      "type": "string",
      "question": "string",
      "options": ["string"],
      "correct_answer": "string",
      "explanation": "string",
      "difficulty": "string",
      "points": "number"
    }
  ],
  "difficulty": "string",
  "estimated_time": "number",
  "created_at": "datetime"
}
```

## Dependencies

### Core Dependencies
- **FastAPI**: Web framework and API development
- **Uvicorn**: ASGI server for running the application
- **Pydantic**: Data validation and settings management
- **Python-multipart**: File upload handling

### AI and ML Dependencies
- **Groq**: Grok API client
- **OpenCV**: Image processing and computer vision
- **PIL/Pillow**: Image manipulation and enhancement
- **EasyOCR**: Primary OCR engine
- **PaddleOCR**: Secondary OCR engine
- **NumPy**: Numerical computing

### File and Database Dependencies
- **Aiofiles**: Asynchronous file operations
- **ChromaDB**: Vector database for AI embeddings
- **Python-dotenv**: Environment variable management

## Development and Deployment

### Local Development
```bash
# Install dependencies
pip install -r requirements.txt

# Set environment variables
cp env.example .env
# Edit .env with your API keys

# Run development server
python run.py
```

### Environment Variables
```bash
# Required
GROK_API_KEY=your_grok_api_key

# Optional
OPENAI_API_KEY=your_openai_api_key
DEBUG=true
HOST=0.0.0.0
PORT=8000
```

### API Documentation
- **Swagger UI**: `http://localhost:8000/api/docs`
- **ReDoc**: `http://localhost:8000/api/redoc`
- **OpenAPI JSON**: `http://localhost:8000/api/openapi.json`

## Features and Capabilities

### 1. Image Processing
- **Multi-format Support**: JPEG, PNG, JPG, WebP
- **Automatic Enhancement**: Contrast and sharpness improvement
- **OCR Integration**: Dual OCR engines for reliability
- **Size Optimization**: Automatic resizing for large images
- **File Management**: Organized storage with cleanup

### 2. AI Analysis
- **Content Understanding**: Deep analysis of text and image content
- **Concept Extraction**: Identification of key concepts and relationships
- **Subject Classification**: Automatic subject area detection
- **Difficulty Assessment**: Content complexity evaluation
- **Confidence Scoring**: AI analysis reliability metrics

### 3. Mind Map Generation
- **Intelligent Layout**: Hierarchical and radial layouts
- **Concept Positioning**: Automatic node placement
- **Relationship Mapping**: Edge creation between related concepts
- **Visual Hierarchy**: Importance-based node styling
- **Export Ready**: Structured data for frontend rendering

### 4. Quiz Generation
- **Multiple Question Types**: MC, T/F, fill-in-blank, short answer
- **Difficulty Levels**: Easy, medium, hard with point scaling
- **Content Alignment**: Questions based on extracted concepts
- **Explanation Generation**: Detailed answer explanations
- **Performance Tracking**: Score calculation and feedback

## Security and Performance

### Security Features
- **File Validation**: Type and size restrictions
- **CORS Configuration**: Controlled cross-origin access
- **Exception Handling**: Secure error message handling
- **Input Sanitization**: Validation of all user inputs

### Performance Features
- **Async Operations**: Non-blocking I/O operations
- **Image Optimization**: Automatic resizing and enhancement
- **Caching**: OCR engine initialization
- **Request Timing**: Performance monitoring middleware

## Future Enhancements

### Planned Features
- **Database Integration**: Persistent storage for analyses and results
- **User Authentication**: User management and session handling
- **Batch Processing**: Multiple image analysis
- **Export Formats**: PDF, PNG, SVG export options
- **Collaboration**: Shared mind maps and quizzes
- **Mobile API**: Optimized endpoints for mobile applications

### Technical Improvements
- **Redis Caching**: Response caching for improved performance
- **Background Tasks**: Async processing for long-running operations
- **WebSocket Support**: Real-time updates for collaborative features
- **API Rate Limiting**: Request throttling and quota management
- **Monitoring**: Application metrics and health monitoring

## Troubleshooting

### Common Issues
1. **OCR Failures**: Check image quality and ensure text is readable
2. **API Key Errors**: Verify GROK_API_KEY is set correctly
3. **File Upload Issues**: Check file size and type restrictions
4. **Memory Issues**: Large images may require more system memory

### Debug Mode
Enable debug mode in `.env` file for detailed error messages and development features.

## Support and Contributing

This backend is designed for educational AI applications and supports the BrainMap AI frontend. For issues or contributions, refer to the project documentation and development guidelines.
