import json
import os
from typing import List

def load_knowledge_base():
    """Loads the knowledge base from the JSON file."""
    file_path = os.path.join(os.path.dirname(__file__), 'data', 'knowledge_base.json')
    try:
        with open(file_path, 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"Warning: Knowledge base file not found at {file_path}")
        return []

def retrieve_context(destination: str, interests: List[str]) -> str:
    """
    Retrieves relevant tips from the knowledge base based on destination and interests.
    """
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

    if not relevant_tips:
        return ""
    
    return "Local Knowledge & Hidden Gems:\n" + "\n".join(relevant_tips)
