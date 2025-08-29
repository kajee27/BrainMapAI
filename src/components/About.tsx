import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  User, 
  Linkedin, 
  Code, 
  Lightbulb,
  Heart,
  Target,
  Users,
  Globe,
  Zap,
  Shield
} from 'lucide-react';

const About: React.FC = () => {
  const developerInfo = {
    name: "Kajeevan Jeyachandran",
    title: "AI Engineer",
    linkedin: "https://www.linkedin.com/in/kajeevanjeyachandran/",
    description: "Passionate AI engineer dedicated to creating innovative solutions that bridge the gap between artificial intelligence and human learning. Specializing in machine learning, natural language processing, and educational technology.",
    expertise: [
      "Machine Learning & AI",
      "Natural Language Processing",
      "Computer Vision",
      "Educational Technology",
      "Full-Stack Development",
      "Data Science"
    ]
  };

  const projectFeatures = [
    {
      icon: <Brain className="w-6 h-6 text-blue-600" />,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms for content understanding"
    },
    {
      icon: <Code className="w-6 h-6 text-purple-600" />,
      title: "Modern Tech Stack",
      description: "Built with React, FastAPI, and cutting-edge AI services"
    },
    {
      icon: <Shield className="w-6 h-6 text-green-600" />,
      title: "Privacy First",
      description: "Your data stays secure and private"
    },
    {
      icon: <Zap className="w-6 h-6 text-orange-600" />,
      title: "Lightning Fast",
      description: "Optimized for speed and performance"
    }
  ];

  const mission = {
    title: "Our Mission",
    description: "To democratize AI-powered learning by making advanced educational technology accessible to students worldwide. We believe that every student deserves the tools to learn smarter, not harder.",
    values: [
      {
        icon: <Target className="w-5 h-5 text-blue-600" />,
        title: "Accessibility",
        description: "Making AI learning tools available to everyone"
      },
      {
        icon: <Heart className="w-5 h-5 text-red-600" />,
        title: "User-Centric",
        description: "Designing with students' needs in mind"
      },
      {
        icon: <Lightbulb className="w-5 h-5 text-yellow-600" />,
        title: "Innovation",
        description: "Pushing the boundaries of educational technology"
      },
      {
        icon: <Users className="w-5 h-5 text-green-600" />,
        title: "Community",
        description: "Building a supportive learning ecosystem"
      }
    ]
  };

  const technology = {
    title: "Technology & Innovation",
    description: "BrainMap AI leverages the latest advancements in artificial intelligence, including state-of-the-art OCR technology, natural language processing, and machine learning algorithms to provide an unparalleled learning experience.",
    stack: [
      "React & TypeScript",
      "FastAPI & Python",
      "AI/ML Services",
      "OCR Technology",
      "Cloud Infrastructure",
      "Responsive Design"
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">About</h1>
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
            About BrainMap AI
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Revolutionizing education through the power of artificial intelligence. BrainMap AI is designed to make learning more effective, engaging, and accessible for students worldwide.
          </p>
        </div>

        {/* Developer Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-12">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{developerInfo.name}</h3>
            <p className="text-lg text-gray-600 mb-4">{developerInfo.title}</p>
            <a
              href={developerInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              Connect on LinkedIn
            </a>
          </div>
          
          <p className="text-gray-700 text-center mb-6 leading-relaxed max-w-3xl mx-auto">
            {developerInfo.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {developerInfo.expertise.map((skill, index) => (
              <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
                <span className="text-blue-800 font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">{mission.title}</h3>
          <p className="text-gray-700 text-center mb-8 leading-relaxed max-w-3xl mx-auto">
            {mission.description}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mission.values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  {value.icon}
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">{value.title}</h4>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">{technology.title}</h3>
          <p className="text-gray-700 text-center mb-8 leading-relaxed max-w-3xl mx-auto">
            {technology.description}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {technology.stack.map((tech, index) => (
              <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center">
                <span className="text-gray-800 font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project Features */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            What Makes BrainMap AI Special
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projectFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">{feature.title}</h4>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Future Vision */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200 p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center gap-2">
            <Globe className="w-6 h-6 text-purple-600" />
            Our Vision for the Future
          </h3>
          <p className="text-gray-700 text-center mb-6 leading-relaxed max-w-3xl mx-auto">
            We envision a world where AI-powered learning tools are accessible to every student, regardless of their background or location. Our goal is to continuously innovate and improve, making education more personalized, effective, and engaging.
          </p>
          <div className="text-center">
            <Link
              to="/"
              className="inline-block bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Join Us on This Journey
            </Link>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Have questions, suggestions, or want to collaborate? We'd love to hear from you and discuss how we can work together to improve education through AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={developerInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                Connect on LinkedIn
              </a>
              <Link
                to="/"
                className="inline-block bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Try BrainMap AI
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
