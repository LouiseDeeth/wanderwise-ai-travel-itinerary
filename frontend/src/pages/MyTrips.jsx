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
  const [selectedTrip, setSelectedTrip] = useState(null);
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
      <div className="currency-wrapper">
        <div className="currency-container">
          <div className="loading-spinner" style={{ margin: '3rem auto' }}></div>
          <p className="loading-text" style={{ color: 'white' }}>Loading your adventures...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="currency-wrapper">
        <div className="currency-container">
          <h1 className="page-title">My Trips</h1>
          <p className="error">Error: {error}</p>
        </div>
      </div>
    );
  }

  // Empty State
  if (trips.length === 0) {
    return (
      <div className="currency-wrapper">
        <div className="currency-container">
          <h1 className="page-title">My Trips</h1>
          <div className="currency-card" style={{ textAlign: 'center', padding: '3rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✈️</div>
            <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>No trips saved yet.</p>
            <Link to="/" style={{ 
                background: 'white', 
                color: 'var(--primary-color)', 
                padding: '0.8rem 1.5rem', 
                borderRadius: '12px', 
                textDecoration: 'none', 
                fontWeight: 'bold',
                display: 'inline-block'
            }}>
              Create your first adventure →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Trips Display
  return (
    <div className="currency-wrapper">
      <div className="currency-container">
        <h1 className="page-title">My Trips</h1>
        
        {/* Grid Layout matching Currency Page */}
        <div className="currency-grid">
          {trips.map((trip) => (
            <div 
              key={trip.id} 
              className="enhanced-trip-card"
              onClick={() => setSelectedTrip(trip)}
            >
              {/* Delete Button (Top Right) */}
              <button
                onClick={(e) => { e.stopPropagation(); deleteTrip(trip.id); }}
                style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '-10px',
                  width: '32px', 
                  height: '32px', 
                  background: 'rgba(239, 68, 68, 0.9)', 
                  border: '1px solid rgba(255,255,255,0.3)', 
                  borderRadius: '50%',
                  color: 'white',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  padding: '0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: 0,
                  boxShadow: '0 4px 6px rgba(0,0,0,0.15)',
                  zIndex: 20,
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'rgba(220, 38, 38, 1)';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'rgba(239, 68, 68, 0.9)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
                title="Delete Trip"
              >
                ✕
              </button>

              <div style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>✈️</div>
              <h3 style={{ color: 'white', fontSize: '0.9rem', margin: '0.1rem 0', fontWeight: 'bold', width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {trip.destination}
              </h3>
              
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.7rem' }}>
                    {trip.duration} Days
                  </span>
                  <span style={{ color: '#6ee7b7', fontSize: '0.7rem', fontWeight: 'bold' }}>
                    {trip.currency || '€'}{trip.budget}
                  </span>
              </div>
            </div>
          ))}
        </div>

        {/* Trip Details Modal */}
        {selectedTrip && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(12px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            animation: 'fadeIn 0.3s ease-out'
          }} onClick={() => setSelectedTrip(null)}>
            
            <div 
              className="card" 
              style={{ 
                maxHeight: '90vh', 
                overflowY: 'auto', 
                width: '100%', 
                maxWidth: '600px', 
                margin: 0,
                background: 'linear-gradient(145deg, rgba(20, 184, 166, 0.95), rgba(13, 148, 136, 0.98))',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                borderRadius: '24px',
                padding: '0'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Sticky Header */}
              <div style={{ 
                position: 'sticky', 
                top: 0, 
                background: 'rgba(13, 148, 136, 0.98)', 
                backdropFilter: 'blur(10px)', 
                zIndex: 10,
                padding: '1.5rem 1.5rem 1rem 1.5rem',
                borderBottom: '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div>
                    <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '800', letterSpacing: '-0.5px', lineHeight: '1.2' }}>
                      {selectedTrip.destination}
                    </h2>
                    <p style={{ margin: '0.2rem 0 0 0', fontSize: '1rem', opacity: 0.9, fontStyle: 'italic', color: '#ccfbf1' }}>
                      {selectedTrip.day_by_day_plan?.trip_title || 'Your Personalized Itinerary'}
                    </p>
                  </div>
                  <button 
                    onClick={() => setSelectedTrip(null)} 
                    style={{ 
                      width: '36px', 
                      height: '36px', 
                      minWidth: '36px', // Ensure it doesn't shrink
                      padding: 0, 
                      background: 'rgba(239, 68, 68, 0.9)', // Red background
                      border: '1px solid rgba(255,255,255,0.3)', 
                      borderRadius: '50%',
                      fontSize: '1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: 0,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      flexShrink: 0, // Prevent squishing
                      color: 'white'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(220, 38, 38, 1)'}
                    onMouseOut={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.9)'}
                  >
                    ✕
                  </button>
                </div>

                {/* Quick Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ 
                    background: 'rgba(0,0,0,0.2)', 
                    padding: '0.8rem', 
                    borderRadius: '16px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '0.8rem'
                  }}>
                    <span style={{ fontSize: '1.2rem' }}>📅</span>
                    <div style={{ textAlign: 'left' }}>
                      <span style={{ display: 'block', fontSize: '0.7rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>Duration</span>
                      <strong style={{ fontSize: '1rem' }}>{selectedTrip.duration} Days</strong>
                    </div>
                  </div>
                  <div style={{ 
                    background: 'rgba(0,0,0,0.2)', 
                    padding: '0.8rem', 
                    borderRadius: '16px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '0.8rem'
                  }}>
                    <span style={{ fontSize: '1.2rem' }}>💰</span>
                    <div style={{ textAlign: 'left' }}>
                      <span style={{ display: 'block', fontSize: '0.7rem', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '1px' }}>Budget</span>
                      <strong style={{ fontSize: '1rem' }}>{selectedTrip.currency}{selectedTrip.budget}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scrollable Content */}
              <div style={{ padding: '1.5rem' }}>
                {selectedTrip.day_by_day_plan && (
                  <div className="itinerary-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: '700', margin: 0 }}>Daily Schedule</h3>
                      <div style={{ height: '1px', background: 'rgba(255,255,255,0.2)', flex: 1 }}></div>
                    </div>
                    
                    {selectedTrip.day_by_day_plan.days.map((day) => (
                      <div key={day.day_number} style={{ marginBottom: '2rem', position: 'relative' }}>
                        {/* Day Badge */}
                        <div style={{ 
                          display: 'inline-block',
                          background: '#ccfbf1', 
                          color: '#0f766e', 
                          padding: '0.4rem 1rem', 
                          borderRadius: '20px', 
                          fontWeight: '800', 
                          fontSize: '0.9rem',
                          marginBottom: '1rem',
                          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                        }}>
                          Day {day.day_number}
                        </div>

                        {/* Activities Timeline */}
                        <div style={{ 
                          borderLeft: '2px solid rgba(255,255,255,0.2)', 
                          marginLeft: '1rem', 
                          paddingLeft: '1.5rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '1rem'
                        }}>
                          {day.activities.map((activity, idx) => (
                            <div key={idx} style={{ 
                              background: 'rgba(255,255,255,0.1)', 
                              borderRadius: '16px', 
                              padding: '1rem',
                              border: '1px solid rgba(255,255,255,0.1)',
                              transition: 'transform 0.2s',
                              position: 'relative'
                            }}>
                              {/* Timeline Dot */}
                              <div style={{
                                position: 'absolute',
                                left: '-2.1rem',
                                top: '1.5rem',
                                width: '12px',
                                height: '12px',
                                background: '#5eead4',
                                borderRadius: '50%',
                                border: '2px solid rgba(13, 148, 136, 1)'
                              }}></div>

                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#5eead4', fontSize: '0.9rem', fontWeight: '600' }}>
                                <span>🕐</span> {activity.time}
                              </div>
                              
                              <p style={{ margin: '0 0 0.8rem 0', fontSize: '0.95rem', lineHeight: '1.5', color: 'white' }}>
                                {activity.description}
                              </p>

                              <div style={{ 
                                display: 'flex', 
                                flexWrap: 'wrap', 
                                gap: '0.8rem', 
                                fontSize: '0.8rem', 
                                borderTop: '1px solid rgba(255,255,255,0.1)', 
                                paddingTop: '0.8rem',
                                color: 'rgba(255,255,255,0.8)'
                              }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                  📍 {activity.location}
                                </span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                  💰 {activity.estimated_cost}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTrips;