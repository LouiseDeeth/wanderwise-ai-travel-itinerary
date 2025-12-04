"""
main.py - FastAPI Application Entry Point

This module defines the FastAPI application and all API endpoints for the
WanderWise Travel Itinerary Builder. It handles HTTP requests, coordinates
between services, and manages CORS configuration for cross-origin requests.

Endpoints:
    GET  /                          - Health check
    POST /api/generate-itinerary    - Generate a new AI-powered itinerary
    GET  /api/itineraries           - Retrieve all saved itineraries
    DELETE /api/itineraries/{id}    - Delete a specific itinerary

Author: Louise Deeth
Date: November 2025
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import TravelPreferences, Itinerary
from itinerary_service import generate_itinerary_with_ai
from db_service import save_itinerary, get_all_itineraries, delete_itinerary

# Initialize FastAPI application
app = FastAPI(
    title="WanderWise API",
    description="AI-powered travel itinerary generation API",
    version="1.0.0"
)

# Configure CORS (Cross-Origin Resource Sharing)
# This allows the React frontend to communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow ALL origins for Codespaces compatibility
    allow_credentials=True,
    allow_methods=["*"],  # Allow all HTTP methods
    allow_headers=["*"],  # Allow all headers
)

@app.get("/")
def read_root():
    """
    Health check endpoint.
    
    Returns:
        dict: A welcome message confirming the API is running.
    """
    return {"message": "Hello from the Travel Itinerary Builder Backend!"}


@app.post("/api/generate-itinerary", response_model=Itinerary)
def generate_itinerary(preferences: TravelPreferences):
    """
    Generate a personalized travel itinerary using AI.
    
    This endpoint takes user travel preferences, generates an AI-powered
    itinerary using Google Gemini with RAG context, and automatically
    saves it to the Supabase database.
    
    Args:
        preferences (TravelPreferences): User's travel preferences including:
            - destination: Target travel location
            - duration_days: Number of days for the trip
            - budget: Total budget amount
            - interests: List of interests (e.g., ["food", "history"])
            - travel_style: Pace preference ("relaxed", "packed", "balanced")
            - currency: Currency symbol for budget display
    
    Returns:
        Itinerary: Generated day-by-day travel plan with activities.
    """
    # Generate itinerary using AI service (includes RAG context)
    itinerary = generate_itinerary_with_ai(preferences)
    
    # Prepare data for database storage
    # Combines user preferences with generated itinerary
    data_to_save = {
        "destination": preferences.destination,
        "duration": preferences.duration_days,
        "budget": preferences.budget,
        "interests": preferences.interests,
        "currency": preferences.currency,
        "day_by_day_plan": itinerary.dict()  # Convert Pydantic model to dict
    }
    
    # Persist to Supabase database
    save_itinerary(data_to_save)
    
    return itinerary


@app.get("/api/itineraries")
def get_itineraries():
    """
    Retrieve all saved itineraries from the database.
    
    Returns:
        list: Array of all saved itinerary objects from Supabase.
    """
    return get_all_itineraries()


@app.delete("/api/itineraries/{itinerary_id}")
def delete_itinerary_endpoint(itinerary_id: int):
    """
    Delete a specific itinerary from the database.
    
    Args:
        itinerary_id (int): The unique ID of the itinerary to delete.
    
    Returns:
        dict: Success message confirming deletion.
    """
    result = delete_itinerary(itinerary_id)
    return {"message": "Itinerary deleted successfully"}

from weather_service import get_weather_forecast, get_exchange_rate

@app.get("/api/weather/{city}")
def get_weather(city: str):
    """
    Get current weather for a city.
    """
    return {"weather": get_weather_forecast(city)}

@app.get("/api/exchange-rate")
def get_rate(base: str, target: str):
    """
    Get exchange rate between two currencies.
    """
    return {"rate": get_exchange_rate(base, target)}
