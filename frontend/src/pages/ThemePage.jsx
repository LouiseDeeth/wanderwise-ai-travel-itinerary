/**
 * ThemePage Component
 * 
 * This page allows users to customize the visual appearance of the application
 * by selecting from a variety of pre-defined color themes.
 * 
 * Features:
 * - Displays a grid of theme options with color previews
 * - Highlights the currently active theme
 * - Persists theme selection across sessions
 * 
 * Props:
 * @param {string} currentTheme - The ID of the currently active theme
 * @param {function} onThemeChange - Callback function to update the theme
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ThemePage = ({ currentTheme, onThemeChange }) => {
  // Hook for programmatic navigation
  const navigate = useNavigate();
  
  /**
   * Available themes configuration
   * Each theme has an id, display name, primary color, and description
   */
  const themes = [
    { id: 'wanderlust', name: 'Global Horizon', color: '#0EA5E9', description: 'Professional yet inspiring. Sky Blue & Amber.' },
    { id: 'mediterranean', name: 'Aegean Breeze', color: '#0891B2', description: 'Vacation-focused, relaxed. Ocean Blue & Cyan.' },
    { id: 'forest', name: 'Wilderness Echo', color: '#D97706', description: 'Eco-tourism, adventure focus. Forest Green & Rust.' },
    { id: 'luxury', name: 'Opulent Voyage', color: '#EC4899', description: 'High-end, sophisticated. Deep Purple & Pink.' },
    { id: 'modern', name: 'Digital Nomad', color: '#00C2A8', description: 'Trustworthy, clean, tech + travel brand vibe.' },
    { id: 'sunset', name: 'Solar Flare', color: '#FF6F61', description: 'Feels adventurous and friendly.' },
    { id: 'nature', name: 'Serengeti Plains', color: '#1E5A3C', description: 'Great for eco-travel, outdoor exploration.' },
    { id: 'futuristic', name: 'Neon Tokyo', color: '#6C63FF', description: 'Meets the AI brief — feels intelligent, clean, and modern.' },
    { id: 'minimal', name: 'Nordic Clean', color: '#6B7280', description: 'Clean UI, super tidy for itinerary cards and lists.' },
    { id: 'dark', name: 'Midnight Express', color: '#0F172A', description: 'Dark mode for night owls.' },
  ];

  return (
    <div className="theme-page">
      <h2>Choose Your Theme</h2>
      <div className="theme-grid" style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', marginTop: '1rem' }}>
        {themes.map((theme) => (
          <div 
            key={theme.id} 
            className="card theme-card" 
            onClick={() => onThemeChange(theme.id)}
            style={{ 
              cursor: 'pointer', 
              border: currentTheme === theme.id ? `2px solid ${theme.color}` : '1px solid #e5e7eb',
              textAlign: 'center',
              padding: '0.5rem',
              transition: 'transform 0.2s',
              transform: currentTheme === theme.id ? 'scale(1.02)' : 'scale(1)'
            }}
          >
            <div style={{ 
              backgroundColor: theme.color, 
              height: '30px', 
              width: '30px',
              borderRadius: '50%', 
              margin: '0 auto 0.25rem auto' 
            }}></div>
            <h3 style={{ color: 'var(--text-color)', fontSize: '0.9rem', margin: '0.25rem 0' }}>{theme.name}</h3>
            {currentTheme === theme.id && <span style={{ color: theme.color, fontWeight: 'bold', display: 'block', marginTop: '0.25rem', fontSize: '0.7rem' }}>Active</span>}
          </div>
        ))}
      </div>
      <button onClick={() => navigate('/')} style={{ marginTop: '2rem', maxWidth: '200px' }}>Back to Home</button>
    </div>
  );
};

export default ThemePage;
