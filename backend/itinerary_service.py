"""
itinerary_service.py - AI Itinerary Generation Service

This module handles the core AI functionality for generating travel itineraries.
It uses Google's Gemini AI model with RAG (Retrieval-Augmented Generation) context
to create personalized day-by-day travel plans.

Functions:
    generate_mock_itinerary: Creates a test itinerary without AI (for development)
    generate_itinerary_with_ai: Main function that calls Gemini API with RAG context

AI Integration:
    - Model: Google Gemini 2.0 Flash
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

def generate_mock_itinerary(prefs: TravelPreferences) -> Itinerary:
    """
    Generates a mock itinerary based on preferences.
    Used when no API key is available or for testing.
    """
    # ...existing code...
    # Mock logic to vary the output slightly based on input
    activities = []
    if "food" in prefs.interests:
        activities.append(Activity(
            time="12:00 PM",
            description=f"Lunch at a famous local restaurant in {prefs.destination}",
            location=f"Downtown {prefs.destination}",
            estimated_cost=f"{prefs.currency}{prefs.currency}"
        ))
    
    if "history" in prefs.interests:
        activities.append(Activity(
            time="10:00 AM",
            description=f"Visit the historic museum of {prefs.destination}",
            location=f"Old Town {prefs.destination}",
            estimated_cost=f"{prefs.currency}"
        ))
        
    # Fill in a default activity if empty
    if not activities:
        activities.append(Activity(
            time="10:00 AM",
            description=f"Explore the city center of {prefs.destination}",
            location=f"City Center",
            estimated_cost="Free"
        ))

    days = []
    for i in range(1, prefs.duration_days + 1):
        days.append(ItineraryDay(
            day_number=i,
            activities=activities # Repeating for now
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
        print("No Gemini API key found, using mock data.")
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

    try:
        # Use gemini-2.0-flash as found in available models
        model = genai.GenerativeModel('gemini-2.0-flash')
        response = model.generate_content(prompt)
        
        # Extract JSON from response (Gemini sometimes wraps it in markdown blocks)
        content = response.text
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0]
        elif "```" in content:
            content = content.split("```")[1].split("```")[0]
            
        data = json.loads(content)
        return Itinerary(**data)
    except Exception as e:
        print(f"Error generating itinerary with Gemini: {e}")
        return generate_mock_itinerary(prefs)
