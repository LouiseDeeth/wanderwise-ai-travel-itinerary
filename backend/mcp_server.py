"""
mcp_server.py - WanderWise MCP Server

This module implements a Model Context Protocol (MCP) server for the WanderWise application.
It exposes the application's internal knowledge base (RAG system) as a tool that can be 
used by other AI agents.

It also provides utility tools for fetching real-time weather and currency exchange rates,
demonstrating how MCP can connect an AI to external live data sources.

Tools:
    - get_travel_tips: Retrieves local knowledge from the RAG system.
    - get_weather_forecast: Fetches weather for a city.
    - get_exchange_rate: Fetches currency exchange rates.

Usage:
    python mcp_server.py

Author: Louise Deeth
Date: December 2025
"""

from mcp.server.fastmcp import FastMCP
from rag_service import retrieve_context
from weather_service import get_weather_forecast as fetch_weather
from weather_service import get_exchange_rate as fetch_rate
from typing import List, Optional

# Initialize the MCP server with a name
mcp = FastMCP("WanderWise Knowledge Server")

@mcp.tool()
def get_travel_tips(destination: str, interests: Optional[List[str]] = None) -> str:
    """
    Retrieves curated travel tips and hidden gems for a specific destination 
    from the WanderWise local knowledge base.
    
    Args:
        destination: The name of the city or country (e.g., "Paris", "Tokyo").
        interests: Optional list of user interests (e.g., ["food", "history"]).
    
    Returns:
        A formatted string containing relevant local knowledge and tips.
    """
    if interests is None:
        interests = []
    
    # Reuse the existing RAG logic from rag_service.py
    result = retrieve_context(destination, interests)
    
    if not result:
        return f"No specific tips found for {destination} in the WanderWise knowledge base."
    
    return result

@mcp.tool()
def get_weather_forecast(city: str) -> str:
    """
    Fetches the current weather forecast for a specific city.
    
    Args:
        city: The name of the city (e.g., "London", "New York").
        
    Returns:
        A string summary of the current weather condition and temperature.
    """
    return fetch_weather(city)

@mcp.tool()
def get_exchange_rate(base_currency: str, target_currency: str) -> str:
    """
    Fetches the current exchange rate between two currencies.
    
    Args:
        base_currency: The code of the base currency (e.g., "USD", "EUR").
        target_currency: The code of the target currency (e.g., "JPY", "GBP").
        
    Returns:
        A string stating the exchange rate.
    """
    return fetch_rate(base_currency, target_currency)

if __name__ == "__main__":
    # Run the server
    print("Starting WanderWise MCP Server with Weather & Currency tools...")
    mcp.run()
