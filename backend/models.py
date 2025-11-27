"""
models.py - Pydantic Data Models

This module defines all data models used throughout the WanderWise application.
Pydantic models provide automatic validation, serialization, and type checking
for API request/response data.

Models:
    TravelPreferences: User input for itinerary generation
    Activity: Single activity within a day
    ItineraryDay: One day's worth of activities
    Itinerary: Complete travel plan with multiple days

Author: Louise Deeth
Date: November 2025
"""

from pydantic import BaseModel
from typing import List, Optional


class TravelPreferences(BaseModel):
    """
    User's travel preferences for itinerary generation.
    
    This model captures all the input parameters needed to generate
    a personalized travel itinerary using the AI service.
    
    Attributes:
        destination (str): The target travel destination (e.g., "Paris", "Tokyo")
        duration_days (int): Number of days for the trip
        budget (float): Total budget amount in the selected currency
        interests (List[str]): List of interests for activity recommendations
            Examples: ["food", "history", "nature", "art", "shopping"]
        travel_style (Optional[str]): Pace of travel, defaults to "relaxed"
            Options: "relaxed", "packed", "balanced"
        currency (Optional[str]): Currency symbol for budget display, defaults to "$"
    """
    destination: str
    duration_days: int
    budget: float
    interests: List[str]
    travel_style: Optional[str] = "relaxed"
    currency: Optional[str] = "$"


class Activity(BaseModel):
    """
    A single activity within a day's itinerary.
    
    Represents one thing to do during the trip, including timing,
    description, location, and cost estimate.
    
    Attributes:
        time (str): Suggested time for the activity (e.g., "10:00 AM")
        description (str): Detailed description of what to do
        location (str): Where the activity takes place
        estimated_cost (str): Approximate cost with currency (e.g., "€20")
    """
    time: str
    description: str
    location: str
    estimated_cost: str


class ItineraryDay(BaseModel):
    """
    One day's schedule within the itinerary.
    
    Groups multiple activities together for a single day of travel.
    
    Attributes:
        day_number (int): Which day of the trip (1, 2, 3, etc.)
        activities (List[Activity]): List of activities for this day
    """
    day_number: int
    activities: List[Activity]


class Itinerary(BaseModel):
    """
    Complete travel itinerary response from the AI.
    
    The full travel plan including a title, day-by-day breakdown,
    and total cost estimate. This is the response model for the
    /api/generate-itinerary endpoint.
    
    Attributes:
        trip_title (str): A descriptive title for the trip
        days (List[ItineraryDay]): List of daily schedules
        total_estimated_cost (str): Overall trip cost estimate with currency
    """
    trip_title: str
    days: List[ItineraryDay]
    total_estimated_cost: str
