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
import { useNavigate } from 'react-router-dom';

const ThemePage = ({ currentTheme, onThemeChange }) => {
  const navigate = useNavigate();
  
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
        primary: '#0EA5E9',
        secondary: '#F59E0B',
        accent: '#10B981'
      }
    },
    {
      id: 'mediterranean',
      name: 'Aegean Breeze',
      description: 'Vacation-focused, relaxed. Ocean Blue & Cyan.',
      colors: {
        primary: '#2563EB',
        secondary: '#0891B2',
        accent: '#EAB308'
      }
    },
    {
      id: 'forest',
      name: 'Wilderness Echo',
      description: 'Eco-tourism, adventure focus. Forest Green & Rust.',
      colors: {
        primary: '#059669',
        secondary: '#D97706',
        accent: '#0284C7'
      }
    },
    {
      id: 'luxury',
      name: 'Opulent Voyage',
      description: 'High-end, sophisticated. Deep Purple & Pink.',
      colors: {
        primary: '#7C3AED',
        secondary: '#EC4899',
        accent: '#F59E0B'
      }
    },
    {
      id: 'modern',
      name: 'Digital Nomad',
      description: 'Tech-savvy, modern. Blue & Teal.',
      colors: {
        primary: '#1A73E8',
        secondary: '#00C2A8',
        accent: '#A7C6FF'
      }
    },
    {
      id: 'sunset',
      name: 'Solar Flare',
      description: 'Feels adventurous and friendly.',
      colors: {
        primary: '#FF6F61',
        secondary: '#7A4FFF',
        accent: '#FFCB42'
      }
    },
    {
      id: 'nature',
      name: 'Serengeti Plains',
      description: 'Great for eco-travel, outdoor exploration.',
      colors: {
        primary: '#1E5A3C',
        secondary: '#0284C7',
        accent: '#10B981'
      }
    },
    {
      id: 'futuristic',
      name: 'Neon Tokyo',
      description: 'Intelligent, clean, and modern.',
      colors: {
        primary: '#6C63FF',
        secondary: '#38B6FF',
        accent: '#3A3D98'
      }
    },
    {
      id: 'minimal',
      name: 'Nordic Clean',
      description: 'Clean UI, super tidy for itinerary cards and lists.',
      colors: {
        primary: '#3B82F6',
        secondary: '#F59E0B',
        accent: '#4D4D4D'
      }
    },
    {
      id: 'dark',
      name: 'Midnight Express',
      description: 'Dark mode for night owls.',
      colors: {
        primary: '#38BDF8',
        secondary: '#FB923C',
        accent: '#34D399'
      }
    }
  ];

  const handleThemeClick = (themeId) => {
    onThemeChange(themeId);
  };

  return (
    <div className="theme-page-container">
      {/* Header Section */}
      <div className="theme-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          <span>Back</span>
        </button>
        <h1 className="theme-page-title">Choose Your Theme</h1>
        <div className="header-spacer"></div>
      </div>

      {/* Subtitle */}
      <p className="theme-subtitle">
        Customize WanderWise to match your style. {themes.length} unique themes available.
      </p>

      {/* Theme Grid */}
      <div className="theme-grid">
        {themes.map((theme) => (
          <div
            key={theme.id}
            className={`theme-card ${currentTheme === theme.id ? 'active' : ''}`}
            onClick={() => handleThemeClick(theme.id)}
          >
            {/* Color Preview Bars */}
            <div className="color-preview">
              <div className="color-bar">
                <div 
                  className="color-swatch" 
                  style={{ background: theme.colors.primary }}
                  title="Primary color"
                ></div>
                <div 
                  className="color-swatch" 
                  style={{ background: theme.colors.secondary }}
                  title="Secondary color"
                ></div>
                <div 
                  className="color-swatch" 
                  style={{ background: theme.colors.accent }}
                  title="Accent color"
                ></div>
              </div>
            </div>

            {/* Theme Info */}
            <h3 className="theme-name">{theme.name}</h3>
            <p className="theme-description">{theme.description}</p>

            {/* Active Badge */}
            {currentTheme === theme.id && (
              <div className="active-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                Active
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThemePage;