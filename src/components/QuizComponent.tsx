import React, { useState } from 'react';
import { CheckCircle, XCircle, BarChart3, Clock, Award, ChevronLeft, ChevronRight, Play, Check } from 'lucide-react';
import { QuizData } from '../types';

interface QuizProps {
  data: QuizData;
}

const QuizComponent: React.FC<QuizProps> = ({ data }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: string }>({});
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  const currentQuestion = data.questions[currentQuestionIndex];
  const totalQuestions = data.questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleAnswerSelect = (answer: string) => {
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    setShowResults(true);
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);
    setQuizStarted(false);
  };

  const calculateScore = () => {
    let correct = 0;
    let total = 0;
    
    data.questions.forEach(question => {
      const userAnswer = userAnswers[question.id];
      if (userAnswer) {
        total += question.point || 10;
        if (userAnswer === question.correctAnswer) {
          correct += question.point || 10;
        }
      }
    });
    
    return {
      score: total > 0 ? Math.round((correct / total) * 100) : 0,
      correctPoints: correct,
      totalPoints: total,
      correctAnswers: data.questions.filter(q => userAnswers[q.id] === q.correctAnswer).length,
      incorrectAnswers: data.questions.filter(q => userAnswers[q.id] && userAnswers[q.id] !== q.correctAnswer).length,
      totalQuestions: totalQuestions
    };
  };

  const renderQuestion = () => {
    const question = currentQuestion;
    const userAnswer = userAnswers[question.id];

    return (
      <div className="space-y-6">
        {/* Question Header */}
        <div className="text-center">
          <div className="text-sm text-gray-500 mb-2">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            {question.question}
          </h3>
          
          {/* Question Type Badge */}
          <div className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full mb-4">
            {question.questionType === 'multiple_choice' ? 'Multiple Choice' :
             question.questionType === 'true_false' ? 'True/False' :
             question.questionType === 'fill_in_the_blank' ? 'Fill in the Blank' :
             question.questionType === 'short_answer' ? 'Short Answer' : 'Question'}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Answer Options */}
        <div className="space-y-3">
          {question.questionType === 'multiple_choice' && question.answers && question.answers.length > 0 ? (
            // Multiple Choice
            question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(answer)}
                className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
                  userAnswer === answer
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    userAnswer === answer
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {userAnswer === answer && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <span className="font-medium text-gray-800">{answer}</span>
                </div>
              </button>
            ))
          ) : question.questionType === 'true_false' ? (
            // True/False
            <div className="grid grid-cols-2 gap-4">
              {['true', 'false'].map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswerSelect(option)}
                  className={`p-4 text-center border-2 rounded-lg transition-all duration-200 ${
                    userAnswer === option
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      userAnswer === option
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {userAnswer === option && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="font-medium text-gray-800 capitalize">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          ) : question.questionType === 'fill_in_the_blank' ? (
            // Fill in the Blank
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Type your answer here..."
                value={userAnswer || ''}
                onChange={(e) => handleAnswerSelect(e.target.value)}
                className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors"
              />
              <div className="text-sm text-gray-500">
                Hint: The answer is a single word or short phrase
              </div>
            </div>
          ) : question.questionType === 'short_answer' ? (
            // Short Answer
            <div className="space-y-3">
              <textarea
                placeholder="Type your answer here..."
                value={userAnswer || ''}
                onChange={(e) => handleAnswerSelect(e.target.value)}
                rows={3}
                className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors resize-none"
              />
              <div className="text-sm text-gray-500">
                Hint: Provide a brief explanation or answer
              </div>
            </div>
          ) : (
            // Fallback
            <div className="text-center text-gray-500 py-8">
              Question type not supported
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center pt-6">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              currentQuestionIndex === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="text-sm text-gray-500">
            {Object.keys(userAnswers).length} of {totalQuestions} answered
          </div>

          {currentQuestionIndex === totalQuestions - 1 ? (
            <button
              onClick={handleFinish}
              disabled={Object.keys(userAnswers).length < totalQuestions}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg transition-colors ${
                Object.keys(userAnswers).length < totalQuestions
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              <Check className="w-4 h-4" />
              Finish Quiz
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!userAnswers[question.id]}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                !userAnswers[question.id]
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  };

  if (showResults) {
    const results = calculateScore();
    
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Quiz Results</h2>
          <p className="text-gray-600">Here's how you performed</p>
        </div>

        {/* Score Summary */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {results.score}%
            </div>
            <div className="text-lg text-gray-700 mb-4">
              {results.score >= 70 ? 'Excellent!' : results.score >= 50 ? 'Good effort!' : 'Keep practicing!'}
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-600">{results.correctAnswers}</div>
                <div className="text-sm text-gray-600">Correct</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-red-600">{results.incorrectAnswers}</div>
                <div className="text-sm text-gray-600">Incorrect</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">{results.totalQuestions}</div>
                <div className="text-sm text-gray-600">Total</div>
              </div>
            </div>
            
            <div className="mt-4 text-sm text-gray-600">
              Points: {results.correctPoints} / {results.totalPoints}
            </div>
          </div>
        </div>

        {/* Question Review */}
        <div className="space-y-4 mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Question Review</h3>
          {data.questions.map((q, index) => {
            const userAnswer = userAnswers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            
            return (
              <div key={q.id} className={`p-4 rounded-lg border ${
                isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 mb-2">
                      Question {index + 1}: {q.question}
                    </p>
                    <div className="text-sm text-gray-600">
                      <p><strong>Your Answer:</strong> {userAnswer || 'No answer'}</p>
                      <p><strong>Correct Answer:</strong> {q.correctAnswer}</p>
                      {q.explanation && (
                        <p className="mt-2 text-blue-600"><strong>Explanation:</strong> {q.explanation}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex gap-3 justify-center">
          <button
            onClick={handleRetry}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry Quiz
          </button>
        </div>
      </div>
    );
  }

  if (!quizStarted) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{data.title}</h2>
          <p className="text-gray-600 mb-4">{data.description}</p>
          
          {/* Quiz Info */}
          <div className="flex items-center justify-center gap-6 text-sm text-gray-600 mb-8">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span>{data.questions?.length || 0} Questions</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{data.estimated_time} min</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>{data.difficulty}</span>
            </div>
          </div>

          <button
            onClick={() => setQuizStarted(true)}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto"
          >
            <Play className="w-5 h-5" />
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      {renderQuestion()}
    </div>
  );
};

export default QuizComponent;
