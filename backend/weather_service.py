"""
weather_service.py - Weather and Currency Utilities

This module provides functions to fetch real-time weather and currency exchange rates.
It is used by both the FastAPI backend (for the frontend UI) and the MCP server (for AI agents).

Functions:
    get_weather_forecast(city): Fetches weather from wttr.in
    get_exchange_rate(base, target): Fetches rates from open.er-api.com

Author: Louise Deeth
Date: December 2025
"""

import httpx

def get_weather_forecast(city: str) -> str:
    """
    Fetches the current weather forecast for a specific city.
    """
    try:
        # wttr.in returns JSON with format=j1
        url = f"https://wttr.in/{city}?format=j1"
        # Increase timeout to 30 seconds to handle slow responses or SSL handshakes
        with httpx.Client(timeout=30.0) as client:
            response = client.get(url)
            response.raise_for_status()
            data = response.json()
            
            current = data['current_condition'][0]
            temp_c = current['temp_C']
            desc = current['weatherDesc'][0]['value']
            humidity = current['humidity']
            
            return f"Current weather in {city}: {desc}, {temp_c}°C, Humidity: {humidity}%"
    except Exception as e:
        # Return a cleaner error message
        return f"Weather data currently unavailable for {city}."

def get_exchange_rate(base_currency: str, target_currency: str) -> str:
    """
    Fetches the current exchange rate between two currencies.
    """
    base = base_currency.upper()
    target = target_currency.upper()
    
    try:
        url = f"https://open.er-api.com/v6/latest/{base}"
        with httpx.Client(timeout=30.0) as client:
            response = client.get(url)
            response.raise_for_status()
            data = response.json()
            
            if target in data['rates']:
                rate = data['rates'][target]
                return f"1 {base} = {rate} {target}"
            else:
                return f"Currency code {target} not found."
    except Exception as e:
        return f"Exchange rate unavailable."
