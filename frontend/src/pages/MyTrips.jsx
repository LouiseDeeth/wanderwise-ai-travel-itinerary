/**
 * MyTrips Component
 * 
 * Displays all saved travel itineraries from the Supabase database.
 * Features enhanced UI with proper spacing, colors, and interactions.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const MyTrips = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    /**
     * Fetches all saved itineraries from the backend API.
     * Updates state with the retrieved data or error message.
     */
    const fetchTrips = async () => {
      try {
        const response = await fetch('/api/itineraries');
        if (!response.ok) throw new Error('Failed to fetch trips');
        const data = await response.json();
        setTrips(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, []);

  /**
   * Deletes a specific itinerary by ID.
   * Prompts for confirmation before sending DELETE request.
   * Updates local state to remove the deleted trip from the UI.
   * 
   * @param {number} id - The ID of the itinerary to delete
   */
  const deleteTrip = async (id) => {
    if (!window.confirm('Are you sure you want to delete this trip?')) return;
    
    try {
      const response = await fetch(`/api/itineraries/${id}`, { method: 'DELETE' });
      if (response.ok) {
        setTrips(trips.filter(trip => trip.id !== id));
      } else {
        alert('Failed to delete trip');
      }
    } catch (err) {
      console.error('Error deleting trip:', err);
      alert('Error deleting trip');
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="my-trips-page">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading your adventures...</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="my-trips-page">
        <div className="my-trips-container">
          <h1 className="page-title">My Trips</h1>
          <p className="error">Error: {error}</p>
        </div>
      </div>
    );
  }

  // Empty State
  if (trips.length === 0) {
    return (
      <div className="my-trips-page">
        <div className="my-trips-container">
          <h1 className="page-title">My Trips</h1>
          <div className="empty-state">
            <div className="empty-state-icon">✈️</div>
            <p className="empty-state-text">No trips saved yet.</p>
            <Link to="/" className="empty-state-link">
              Create your first adventure →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Trips Display
  return (
    <div className="my-trips-page">
      <div className="my-trips-container">
        <h1 className="page-title">My Trips</h1>
        
        <div className="trips-grid">
          {trips.map((trip) => (
            <div key={trip.id} className="trip-card">
              {/* Card Header */}
              <div className="trip-card-header">
                <h2 className="trip-destination">{trip.destination}</h2>
                <button 
                  onClick={() => deleteTrip(trip.id)}
                  className="delete-btn"
                  aria-label="Delete trip"
                  title="Delete trip"
                >
                  ✕
                </button>
              </div>

              {/* Trip Info */}
              <div className="trip-info">
                <div className="trip-info-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {trip.duration} days
                </div>
                <div className="trip-info-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23"/>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                  {trip.currency || '€'}{trip.budget}
                </div>
              </div>

              {/* Trip Details (Expandable) */}
              {trip.day_by_day_plan && (
                <details className="trip-details">
                  <summary>View Itinerary</summary>
                  <div className="itinerary-content">
                    <h3 className="itinerary-title">
                      {trip.day_by_day_plan.trip_title}
                    </h3>
                    
                    <p className="itinerary-interests">
                      <strong>Interests:</strong> {trip.interests}
                    </p>
                    
                    <p className="itinerary-cost">
                      Est. Cost: {trip.day_by_day_plan.total_estimated_cost}
                    </p>

                    {/* Day-by-Day Activities */}
                    {trip.day_by_day_plan.days.map((day) => (
                      <div key={day.day_number} className="day-section">
                        <h4 className="day-title">Day {day.day_number}</h4>
                        <ul className="activity-list">
                          {day.activities.map((activity, idx) => (
                            <li key={idx} className="activity-item">
                              {activity.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyTrips;