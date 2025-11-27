from pydantic import BaseModel
from typing import List, Optional

class TravelPreferences(BaseModel):
    destination: str
    duration_days: int
    budget: float  # Changed to float to match DB numeric type
    interests: List[str]  # e.g., ["history", "food", "nature"]
    travel_style: Optional[str] = "relaxed" # e.g., "relaxed", "packed"
    currency: Optional[str] = "$"

class Activity(BaseModel):
    time: str
    description: str
    location: str
    estimated_cost: str

class ItineraryDay(BaseModel):
    day_number: int
    activities: List[Activity]

class Itinerary(BaseModel):
    trip_title: str
    days: List[ItineraryDay]
    total_estimated_cost: str
