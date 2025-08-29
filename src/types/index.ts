// Image-related types
export interface ImageData {
  id: string;
  filename: string;
  url: string;
  content_type: string;
  size: number;
  uploaded_at: string;
  description?: string;
}

// Analysis result types
export interface AnalysisResult {
  id: string;
  image_id: string;
  content: string;
  summary: string;
  explanation: string;
  concepts: Concept[];
  confidence: number;
  processing_time: number;
  created_at: string;
}

export interface Concept {
  id: string;
  name: string;
  description: string;
  importance: number;
  related_concepts: string[];
}

// Mind map types
export interface MindMapData {
  id: string;
  analysis_id: string;
  nodes: MindMapNode[];
  edges: MindMapEdge[];
  layout: 'hierarchical' | 'radial' | 'force';
  created_at: string;
}

export interface MindMapNode {
  id: string;
  label: string;
  type: 'main' | 'concept' | 'detail';
  position: { x: number; y: number };
  data: {
    content: string;
    importance: number;
    color: string;
  };
}

export interface MindMapEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  type: 'hierarchy' | 'relationship' | 'connection';
}

// Quiz types
export interface QuizData {
  id: string;
  analysis_id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  difficulty: 'easy' | 'medium' | 'hard';
  estimated_time: number;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  type: 'multiple_choice' | 'true_false' | 'fill_blank' | 'short_answer';
  question: string;
  options?: string[];
  correct_answer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Upload progress types
export interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

// Processing status types
export interface ProcessingStatus {
  status: 'idle' | 'uploading' | 'processing' | 'analyzing' | 'generating' | 'complete' | 'error';
  message: string;
  progress?: number;
  error?: string;
}

