import React, { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  BarChart3, 
  Timer,
  Target,
  BookOpen
} from 'lucide-react';
import { QuizData } from '../types';

const API_BASE_URL = 'http://localhost:8000';

interface QuizSectionProps {
  data: QuizData;
}

const QuizSection: React.FC<QuizSectionProps> = ({ data }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [quizResults, setQuizResults] = useState<any>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isStarted && !showResults) {
      timer = setInterval(() => {
        setTimeSpent(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isStarted, showResults]);

  const currentQuestion = data.questions[currentQuestionIndex];
  const totalQuestions = data.questions.length;
  const answeredQuestions = Object.keys(userAnswers).length;
  const progress = (answeredQuestions / totalQuestions) * 100;

  const handleAnswerSelect = (answer: string) => {
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: answer
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/quizzes/${data.id}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userAnswers),
      });

      if (!response.ok) {
        throw new Error('Failed to submit quiz');
      }

      const results = await response.json();
      setQuizResults(results);
      setShowResults(true);

    } catch (error) {
      console.error('Quiz submission failed:', error);
      alert('Failed to submit quiz. Please try again.');
    }
  };

  const handleStartQuiz = () => {
    setIsStarted(true);
    setTimeSpent(0);
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);
    setTimeSpent(0);
    setIsStarted(false);
    setQuizResults(null);
  };

  const getQuestionTypeIcon = (type: string) => {
    switch (type) {
      case 'multiple_choice':
        return <HelpCircle className="h-5 w-5" />;
      case 'true_false':
        return <Target className="h-5 w-5" />;
      case 'fill_blank':
        return <BookOpen className="h-5 w-5" />;
      case 'short_answer':
        return <BookOpen className="h-5 w-5" />;
      default:
        return <HelpCircle className="h-5 w-5" />;
    }
  };

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'multiple_choice':
        return 'Multiple Choice';
      case 'true_false':
        return 'True/False';
      case 'fill_blank':
        return 'Fill in the Blank';
      case 'short_answer':
        return 'Short Answer';
      default:
        return 'Question';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isStarted) {
    return (
      <div className="card text-center">
        <div className="mb-6">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <HelpCircle className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {data.title}
          </h2>
          <p className="text-gray-600 mb-4">
            {data.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{totalQuestions}</div>
            <div className="text-sm text-blue-700">Questions</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{data.difficulty}</div>
            <div className="text-sm text-purple-700">Difficulty</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{data.estimated_time}m</div>
            <div className="text-sm text-green-700">Est. Time</div>
          </div>
        </div>

        <button
          onClick={handleStartQuiz}
          className="btn-primary text-lg px-8 py-3"
        >
          Start Quiz
        </button>
      </div>
    );
  }

  if (showResults && quizResults) {
    const { score, correct_answers, total_questions } = quizResults;
    const timeFormatted = formatTime(timeSpent);

    return (
      <div className="card">
        <div className="text-center mb-6">
          <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
            score >= 80 ? 'bg-green-100' : 
            score >= 60 ? 'bg-yellow-100' : 'bg-red-100'
          }`}>
            {score >= 80 ? (
              <CheckCircle className="h-10 w-10 text-green-600" />
            ) : score >= 60 ? (
              <Target className="h-10 w-10 text-yellow-600" />
            ) : (
              <XCircle className="h-10 w-10 text-red-600" />
            )}
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
          <p className="text-gray-600">Here's how you performed</p>
        </div>

        {/* Score Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
            <div className="text-3xl font-bold text-blue-600">{score}%</div>
            <div className="text-sm text-gray-600">Score</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
            <div className="text-3xl font-bold text-green-600">{correct_answers}/{total_questions}</div>
            <div className="text-sm text-gray-600">Correct</div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
            <div className="text-3xl font-bold text-purple-600">{timeFormatted}</div>
            <div className="text-sm text-gray-600">Time</div>
          </div>
        </div>

        {/* Performance Message */}
        <div className={`text-center p-4 rounded-lg mb-6 ${
          score >= 80 ? 'bg-green-50 text-green-800' :
          score >= 60 ? 'bg-yellow-50 text-yellow-800' :
          'bg-red-50 text-red-800'
        }`}>
          <p className="font-medium">
            {quizResults.feedback}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleRestartQuiz}
            className="btn-primary flex-1 flex items-center justify-center"
          >
            <RotateCcw className="h-5 w-5 mr-2" />
            Retake Quiz
          </button>
          <button
            onClick={() => setShowResults(false)}
            className="btn-outline flex-1 flex items-center justify-center"
          >
            <BarChart3 className="h-5 w-5 mr-2" />
            Review Answers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      {/* Quiz Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Question {currentQuestionIndex + 1} of {totalQuestions}</h2>
          <p className="text-gray-600">{data.title}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Timer className="h-4 w-4" />
            <span>{formatTime(timeSpent)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <BarChart3 className="h-4 w-4" />
            <span>{answeredQuestions}/{totalQuestions}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm text-gray-500">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          {getQuestionTypeIcon(currentQuestion.type)}
          <span className="text-sm text-gray-600">
            {getQuestionTypeLabel(currentQuestion.type)}
          </span>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
            {currentQuestion.difficulty}
          </span>
        </div>
        
        <h3 className="text-lg font-medium text-gray-800 mb-4">
          {currentQuestion.question}
        </h3>

        {/* Answer Options */}
        {currentQuestion.type === 'multiple_choice' && currentQuestion.options && (
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                  userAnswers[currentQuestion.id] === option
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="font-medium text-gray-800">{option}</span>
              </button>
            ))}
          </div>
        )}

        {currentQuestion.type === 'true_false' && (
          <div className="grid grid-cols-2 gap-3">
            {['True', 'False'].map((option) => (
              <button
                key={option}
                onClick={() => handleAnswerSelect(option)}
                className={`p-4 rounded-lg border-2 transition-colors text-center ${
                  userAnswers[currentQuestion.id] === option
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="font-medium text-gray-800">{option}</span>
              </button>
            ))}
          </div>
        )}

        {currentQuestion.type === 'fill_blank' && (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Type your answer here..."
              value={userAnswers[currentQuestion.id] || ''}
              onChange={(e) => handleAnswerSelect(e.target.value)}
              className="input-field text-center text-lg"
            />
          </div>
        )}

        {currentQuestion.type === 'short_answer' && (
          <div className="space-y-3">
            <textarea
              placeholder="Write your answer here..."
              value={userAnswers[currentQuestion.id] || ''}
              onChange={(e) => handleAnswerSelect(e.target.value)}
              className="input-field text-center min-h-[100px] resize-none"
            />
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePreviousQuestion}
          disabled={currentQuestionIndex === 0}
          className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        <div className="text-sm text-gray-600">
          Question {currentQuestionIndex + 1} of {totalQuestions}
        </div>

        <button
          onClick={handleNextQuestion}
          disabled={!userAnswers[currentQuestion.id]}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          {currentQuestionIndex === totalQuestions - 1 ? 'Finish Quiz' : 'Next Question'}
          <ArrowRight className="h-4 w-4 ml-2" />
        </button>
      </div>
    </div>
  );
};

export default QuizSection;

