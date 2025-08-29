import React, { useState } from 'react';
import { 
  Brain, 
  Map, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2,
  BarChart3
} from 'lucide-react';
import { AnalysisResult, MindMapData, QuizData } from '../types';
import SimpleMindMap from './SimpleMindMap';
import QuizComponent from './QuizComponent';

interface ResultsDashboardProps {
  analysisResult: AnalysisResult;
  mindMapData: MindMapData;
  quizData: QuizData;
  onRestart: () => void;
}

type PageType = 'summary' | 'analysis' | 'mindmap' | 'quiz';

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  analysisResult,
  mindMapData,
  quizData,
  onRestart
}) => {
  const [currentPage, setCurrentPage] = useState<PageType>('summary');

  const pages: { id: PageType; title: string; icon: React.ReactNode; description: string }[] = [
    {
      id: 'summary',
      title: 'Summary Overview',
      icon: <BarChart3 className="w-5 h-5" />,
      description: 'Complete results overview'
    },
    {
      id: 'analysis',
      title: 'AI Analysis',
      icon: <Brain className="w-5 h-5" />,
      description: 'Detailed content analysis'
    },
    {
      id: 'mindmap',
      title: 'Mind Map',
      icon: <Map className="w-5 h-5" />,
      description: 'Visual knowledge structure'
    },
    {
      id: 'quiz',
      title: 'AI Quiz',
      icon: <HelpCircle className="w-5 h-5" />,
      description: 'Test your knowledge'
    }
  ];

  const currentPageIndex = pages.findIndex(p => p.id === currentPage);
  const canGoNext = currentPageIndex < pages.length - 1;
  const canGoPrev = currentPageIndex > 0;

  const goToPage = (page: PageType) => setCurrentPage(page);
  const goNext = () => {
    if (canGoNext) {
      const nextPage = pages[currentPageIndex + 1];
      setCurrentPage(nextPage.id);
    }
  };
  const goPrev = () => {
    if (canGoPrev) {
      const prevPage = pages[currentPageIndex - 1];
      setCurrentPage(prevPage.id);
    }
  };

  const renderSummaryPreview = () => (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-primary" />
        Quick Summary
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-primary">{analysisResult.concepts?.length || 0}</div>
          <div className="text-sm text-gray-600">Key Concepts</div>
        </div>
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{mindMapData.nodes?.length || 0}</div>
          <div className="text-sm text-gray-600">Mind Map Nodes</div>
        </div>
        <div className="text-center p-3 bg-purple-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">{quizData.questions?.length || 0}</div>
          <div className="text-sm text-gray-600">Quiz Questions</div>
        </div>
      </div>
    </div>
  );

  const renderPageContent = () => {
    switch (currentPage) {
      case 'summary':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Complete Analysis Results</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Analysis Summary */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-primary" />
                    AI Analysis Summary
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">{analysisResult.summary}</p>
                  </div>
                  {analysisResult.concepts && analysisResult.concepts.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-700 mb-2">Key Concepts:</h4>
                      <div className="flex flex-wrap gap-2">
                        {analysisResult.concepts.map((concept, index) => (
                          <span key={index} className="px-3 py-1 bg-primary text-white text-sm rounded-full">
                            {concept.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Mind Map Preview */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Map className="w-5 h-5 text-primary" />
                    Mind Map Overview
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 mb-3">Knowledge structure with {mindMapData.nodes?.length || 0} interconnected concepts</p>
                    <div className="flex flex-wrap gap-2">
                      {mindMapData.nodes?.slice(0, 5).map((node, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                          {node.label}
                        </span>
                      ))}
                      {mindMapData.nodes && mindMapData.nodes.length > 5 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{mindMapData.nodes.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quiz Summary */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-3">
                  <HelpCircle className="w-5 h-5 text-primary" />
                  Quiz Overview
                </h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">
                    {quizData.questions?.length || 0} questions generated to test your understanding of the content.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'analysis':
        return (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <Brain className="w-8 h-8 text-primary" />
              AI Content Analysis
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Content Summary</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700 leading-relaxed">{analysisResult.summary}</p>
                </div>
              </div>

              {analysisResult.concepts && analysisResult.concepts.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Key Concepts Identified</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {analysisResult.concepts.map((concept, index) => (
                      <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                          <span className="font-medium text-blue-900">{concept.name}</span>
                        </div>
                        <p className="text-sm text-blue-700 mt-2">{concept.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Detailed Explanation</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700 leading-relaxed">{analysisResult.explanation}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'mindmap':
        return (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <Map className="w-8 h-8 text-primary" />
              Knowledge Mind Map
            </h2>
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 mb-4">
                  This mind map visualizes the key concepts and their relationships from your content analysis.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Total Nodes: {mindMapData.nodes?.length || 0}</h4>
                    <h4 className="font-medium text-gray-700 mb-2">Total Connections: {mindMapData.edges?.length || 0}</h4>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Layout Type: {mindMapData.layout}</h4>
                    <h4 className="font-medium text-gray-700 mb-2">Created: {new Date(mindMapData.created_at).toLocaleDateString()}</h4>
                  </div>
                </div>
              </div>

              {/* Visual Mind Map */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-4">Interactive Mind Map</h4>
                <div className="h-[600px] border border-gray-200 rounded-lg overflow-hidden">
                  <SimpleMindMap data={mindMapData} />
                </div>
              </div>
            </div>
          </div>
        );

      case 'quiz':
        return (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <HelpCircle className="w-8 h-8 text-primary" />
              AI-Generated Quiz
            </h2>
            
            <QuizComponent data={quizData} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">BrainMap AI Results</h1>
          <button
            onClick={onRestart}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Start New Analysis
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar Navigation */}
        <div className="w-64 bg-white border-r border-gray-200 min-h-screen">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Navigation
            </h3>
            <nav className="space-y-2">
              {pages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => goToPage(page.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    currentPage === page.id
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {page.icon}
                    <div>
                      <div className="font-medium">{page.title}</div>
                      <div className={`text-xs ${
                        currentPage === page.id ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {page.description}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 max-w-none">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Step {currentPageIndex + 1} of {pages.length}
              </span>
              <span className="text-sm text-gray-500">
                {pages[currentPageIndex].title}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentPageIndex + 1) / pages.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Summary Preview - Only show on Summary Overview page */}
          {currentPage === 'summary' && renderSummaryPreview()}

          {/* Page Content */}
          {renderPageContent()}

          {/* Breadcrumb Navigation */}
          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={goPrev}
              disabled={!canGoPrev}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                canGoPrev
                  ? 'bg-gray-600 text-white hover:bg-gray-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex items-center gap-2">
              {pages.map((page, index) => (
                <button
                  key={page.id}
                  onClick={() => goToPage(page.id)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    currentPage === page.id
                      ? 'bg-primary text-white'
                      : index <= currentPageIndex
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {index < currentPageIndex ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    index + 1
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={goNext}
              disabled={!canGoNext}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                canGoNext
                  ? 'bg-primary text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
