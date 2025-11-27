import os
from supabase import create_client, Client
from dotenv import load_dotenv
import json
from pathlib import Path

# Load .env from the parent directory
env_path = Path(__file__).resolve().parent.parent / '.env'
load_dotenv(dotenv_path=env_path)

url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_KEY")

if not url or not key:
    print("Warning: SUPABASE_URL or SUPABASE_KEY not found in environment variables.")
    supabase = None
else:
    supabase: Client = create_client(url, key)

def save_itinerary(itinerary_data: dict):
    """
    Saves the generated itinerary to the Supabase database.
    """
    if not supabase:
        print("Supabase client not initialized. Skipping save.")
        return None

    try:
        # Ensure the data is JSON serializable
        # itinerary_data is likely a Pydantic model converted to dict
        
        response = supabase.table("itineraries").insert(itinerary_data).execute()
        return response
    except Exception as e:
        print(f"Error saving to Supabase: {e}")
        return None

def get_all_itineraries():
    """
    Retrieves all itineraries from the database.
    """
    if not supabase:
        return []

    try:
        response = supabase.table("itineraries").select("*").execute()
        return response.data
    except Exception as e:
        print(f"Error fetching from Supabase: {e}")
        return []

def delete_itinerary(itinerary_id: int):
    """
    Deletes an itinerary from the database by ID.
    """
    if not supabase:
        return None

    try:
        response = supabase.table("itineraries").delete().eq("id", itinerary_id).execute()
        return response
    except Exception as e:
        print(f"Error deleting from Supabase: {e}")
        return None
