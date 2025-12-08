/**
 * Header Component
 * 
 * The main navigation bar for the application.
 * 
 * Features:
 * - Responsive navigation menu
 * - Links to Dashboard, My Trips, Currency, and Theme settings
 * - Sign out functionality
 * - Active route highlighting
 * - Click-outside detection for mobile menu
 * 
 * Props:
 * @param {function} onSignOut - Callback function to handle user sign out
 */
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/WanderWise Logo1.png';

const Header = ({ onSignOut }) => {
  // State for mobile menu toggle
  const [isOpen, setIsOpen] = useState(false);
  
  // Hooks for routing and DOM references
  const location = useLocation();
  const menuRef = useRef(null);

  // Inline styles for icon buttons to ensure consistency
  const iconButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '45px',
    height: '45px',
    padding: 0,
    margin: 0,
    border: 'none',
    background: 'transparent',
    borderRadius: '50%',
    color: 'white',
    cursor: 'pointer',
    flexShrink: 0,
    textDecoration: 'none',
    boxSizing: 'border-box',
    outline: 'none',
    transition: 'transform 0.2s ease'
  };

  /**
   * Returns style object for active navigation items
   * Scales up and adds glow effect to the active icon
   */
  const getActiveStyle = (path) => {
    return location.pathname === path ? { 
      transform: 'scale(1.3)', 
      fontWeight: 'bold',
      filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.8))'
    } : {};
  };

  /**
   * Effect to handle clicking outside the mobile menu to close it
   */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="header">
      <div className="header-logo-container" style={{ display: 'flex', alignItems: 'center', height: '100%', flexShrink: 1, minWidth: 0 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
          <img src={logo} alt="WanderWise" style={{ height: '90px', width: 'auto', display: 'block' }} />
        </Link>
      </div>
      
      <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', height: '100%', flexShrink: 0 }}>
        <Link to="/" title="Home" style={{ ...iconButtonStyle, ...getActiveStyle('/') }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </Link>
        <Link to="/my-trips" title="My Trips" style={{ ...iconButtonStyle, ...getActiveStyle('/my-trips') }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
        </Link>

        <Link 
          to="/currency"
          style={{ ...iconButtonStyle, ...getActiveStyle('/currency') }}
          aria-label="Currency"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23"></line>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
          </svg>
        </Link>

        <Link 
          to="/themes"
          style={{ ...iconButtonStyle, ...getActiveStyle('/themes') }}
          aria-label="Themes"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="13.5" cy="6.5" r="2.5"></circle>
            <circle cx="17.5" cy="10.5" r="2.5"></circle>
            <circle cx="8.5" cy="7.5" r="2.5"></circle>
            <circle cx="6.5" cy="12.5" r="2.5"></circle>
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
          </svg>
        </Link>

        <div className="menu-container" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', width: '45px' }} ref={menuRef}>
          <button 
            className="icon-btn"
            onClick={() => setIsOpen(!isOpen)}
            style={iconButtonStyle}
            aria-label="User Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>
          
          {isOpen && (
            <div className="dropdown-menu" style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              backgroundColor: 'var(--card-bg)',
              border: '1px solid #e5e7eb',
              borderRadius: '4px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              zIndex: 100,
              minWidth: '180px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}>
              <button 
                onClick={() => {
                  setIsOpen(false);
                  onSignOut();
                }}
                style={{ 
                  background: 'none', 
                  color: '#ef4444', 
                  textAlign: 'left',
                  border: 'none',
                  borderRadius: 0,
                  padding: '1rem',
                  margin: 0,
                  width: '100%'
                }}
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>

  );
};

export default Header;
