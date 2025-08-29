import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Upload, 
  Brain, 
  Map, 
  HelpCircle, 
  CheckCircle, 
  ArrowRight,
  Zap,
  Target,
  Users,
  BookOpen,
  Lightbulb,
  Award
} from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: "01",
      icon: <Upload className="w-8 h-8 text-blue-600" />,
      title: "Upload Your Content",
      description: "Simply drag and drop or select images of your handwritten notes, textbook pages, diagrams, or any educational content.",
      details: [
        "Supports JPG, PNG, PDF formats",
        "Handles handwritten and printed text",
        "Works with diagrams and charts",
        "No file size restrictions"
      ]
    },
    {
      number: "02",
      icon: <Brain className="w-8 h-8 text-purple-600" />,
      title: "AI Analysis & Processing",
      description: "Our advanced AI uses OCR technology and natural language processing to extract, understand, and analyze your content.",
      details: [
        "OCR text extraction",
        "Key concept identification",
        "Content summarization",
        "Relationship mapping"
      ]
    },
    {
      number: "03",
      icon: <Map className="w-8 h-8 text-green-600" />,
      title: "Generate Mind Maps",
      description: "Transform complex information into visual, interactive mind maps that show connections and hierarchies.",
      details: [
        "Automatic layout generation",
        "Interactive node exploration",
        "Customizable visual styles",
        "Export capabilities"
      ]
    },
    {
      number: "04",
      icon: <HelpCircle className="w-8 h-8 text-orange-600" />,
      title: "Create Learning Quizzes",
      description: "Generate personalized quizzes based on your content to test understanding and reinforce learning.",
      details: [
        "AI-generated questions",
        "Multiple choice format",
        "Instant scoring",
        "Performance tracking"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      title: "Save Time",
      description: "Reduce hours of manual note-taking to minutes of AI processing"
    },
    {
      icon: <Target className="w-6 h-6 text-green-600" />,
      title: "Focus Better",
      description: "Identify key concepts and eliminate information overload"
    },
    {
      icon: <Users className="w-6 h-6 text-purple-600" />,
      title: "Study Together",
      description: "Share mind maps and quizzes with study groups"
    },
    {
      icon: <BookOpen className="w-6 h-6 text-orange-600" />,
      title: "Learn Faster",
      description: "Visual learning improves retention and understanding"
    }
  ];

  const tips = [
    {
      icon: <Lightbulb className="w-5 h-5 text-yellow-600" />,
      text: "Use clear, well-lit images for best OCR results"
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-yellow-600" />,
      text: "Organize related content in single uploads for better mind maps"
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-yellow-600" />,
      text: "Review generated concepts before creating quizzes"
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-yellow-600" />,
      text: "Export mind maps for offline study sessions"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">How It Works</h1>
          <Link
            to="/"
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Simple Steps to Smarter Learning
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            BrainMap AI makes complex learning simple. Follow these four easy steps to transform your study materials into powerful learning tools.
          </p>
        </div>

        {/* Steps Section */}
        <div className="space-y-12 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Number and Icon */}
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full">
                  <span className="text-2xl font-bold text-blue-600">{step.number}</span>
                </div>
                <div className="flex items-center gap-4">
                  {step.icon}
                  <h3 className="text-2xl font-bold text-gray-800">{step.title}</h3>
                </div>
              </div>

              {/* Step Content */}
              <div className="bg-white rounded-xl border border-gray-200 p-8 ml-22">
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">{step.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {step.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Arrow (except for last step) */}
              {index < steps.length - 1 && (
                <div className="absolute left-8 top-20 transform translate-y-full">
                  <ArrowRight className="w-8 h-8 text-blue-400 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Why This Process Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  {benefit.icon}
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">{benefit.title}</h4>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pro Tips Section */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center gap-2">
            <Award className="w-6 h-6 text-blue-600" />
            Pro Tips for Best Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3">
                {tip.icon}
                <span className="text-gray-700">{tip.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Experience the power of AI-driven learning in just a few clicks. Upload your first image and see the magic happen!
            </p>
            <Link
              to="/"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Your First Analysis
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
