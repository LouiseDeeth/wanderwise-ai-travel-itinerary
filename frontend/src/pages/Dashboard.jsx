/**
 * Dashboard Component
 * 
 * The main page of the application where users can generate AI-powered
 * travel itineraries. Users input their travel preferences and the
 * component sends a request to the backend API to generate a personalized plan.
 * 
 * Features:
 * - Form for entering travel preferences (destination, duration, budget, interests)
 * - Sends POST request to /api/generate-itinerary endpoint
 * - Displays generated itinerary with day-by-day activities
 * - Shows loading state during API call
 * - Handles and displays errors
 * 
 * Props:
 * @param {object} currency - The currently selected currency { id, name, symbol }
 */
import React, { useState } from 'react'

const getWeatherEmoji = (weatherText) => {
  if (!weatherText) return "🌍";
  const text = weatherText.toLowerCase();

  if (text.includes("sun") || text.includes("clear")) return "☀️";
  if (text.includes("cloud")) return "☁️";
  if (text.includes("partly")) return "🌤️";
  if (text.includes("rain") || text.includes("shower")) return "🌧️";
  if (text.includes("storm") || text.includes("thunder")) return "⛈️";
  if (text.includes("snow")) return "❄️";
  if (text.includes("fog") || text.includes("mist")) return "🌫️";

  return "🌍"; // fallback icon
};

const Dashboard = ({ currency }) => {
  /**
   * Form state - stores user's travel preferences
   * These values are sent to the backend API
   */
  const [formData, setFormData] = useState({
    destination: '',      // Target travel destination
    duration_days: 3,     // Number of days for the trip
    budget: 1000,         // Total budget in selected currency
    interests: '',        // Comma-separated list of interests
    travel_style: 'relaxed'  // Pace of travel: relaxed, packed, or balanced
  })
  
  // Stores the generated itinerary returned from the API
  const [itinerary, setItinerary] = useState(null)
  
  // Loading state for API request
  const [loading, setLoading] = useState(false)
  
  // Error message if API request fails
  const [error, setError] = useState(null)
  
  // Weather state
  const [weather, setWeather] = useState(null)

  /**
   * Handles form input changes
   * Updates the corresponding field in formData state
   */
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  /**
   * Handles form submission
   * Sends travel preferences to the backend API and receives generated itinerary
   * The itinerary is automatically saved to Supabase by the backend
   */
  const handleSubmit = async (e) => {
  e.preventDefault()
  setLoading(true)
  setError(null)
  setItinerary(null)
  setWeather(null)

  try {
    // Prepare request body
    const requestBody = {
      ...formData,
      interests: formData.interests.split(',').map(i => i.trim()).filter(i => i),
      duration_days: parseInt(formData.duration_days),
      budget: parseFloat(formData.budget),
      currency: currency.symbol
    };

    // Make BOTH requests in parallel and wait for both
    const [itineraryResponse, weatherResponse] = await Promise.all([
      fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      }),
      fetch(`/api/weather/${formData.destination}`)
    ]);

    // Handle itinerary
    if (!itineraryResponse.ok) {
      throw new Error('Failed to generate itinerary');
    }
    const itineraryData = await itineraryResponse.json();

    // Handle weather
    if (weatherResponse.ok) {
      const weatherData = await weatherResponse.json();
      setWeather(weatherData.weather);
    }

    setItinerary(itineraryData);

  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="dashboard">
      <h1 className="page-title" style={{ marginBottom: '0.5rem' }}>Plan Your Adventure</h1>
      <p style={{ textAlign: 'center', color: 'white', marginBottom: '1rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 1rem auto' }}>
        Enter your travel preferences below and let AI create your perfect itinerary.
      </p>
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Destination:</label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              required
              placeholder="e.g., Paris, Tokyo"
            />
          </div>

          <div className="form-group">
            <label htmlFor="duration_days">Duration (days):</label>
            <input
              id="duration_days"
              type="number"
              name="duration_days"
              value={formData.duration_days}
              onChange={handleChange}
              min="1"
              max="14"
              required
              aria-label="Duration in days"
            />
          </div>

          <div className="form-group">
            <label>Budget ({currency.symbol}):</label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              min="0"
              step="100"
              required
            />
          </div>

          <div className="form-group">
            <label>Interests (comma separated):</label>
            <input
              type="text"
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              placeholder="e.g., food, history, nature"
            />
          </div>

          <div className="form-group">
            <label>Travel Style:</label>
            <select name="travel_style" value={formData.travel_style} onChange={handleChange}>
              <option value="relaxed">Relaxed</option>
              <option value="packed">Packed</option>
              <option value="balanced">Balanced</option>
            </select>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Generating...' : 'Generate Itinerary'}
          </button>
        </form>
      </div>

      {error && <div className="error">{error}</div>}

      {itinerary && (
        <div className="result">
          <h2>{itinerary.trip_title}</h2>
          {weather && (
            <div className="weather-card">
              <div className="weather-header">
                <span className="weather-icon">{getWeatherEmoji(weather)}</span>
                <span className="weather-title">Live Weather Update</span>
              </div>
              <p className="weather-body">{weather}</p>
            </div>
          )}
          <p><strong>Total Estimated Cost:</strong> {itinerary.total_estimated_cost}</p>
          
          <div className="days">
            {itinerary.days.map((day) => (
              <div key={day.day_number} className="day-card">
                <h3>Day {day.day_number}</h3>
                <ul>
                  {day.activities.map((activity, idx) => (
                    <li key={idx}>
                      <strong>{activity.time}</strong>: {activity.description} 
                      <br />
                      <small>📍 {activity.location} | 💰 {activity.estimated_cost}</small>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
