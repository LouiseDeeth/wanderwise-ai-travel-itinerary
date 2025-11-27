/**
 * MyTrips Component
 * 
 * Displays all saved travel itineraries from the Supabase database.
 * Users can view trip details and delete saved trips.
 * 
 * Features:
 * - Fetches all saved itineraries on component mount
 * - Displays trips in a responsive card grid
 * - Expandable details section for each trip
 * - Delete functionality with confirmation dialog
 * - Loading and error states
 * 
 * API Endpoints Used:
 * - GET /api/itineraries - Fetch all saved trips
 * - DELETE /api/itineraries/:id - Delete a specific trip
 */
import React, { useState, useEffect } from 'react';

const MyTrips = () => {
  // Array of saved trips from the database
  const [trips, setTrips] = useState([]);
  
  // Loading state while fetching trips
  const [loading, setLoading] = useState(true);
  
  // Error message if fetch fails
  const [error, setError] = useState(null);

  /**
   * Fetch all saved trips on component mount
   * Runs once when the component is first rendered
   */
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await fetch('/api/itineraries');
        if (!response.ok) {
          throw new Error('Failed to fetch trips');
        }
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
   * Deletes a trip from the database
   * Shows confirmation dialog before deleting
   * Updates local state to remove the deleted trip
   * @param {number} id - The ID of the trip to delete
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

  if (loading) return <div className="container"><p>Loading your adventures...</p></div>;
  if (error) return <div className="container"><p className="error">Error: {error}</p></div>;

  return (
    <div className="my-trips-page" style={{ width: '100%', maxWidth: '800px', margin: '0 auto', padding: '2rem', boxSizing: 'border-box' }}>
      <h1 style={{ textAlign: 'center' }}>My Trips</h1>
      {trips.length === 0 ? (
        <p>No trips saved yet. Go create one!</p>
      ) : (
        <div className="trips-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
          {trips.map((trip) => (
            <div key={trip.id} className="card" style={{ margin: 0, maxWidth: 'none', padding: '1rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem', marginTop: '-0.25rem' }}>
                <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{trip.destination}</h2>
                <button 
                  onClick={() => deleteTrip(trip.id)}
                  style={{ 
                    background: '#dc3545', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '3px', 
                    padding: '2px 5px', 
                    cursor: 'pointer', 
                    fontSize: '0.65rem',
                    flexShrink: 0,
                    marginLeft: '0.5rem',
                    marginTop: '-0.05rem',
                    width: 'auto'
                  }}
                >
                  ✕
                </button>
              </div>
              <p style={{ margin: '0.25rem 0' }}>{trip.duration} days • {trip.currency || '€'}{trip.budget}</p>
              
              {trip.day_by_day_plan && (
                <div style={{ marginTop: '0.75rem', borderTop: '1px solid #eee', paddingTop: '0.75rem' }}>
                  <details>
                    <summary style={{ cursor: 'pointer', color: 'var(--primary-color)', fontSize: '0.9rem' }}>View Details</summary>
                    <div className="mini-itinerary" style={{ textAlign: 'left', marginTop: '0.5rem', maxHeight: '400px', overflowY: 'auto' }}>
                      <p style={{ margin: '0.25rem 0' }}><strong>Interests:</strong> {trip.interests}</p>
                      <h3 style={{ fontSize: '1rem', margin: '0.5rem 0' }}>{trip.day_by_day_plan.trip_title}</h3>
                      <p style={{ margin: '0.25rem 0' }}>Est. Cost: {trip.day_by_day_plan.total_estimated_cost}</p>
                      {trip.day_by_day_plan.days.map((day) => (
                        <div key={day.day_number} style={{ marginBottom: '0.75rem' }}>
                          <strong style={{ fontSize: '0.9rem' }}>Day {day.day_number}</strong>
                          <ul style={{ paddingLeft: '1.2rem', margin: '0.25rem 0' }}>
                            {day.activities.map((activity, idx) => (
                              <li key={idx} style={{ fontSize: '0.8em', marginBottom: '0.25rem' }}>{activity.description}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTrips;
