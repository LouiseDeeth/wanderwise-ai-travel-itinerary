import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../assets/WanderWise Logo1.png';

const Header = ({ onSignOut }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const menuRef = useRef(null);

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
    color: 'var(--text-color)',
    cursor: 'pointer',
    flexShrink: 0,
    textDecoration: 'none',
    boxSizing: 'border-box'
  };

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
    <div className="header" style={{ 
      position: 'sticky',
      top: 0,
      left: 0,
      right: 0,
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center', 
      padding: '0 1rem',
      height: '80px',
      width: '100%',
      minWidth: 0,
      margin: 0,
      boxSizing: 'border-box',
      backgroundColor: 'var(--card-bg)',
      borderBottom: '1px solid #e5e7eb',
      zIndex: 1000,
      overflow: 'visible'
    }}>
      <div className="header-logo-container" style={{ display: 'flex', alignItems: 'center', height: '100%', flexShrink: 1, minWidth: 0 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
          <img src={logo} alt="WanderWise" style={{ height: '90px', width: 'auto', display: 'block' }} />
        </Link>
      </div>
      
      <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', height: '100%', flexShrink: 0 }}>
        <Link to="/" title="Home" style={iconButtonStyle}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </Link>
        <Link to="/my-trips" title="My Trips" style={{ ...iconButtonStyle, opacity: 0.7 }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
        </Link>

        <button 
          className="icon-btn" 
          style={iconButtonStyle}
          aria-label="Search"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>

        <button 
          className="icon-btn" 
          onClick={() => navigate('/themes')}
          style={iconButtonStyle}
          aria-label="Themes"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="13.5" cy="6.5" r="2.5"></circle>
            <circle cx="17.5" cy="10.5" r="2.5"></circle>
            <circle cx="8.5" cy="7.5" r="2.5"></circle>
            <circle cx="6.5" cy="12.5" r="2.5"></circle>
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
          </svg>
        </button>

        <div className="menu-container" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', width: '40px' }} ref={menuRef}>
          <button 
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
                  navigate('/currency');
                }}
                style={{ 
                  background: 'none', 
                  color: 'var(--text-color)', 
                  textAlign: 'left',
                  border: 'none',
                  borderRadius: 0,
                  borderBottom: '1px solid #e5e7eb',
                  padding: '1rem',
                  margin: 0,
                  width: '100%'
                }}
              >
                Set Currency
              </button>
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
