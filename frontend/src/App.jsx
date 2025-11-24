import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import Auth from './Auth'
import './App.css'

function App() {
  const [session, setSession] = useState(null)
  const [formData, setFormData] = useState({
    destination: '',
    duration_days: 3,
    budget: 1000,
    interests: '',
    travel_style: 'relaxed'
  })
  const [itinerary, setItinerary] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setItinerary(null)
  }

  if (!session) {
    return (
      <div className="container">
        <h1>Travel Itinerary Builder</h1>
        <Auth />
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setItinerary(null)

    try {
      const response = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          interests: formData.interests.split(',').map(i => i.trim()),
          duration_days: parseInt(formData.duration_days),
          budget: parseFloat(formData.budget)
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate itinerary')
      }

      const data = await response.json()
      setItinerary(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Travel Itinerary Builder</h1>
        <button onClick={handleSignOut} className="sign-out-btn">Sign Out</button>
      </div>
      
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
            <label>Duration (days):</label>
            <input
              type="number"
              name="duration_days"
              value={formData.duration_days}
              onChange={handleChange}
              min="1"
              max="14"
              required
            />
          </div>

          <div className="form-group">
            <label>Budget ($):</label>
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

export default App

