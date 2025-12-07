"""
itinerary_service.py - AI Itinerary Generation Service

This module handles the core AI functionality for generating travel itineraries.
It uses Google's Gemini AI model with RAG (Retrieval-Augmented Generation) context
to create personalized day-by-day travel plans.

Functions:
    generate_mock_itinerary: Creates a test itinerary without AI (for development)
    generate_itinerary_with_ai: Main function that calls Gemini API with RAG context

AI Integration:
    - Model: Google Gemini 1.5 Flash
    - Context: RAG-enhanced prompts with local travel knowledge
    - Output: Structured JSON parsed into Pydantic models

Author: Louise Deeth
Date: November 2025
"""

from models import TravelPreferences, Itinerary, ItineraryDay, Activity
import os
import json
import google.generativeai as genai
from dotenv import load_dotenv, find_dotenv
from rag_service import retrieve_context

# Load environment variables from the nearest .env (supports root-level files)
load_dotenv(find_dotenv())

# Configure Google Gemini AI with API key from environment
if os.getenv("GEMINI_API_KEY"):
    genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

def list_available_models():
    """Debug: List all available Gemini models"""
    try:
        print("\n" + "="*60)
        print("🔍 CHECKING AVAILABLE GEMINI MODELS:")
        print("="*60)
        model_count = 0
        for m in genai.list_models():
            if 'generateContent' in m.supported_generation_methods:
                print(f"✓ {m.name}")
                model_count += 1
        print("="*60)
        print(f"Found {model_count} models that support generateContent")
        print("="*60 + "\n")
    except Exception as e:
        print(f"❌ Could not list models: {e}")

# Call it to see available models on startup
list_available_models()

def generate_mock_itinerary(prefs: TravelPreferences) -> Itinerary:
    """
    Generates a mock itinerary based on preferences.
    Used when no API key is available or for testing.
    """
    # Mock logic to vary the output slightly based on input
    activities = []
    
    if "food" in prefs.interests:
        activities.append(Activity(
            time="12:00 PM",
            description=f"Lunch at a famous local restaurant in {prefs.destination}",
            location=f"Downtown {prefs.destination}",
            estimated_cost=f"{prefs.currency}25"
        ))
    
    if "history" in prefs.interests:
        activities.append(Activity(
            time="10:00 AM",
            description=f"Visit the historic museum of {prefs.destination}",
            location=f"Old Town {prefs.destination}",
            estimated_cost=f"{prefs.currency}15"
        ))
        
    # Fill in a default activity if empty
    if not activities:
        activities.append(Activity(
            time="10:00 AM",
            description=f"Explore the city center of {prefs.destination}",
            location="City Center",
            estimated_cost="Free"
        ))

    days = []
    for i in range(1, prefs.duration_days + 1):
        days.append(ItineraryDay(
            day_number=i,
            activities=activities  # Repeating for now
        ))

    return Itinerary(
        trip_title=f"My {prefs.travel_style} trip to {prefs.destination}",
        days=days,
        total_estimated_cost=f"{prefs.currency}{prefs.budget}"
    )

def generate_itinerary_with_ai(prefs: TravelPreferences) -> Itinerary:
    """
    Generates a real itinerary using Google Gemini.
    """
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key or api_key == "your_gemini_key_here":
        print("⚠️  No Gemini API key found, using mock data.")
        return generate_mock_itinerary(prefs)

    # Retrieve relevant context using RAG
    rag_context = retrieve_context(prefs.destination, prefs.interests)

    prompt = f"""
    Create a {prefs.duration_days}-day travel itinerary for a trip to {prefs.destination}.
    Budget: {prefs.currency}{prefs.budget}
    Interests: {', '.join(prefs.interests)}
    Travel Style: {prefs.travel_style}

    {rag_context}
    
    If the local knowledge above is relevant, please incorporate it into the itinerary activities.

    Return the response in strict JSON format matching this structure:
    {{
        "trip_title": "string",
        "days": [
            {{
                "day_number": int,
                "activities": [
                    {{
                        "time": "string",
                        "description": "string",
                        "location": "string",
                        "estimated_cost": "string (e.g. {prefs.currency}20)"
                    }}
                ]
            }}
        ],
        "total_estimated_cost": "string (e.g. {prefs.currency}500)"
    }}
    """

    # Try multiple model names in order of preference
    model_names = [
        'gemini-1.5-flash',
        'gemini-1.5-flash-latest',
        'gemini-1.5-pro',
        'gemini-1.5-pro-latest',
        'gemini-pro',
        'models/gemini-1.5-flash',
        'models/gemini-1.5-flash-latest',
        'models/gemini-pro'
    ]

    for model_name in model_names:
        try:
            print(f"🔄 Attempting to use model: {model_name}")
            model = genai.GenerativeModel(model_name)
            response = model.generate_content(prompt)
            
            # Extract JSON from response (Gemini sometimes wraps it in markdown blocks)
            content = response.text
            if "```json" in content:
                content = content.split("```json")[1].split("```")[0]
            elif "```" in content:
                content = content.split("```")[1].split("```")[0]
                
            data = json.loads(content.strip())
            print(f"✅ Successfully generated itinerary using {model_name}")
            return Itinerary(**data)
            
        except Exception as e:
            error_msg = str(e)
            if "404" in error_msg or "not found" in error_msg.lower():
                print(f"❌ Model {model_name} not available: {error_msg[:100]}")
                continue  # Try next model
            else:
                # For other errors (like quota), log and fall back to mock
                print(f"⚠️  Error with {model_name}: {error_msg[:200]}")
                break  # Don't try other models for non-404 errors
    
    # If all models failed, use mock data
    print("⚠️  All Gemini models failed or unavailable, using enhanced mock data")
    return generate_mock_itinerary(prefs)