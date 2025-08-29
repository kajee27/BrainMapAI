#!/usr/bin/env python3
"""
Test script for Grok API integration
"""

import asyncio
import os
import sys
from dotenv import load_dotenv

# Add backend to path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), 'backend')))

from app.services.grok_service import GrokService

async def test_grok_api():
    """Test Grok API functionality"""
    
    print("🧪 Testing Grok API Integration...")
    print("=" * 50)
    
    try:
        # Initialize service
        grok_service = GrokService()
        print("✅ Grok service initialized successfully")
        
        # Test content
        test_content = """
        Machine learning is a subset of artificial intelligence that enables systems to learn 
        and improve from experience without being explicitly programmed. It involves algorithms 
        that can identify patterns in data and make predictions or decisions based on that data.
        """
        
        print(f"\n📝 Testing with content: {test_content[:100]}...")
        
        # Test comprehensive analysis
        print("\n🔍 Testing comprehensive analysis...")
        analysis = await grok_service.analyze_content(test_content, "Sample text about ML")
        print(f"✅ Analysis completed with confidence: {analysis.get('confidence', 'N/A')}")
        print(f"📊 Found {len(analysis.get('concepts', []))} concepts")
        
        # Test mind map generation
        print("\n🗺️ Testing mind map generation...")
        mindmap_data = await grok_service.generate_mindmap_data(analysis)
        print(f"✅ Mind map generated with {len(mindmap_data.get('nodes', []))} nodes")
        
        # Test quiz generation
        print("\n❓ Testing quiz generation...")
        questions = await grok_service.generate_quiz_questions(analysis, 3)
        print(f"✅ Quiz generated with {len(questions)} questions")
        
        print("\n🎉 All tests passed! Grok API is working correctly.")
        
    except Exception as e:
        print(f"\n❌ Test failed: {str(e)}")
        print("\n🔧 Troubleshooting:")
        print("1. Check if GROK_API_KEY is set in backend/env.example")
        print("2. Verify the API key is valid")
        print("3. Check internet connection")
        return False
    
    return True

if __name__ == "__main__":
    # Load environment variables
    load_dotenv('backend/env.example')
    
    # Run test
    success = asyncio.run(test_grok_api())
    
    if success:
        print("\n🚀 Ready to run BrainMap AI with real Grok integration!")
    else:
        print("\n⚠️ Please fix the issues before running the full application.")

