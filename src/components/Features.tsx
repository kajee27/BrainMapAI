import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Image, 
  Map, 
  HelpCircle, 
  Zap, 
  Shield, 
  Smartphone, 
  Clock,
  Target,
  TrendingUp,
  Users,
  Globe
} from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Image className="w-8 h-8 text-blue-600" />,
      title: "Smart Image Analysis",
      description: "Upload handwritten notes, textbook pages, or diagrams and let our AI extract and understand the content automatically.",
      highlight: "OCR + AI Processing"
    },
    {
      icon: <Brain className="w-8 h-8 text-purple-600" />,
      title: "AI Content Understanding",
      description: "Advanced AI algorithms analyze your content to identify key concepts, relationships, and important information.",
      highlight: "Deep Learning"
    },
    {
      icon: <Map className="w-8 h-8 text-green-600" />,
      title: "Interactive Mind Maps",
      description: "Transform complex information into visual, interconnected mind maps that make learning intuitive and engaging.",
      highlight: "Visual Learning"
    },
    {
      icon: <HelpCircle className="w-8 h-8 text-orange-600" />,
      title: "AI-Generated Quizzes",
      description: "Test your knowledge with personalized quizzes generated from your content, ensuring comprehensive understanding.",
      highlight: "Adaptive Testing"
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-600" />,
      title: "Instant Results",
      description: "Get analysis results, mind maps, and quizzes in seconds, not hours. Perfect for last-minute study sessions.",
      highlight: "Real-time Processing"
    },
    {
      icon: <Shield className="w-8 h-8 text-red-600" />,
      title: "Privacy First",
      description: "Your data stays private and secure. We process everything locally and don't store your personal information.",
      highlight: "Data Security"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-indigo-600" />,
      title: "Mobile Optimized",
      description: "Study anywhere, anytime. Our responsive design works perfectly on all devices, from phones to desktops.",
      highlight: "Cross-platform"
    },
    {
      icon: <Clock className="w-8 h-8 text-teal-600" />,
      title: "Time Efficient",
      description: "Save hours of manual note-taking and organization. Let AI do the heavy lifting while you focus on learning.",
      highlight: "Productivity Boost"
    }
  ];

  const benefits = [
    {
      icon: <Target className="w-6 h-6 text-blue-600" />,
      title: "Focused Learning",
      description: "Identify and focus on the most important concepts from your materials."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-green-600" />,
      title: "Better Retention",
      description: "Visual learning through mind maps improves memory and understanding."
    },
    {
      icon: <Users className="w-6 h-6 text-purple-600" />,
      title: "Collaborative Study",
      description: "Share mind maps and quizzes with study groups for enhanced learning."
    },
    {
      icon: <Globe className="w-6 h-6 text-orange-600" />,
      title: "Universal Access",
      description: "Works with any language and any type of educational content."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">Features</h1>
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
            Powerful Features for Modern Learning
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            BrainMap AI combines cutting-edge AI technology with intuitive design to revolutionize how you study and learn.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-4">
                {feature.icon}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{feature.title}</h3>
                  <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                    {feature.highlight}
                  </span>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Why Choose BrainMap AI?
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

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Learning?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of students who are already using BrainMap AI to study smarter, not harder.
            </p>
            <Link
              to="/"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Learning Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
