from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import TravelPreferences, Itinerary
from itinerary_service import generate_itinerary_with_ai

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
    return itinerary
