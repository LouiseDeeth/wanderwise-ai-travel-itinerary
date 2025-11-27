"""
db_service.py - Supabase Database Service

This module handles all database operations for the WanderWise application
using Supabase as the Backend-as-a-Service (BaaS) provider. It provides
functions to create, read, and delete itinerary records.

Functions:
    save_itinerary: Store a new itinerary in the database
    get_all_itineraries: Retrieve all saved itineraries
    delete_itinerary: Remove an itinerary by ID

Database Table: itineraries
    - id (int): Primary key, auto-generated
    - destination (text): Travel destination
    - duration (int): Number of days
    - budget (numeric): Budget amount
    - interests (text): User interests
    - currency (text): Currency symbol
    - day_by_day_plan (jsonb): Complete itinerary JSON
    - created_at (timestamp): Auto-generated timestamp

Author: Louise Deeth
Date: November 2025
"""

import os
from supabase import create_client, Client
from dotenv import load_dotenv
import json
from pathlib import Path

# Load environment variables from .env file in parent directory
env_path = Path(__file__).resolve().parent.parent / '.env'
load_dotenv(dotenv_path=env_path)

# Supabase configuration from environment variables
url: str = os.environ.get("SUPABASE_URL")  # Supabase project URL
key: str = os.environ.get("SUPABASE_KEY")  # Supabase anon/public key

# Initialize Supabase client (or None if credentials missing)
if not url or not key:
    print("Warning: SUPABASE_URL or SUPABASE_KEY not found in environment variables.")
    supabase = None
else:
    supabase: Client = create_client(url, key)

def save_itinerary(itinerary_data: dict):
    """
    Save a generated itinerary to the Supabase database.
    
    Inserts a new record into the 'itineraries' table containing
    the user's preferences and the AI-generated travel plan.
    
    Args:
        itinerary_data (dict): Dictionary containing:
            - destination: Travel destination
            - duration: Number of days
            - budget: Budget amount
            - interests: User interests
            - currency: Currency symbol
            - day_by_day_plan: Complete itinerary as dict
    
    Returns:
        APIResponse | None: Supabase response object on success, None on failure.
    """
    if not supabase:
        print("Supabase client not initialized. Skipping save.")
        return None

    try:
        response = supabase.table("itineraries").insert(itinerary_data).execute()
        return response
    except Exception as e:
        print(f"Error saving to Supabase: {e}")
        return None


def get_all_itineraries():
    """
    Retrieve all saved itineraries from the database.
    
    Fetches all records from the 'itineraries' table to display
    on the My Trips page.
    
    Returns:
        list: Array of itinerary dictionaries, empty list on failure.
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
    Delete a specific itinerary from the database.
    
    Removes the record with the matching ID from the 'itineraries' table.
    
    Args:
        itinerary_id (int): The unique ID of the itinerary to delete.
    
    Returns:
        APIResponse | None: Supabase response object on success, None on failure.
    """
    if not supabase:
        return None

    try:
        response = supabase.table("itineraries").delete().eq("id", itinerary_id).execute()
        return response
    except Exception as e:
        print(f"Error deleting from Supabase: {e}")
        return None
