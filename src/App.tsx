import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import ImageUpload from './components/ImageUpload';
import LoadingScreen from './components/LoadingScreen';
import ResultsDashboard from './components/ResultsDashboard';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import About from './components/About';
import { ImageData, AnalysisResult, MindMapData, QuizData } from './types';
import { Brain, Camera, Map } from 'lucide-react'; // Added missing import for Brain icon

type AppState = "UPLOAD" | "LOADING" | "RESULTS";

const API_BASE_URL = 'http://localhost:8000';

// Main App Component for the AI functionality
function MainApp() {
  const [appState, setAppState] = useState<AppState>("UPLOAD");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [mindMapData, setMindMapData] = useState<MindMapData | null>(null);
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = async (imageData: ImageData) => {
    setAppState("LOADING");
    setError(null);

    try {
      // Analyze content
      const analysisResponse = await fetch(`${API_BASE_URL}/api/v1/analysis/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image_id: imageData.id }),
      });
      if (!analysisResponse.ok) throw new Error('Analysis failed');
      const analysisData = await analysisResponse.json();
      setAnalysisResult(analysisData);

      // Generate mind map and quiz in parallel
      const [mindMapResponse, quizResponse] = await Promise.all([
        fetch(`${API_BASE_URL}/api/v1/mindmaps/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ analysis_id: analysisData.id }),
        }),
        fetch(`${API_BASE_URL}/api/v1/quizzes/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ analysis_id: analysisData.id }),
        }),
      ]);

      if (!mindMapResponse.ok) throw new Error('Mind map generation failed');
      if (!quizResponse.ok) throw new Error('Quiz generation failed');

      const mindMapData = await mindMapResponse.json();
      const quizData = await quizResponse.json();

      setMindMapData(mindMapData);
      setQuizData(quizData);
      setAppState("RESULTS");

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setAppState("UPLOAD");
    }
  };

  const handleRestart = () => {
    setAppState("UPLOAD");
    setAnalysisResult(null);
    setMindMapData(null);
    setQuizData(null);
    setError(null);
  };

  const renderContent = () => {
    switch (appState) {
      case "LOADING":
        return <LoadingScreen />;
      case "RESULTS":
        if (analysisResult && mindMapData && quizData) {
          return (
            <ResultsDashboard
              analysisResult={analysisResult}
              mindMapData={mindMapData}
              quizData={quizData}
              onRestart={handleRestart}
            />
          );
        }
        // Fallback to upload if data is missing
        return <ImageUpload onImageUpload={handleImageUpload} isProcessing={false} />;
      case "UPLOAD":
      default:
        return (
          <div className="min-h-screen flex flex-col">
            {/* Hero Section - More Compact */}
            <div className="text-center py-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 rounded-3xl mb-6">
              <div className="max-w-4xl mx-auto px-6">
                <div className="flex items-center justify-center mb-3">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-2xl mr-4">
                    <Brain className="h-8 w-8 text-white" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    BrainMap AI
                  </h1>
                </div>
                <p className="text-lg text-gray-600 mb-4 max-w-2xl mx-auto">
                  Transform your study materials into interactive mind maps and quizzes with AI
                </p>
                
                {/* Feature Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                  <div className="bg-white/70 backdrop-blur-sm rounded-xl p-3 border border-white/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                    <div className="text-2xl font-bold text-blue-600 mb-1 flex justify-center">
                      <Camera className="h-6 w-6" />
                    </div>
                    <div className="text-sm font-medium text-gray-700 text-center">Smart OCR</div>
                  </div>
                  <div className="bg-white/70 backdrop-blur-sm rounded-xl p-3 border border-white/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                    <div className="text-2xl font-bold text-purple-600 mb-1 flex justify-center">
                      <Brain className="h-6 w-6" />
                    </div>
                    <div className="text-sm font-medium text-gray-700 text-center">AI Analysis</div>
                  </div>
                  <div className="bg-white/70 backdrop-blur-sm rounded-xl p-3 border border-white/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                    <div className="text-2xl font-bold text-green-600 mb-1 flex justify-center">
                      <Map className="h-6 w-6" />
                    </div>
                    <div className="text-sm font-medium text-gray-700 text-center">Mind Maps</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Upload Section - More Compact */}
            <div className="flex-1 flex flex-col lg:flex-row gap-6 items-center justify-center">
              {/* Left Side - Upload Area */}
              <div className="flex-1 max-w-lg">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                  <div className="text-center mb-4">
                    <h2 className="text-xl font-bold text-gray-800 mb-2">Start Learning</h2>
                    <p className="text-gray-600">Upload your study materials to begin</p>
                  </div>
                  
                  {error && (
                    <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-red-600 text-sm">{error}</p>
                    </div>
                  )}
                  
                  <ImageUpload onImageUpload={handleImageUpload} isProcessing={false} />
                </div>
              </div>

              {/* Right Side - Preview/Info */}
              <div className="flex-1 max-w-lg">
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-6 border border-gray-200 relative overflow-hidden">
                  {/* Animated background elements */}
                  <div className="absolute top-0 left-0 w-full h-full opacity-20">
                    <div className="absolute top-4 left-4 w-20 h-20 bg-blue-200/30 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-8 right-6 w-16 h-16 bg-blue-200/30 rounded-full animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 right-4 w-12 h-12 bg-blue-200/30 rounded-full animate-pulse delay-500"></div>
                  </div>
                  
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-800">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      How It Works
                    </h3>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-3 group">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-700 group-hover:bg-blue-200 transition-colors duration-300">1</div>
                        <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300 text-sm">Upload your image or document</span>
                      </div>
                      <div className="flex items-center gap-3 group">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-700 group-hover:bg-blue-200 transition-colors duration-300">2</div>
                        <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300 text-sm">AI analyzes and extracts content</span>
                      </div>
                      <div className="flex items-center gap-3 group">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-700 group-hover:bg-blue-200 transition-colors duration-300">3</div>
                        <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300 text-sm">Get mind maps and quizzes instantly</span>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-green-600 text-sm font-medium">Ready to use</span>
                      </div>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Perfect for handwritten notes, textbook pages, diagrams, and more!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {renderContent()}
      </div>
    </main>
  );
}

// Main App Component with Routing
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-text">
        <Header />
        <Routes>
          <Route path="/" element={<MainApp />} />
          <Route path="/features" element={<Features />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

