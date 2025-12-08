/**
 * ThemePage Component
 * 
 * Allows users to customize the visual appearance of the application
 * by selecting from a variety of pre-defined color themes.
 * 
 * Features:
 * - Displays theme options with full color palette previews
 * - Shows PRIMARY, SECONDARY, and ACCENT colors for each theme
 * - Highlights the currently active theme
 * - Persists theme selection to localStorage
 */
import React from 'react';

const ThemePage = ({ currentTheme, onThemeChange }) => {
  
  /**
   * Theme definitions matching CSS variables in index.css
   * Each theme includes primary, secondary, and accent colors
   */
  const themes = [
    {
      id: 'wanderlust',
      name: 'Global Horizon',
      description: 'Professional yet inspiring. Sky Blue & Amber.',
      colors: {
        primary: '#F8FAFC', // Background
        secondary: '#0EA5E9', // Primary
        accent: '#F59E0B' // Secondary
      }
    },
    {
      id: 'mediterranean',
      name: 'Aegean Breeze',
      description: 'Vacation-focused, relaxed. Ocean Blue & Cyan.',
      colors: {
        primary: '#FEFCE8', // Background
        secondary: '#2563EB', // Primary
        accent: '#0891B2' // Secondary
      }
    },
    {
      id: 'forest',
      name: 'Wilderness Echo',
      description: 'Eco-tourism, adventure focus. Forest Green & Rust.',
      colors: {
        primary: '#F5F5F4', // Background
        secondary: '#059669', // Primary
        accent: '#D97706' // Secondary
      }
    },
    {
      id: 'luxury',
      name: 'Opulent Voyage',
      description: 'High-end, sophisticated. Deep Purple & Pink.',
      colors: {
        primary: '#FAFAF9', // Background
        secondary: '#7C3AED', // Primary
        accent: '#EC4899' // Secondary
      }
    },
    {
      id: 'modern',
      name: 'Digital Nomad',
      description: 'Tech-savvy, modern. Blue & Teal.',
      colors: {
        primary: '#F8FAFC', // Background
        secondary: '#1A73E8', // Primary
        accent: '#00C2A8' // Secondary
      }
    },

    {
      id: 'nature',
      name: 'Serengeti Plains',
      description: 'Great for eco-travel, outdoor exploration.',
      colors: {
        primary: '#FAF8F3', // Background
        secondary: '#1E5A3C', // Primary
        accent: '#0284C7' // Secondary
      }
    },
    {
      id: 'futuristic',
      name: 'Neon Tokyo',
      description: 'Intelligent, clean, and modern.',
      colors: {
        primary: '#F4F4F4', // Background
        secondary: '#6C63FF', // Primary
        accent: '#38B6FF' // Secondary
      }
    },
    {
      id: 'minimal',
      name: 'Nordic Clean',
      description: 'Clean UI, super tidy for itinerary cards and lists.',
      colors: {
        primary: '#EDEDED', // Background
        secondary: '#3B82F6', // Primary
        accent: '#F59E0B' // Secondary
      }
    },
    {
      id: 'dark',
      name: 'Midnight Express',
      description: 'Dark mode for night owls.',
      colors: {
        primary: '#0F172A', // Dark Background
        secondary: '#38BDF8', // Bright Sky Blue
        accent: '#FB923C' // Bright Orange
      }
    }
  ];

  return (
    <div className="currency-wrapper">
      <div className="currency-container">
        <h1 className="page-title">Theme Settings</h1>
        
        <div className="currency-card">
          <h2>Select Theme</h2>
          <p>Customize the look and feel of your journey.</p>
          
          <div className="currency-grid">
            {themes.map((theme) => (
              <div 
                key={theme.id}
                onClick={() => onThemeChange(theme.id)}
                className={`currency-tile ${currentTheme === theme.id ? 'active' : ''}`}
              >
                <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '0.5rem' }}>
                  <div style={{ width: '15px', height: '15px', borderRadius: '50%', background: theme.colors.primary }}></div>
                  <div style={{ width: '15px', height: '15px', borderRadius: '50%', background: theme.colors.secondary }}></div>
                  <div style={{ width: '15px', height: '15px', borderRadius: '50%', background: theme.colors.accent }}></div>
                </div>
                <h3 style={{ color: 'white', fontSize: '0.9rem', margin: '0.2rem 0', fontWeight: 'bold' }}>{theme.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.65rem', margin: '0', lineHeight: '1.2' }}>
                  {theme.description}
                </p>
                {currentTheme === theme.id && (
                  <span style={{ color: '#6ee7b7', fontWeight: 'bold', display: 'block', marginTop: '0.3rem', fontSize: '0.7rem' }}>Active</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemePage;