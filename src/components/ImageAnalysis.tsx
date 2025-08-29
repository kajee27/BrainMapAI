import React from 'react';
import { Lightbulb, Target, CheckCircle } from 'lucide-react';
import { AnalysisResult } from '../types';

interface ImageAnalysisProps {
  analysisResult: AnalysisResult;
}

const ImageAnalysis: React.FC<ImageAnalysisProps> = ({ analysisResult }) => {
  return (
    <div className="card">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          AI Analysis Results
        </h2>
      </div>

      <div className="space-y-6 animate-fade-in">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
          <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
          <h3 className="text-lg font-semibold text-green-800 mb-1">
            Analysis Complete!
          </h3>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-800 flex items-center">
            <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
            Content Summary
          </h4>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-gray-700">{analysisResult.summary}</p>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-800 flex items-center">
            <Target className="h-5 w-5 text-blue-500 mr-2" />
            Key Concepts
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analysisResult.concepts.map((concept) => (
              <div
                key={concept.id}
                className="bg-white border border-gray-200 rounded-lg p-3"
              >
                <h5 className="font-medium text-gray-800">{concept.name}</h5>
                <p className="text-sm text-gray-600">{concept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageAnalysis;
