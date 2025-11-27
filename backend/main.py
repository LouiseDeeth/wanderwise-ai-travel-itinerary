from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import TravelPreferences, Itinerary
from itinerary_service import generate_itinerary_with_ai
from db_service import save_itinerary, get_all_itineraries, delete_itinerary

app = FastAPI()

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow ALL origins to fix connection issues
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Hello from the Travel Itinerary Builder Backend!"}

@app.post("/api/generate-itinerary", response_model=Itinerary)
def generate_itinerary(preferences: TravelPreferences):
    """
    Generates a travel itinerary based on user preferences.
    """
    itinerary = generate_itinerary_with_ai(preferences)
    
    # Save to Supabase
    # Combine preferences and generated itinerary
    data_to_save = {
        "destination": preferences.destination,
        "duration": preferences.duration_days,
        "budget": preferences.budget,
        "interests": preferences.interests,
        "currency": preferences.currency,
        "day_by_day_plan": itinerary.dict()
    }
    save_itinerary(data_to_save)
    
    return itinerary

@app.get("/api/itineraries")
def get_itineraries():
    """
    Retrieves all saved itineraries.
    """
    return get_all_itineraries()

@app.delete("/api/itineraries/{itinerary_id}")
def delete_itinerary_endpoint(itinerary_id: int):
    """
    Deletes a saved itinerary.
    """
    result = delete_itinerary(itinerary_id)
    # Check if result indicates success (Supabase response usually has 'data' or 'count')
    # For now, assuming if no exception, it's fine.
    return {"message": "Itinerary deleted successfully"}
