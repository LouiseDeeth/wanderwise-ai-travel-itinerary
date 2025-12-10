"""
rag_service.py - Retrieval-Augmented Generation Service

This module implements RAG (Retrieval-Augmented Generation) functionality
for the WanderWise application. It retrieves relevant local knowledge from
a curated JSON knowledge base and injects it into the AI prompt context.

The RAG approach enhances AI-generated itineraries by:
    1. Loading a curated knowledge base of travel tips and hidden gems
    2. Matching relevant tips based on destination and user interests
    3. Injecting matched context into the Gemini prompt
    4. Producing more personalized and locally-informed recommendations

Knowledge Base Structure (data/knowledge_base.json):
    [
        {
            "destination": "Paris",
            "category": "food",
            "content": "Visit Le Marais for the best falafel..."
        },
        ...
    ]

Author: Louise Deeth
Date: November 2025
"""

import json
import os
from typing import List


def load_knowledge_base():
    """
    Load the travel knowledge base from JSON file.
    
    Reads the curated collection of travel tips and local secrets
    from the data/knowledge_base.json file.
    
    Returns:
        list: Array of knowledge entries, each containing:
            - destination: City/location name
            - category: Type of tip (food, history, nature, etc.)
            - content: The actual tip/recommendation text
        Returns empty list if file not found.
    """
    file_path = os.path.join(os.path.dirname(__file__), 'data', 'knowledge_base.json')
    try:
        with open(file_path, 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"Warning: Knowledge base file not found at {file_path}")
        return []

def retrieve_context(destination: str, interests: List[str]) -> str:
    """
    Retrieve relevant travel tips based on destination and interests.
    
    This is the core RAG retrieval function. It searches the knowledge base
    for tips that match the user's destination and interests, then formats
    them for injection into the AI prompt.
    
    Matching Logic:
        1. Destination matching: Substring match (case-insensitive)
        2. Category matching: Exact match with user interests
        3. Content matching: Check if interest keywords appear in tip text
    
    Args:
        destination (str): The travel destination to search for
        interests (List[str]): User's interests to filter tips by
    
    Returns:
        str: Formatted string of relevant tips prefixed with
             "Local Knowledge & Hidden Gems:", or empty string if no matches.
    
    Example:
        >>> retrieve_context("Paris", ["food", "history"])
        "Local Knowledge & Hidden Gems:
        - Visit Le Marais for authentic falafel...
        - The Louvre is less crowded on Wednesday evenings..."
    """
    # Load knowledge base from JSON file
    kb = load_knowledge_base()
    relevant_tips = []
    
    # Normalize strings for comparison
    dest_lower = destination.lower()
    interests_lower = [i.lower() for i in interests]
    
    for entry in kb:
        # Check if destination matches (simple substring match)
        if dest_lower in entry['destination'].lower() or entry['destination'].lower() in dest_lower:
            
            # Check if the category matches any of the user's interests
            # OR if the user has no specific interests, include general tips
            if entry['category'].lower() in interests_lower or not interests:
                relevant_tips.append(f"- {entry['content']}")
            
            # Also include if the content itself mentions an interest
            elif any(interest in entry['content'].lower() for interest in interests_lower):
                 relevant_tips.append(f"- {entry['content']}")

    print(f"[RAG] Found {len(relevant_tips)} relevant tips.")

    # Show only a preview so logs aren't too long
    if relevant_tips:
        print("[RAG] Sample retrieved tips:")
        for tip in relevant_tips[:3]:
            print("   ", tip)

    if not relevant_tips:
        return ""
    
    return "Local Knowledge & Hidden Gems:\n" + "\n".join(relevant_tips)
