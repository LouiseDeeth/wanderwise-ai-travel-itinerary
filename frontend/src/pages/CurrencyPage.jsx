/**
 * CurrencyPage Component
 * 
 * Allows users to select their preferred currency for budget display.
 * The selected currency symbol is used throughout the app and saved
 * with generated itineraries.
 * 
 * Features:
 * - Displays available currencies in a grid layout
 * - Shows currency symbol, name, and code
 * - Highlights the currently selected currency
 * - Persists selection across sessions
 * 
 * Props:
 * @param {object} currentCurrency - Currently selected currency { id, name, symbol }
 * @param {function} onCurrencyChange - Callback to update the selected currency
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';

const CurrencyPage = ({ currentCurrency, onCurrencyChange }) => {
  // Hook for programmatic navigation
  const navigate = useNavigate();
  
  /**
   * Available currencies configuration
   * Each currency has an id (ISO code), display name, and symbol
   */
  const currencies = [
    { id: 'USD', name: 'US Dollar', symbol: '$' },
    { id: 'EUR', name: 'Euro', symbol: '€' },
    { id: 'GBP', name: 'British Pound', symbol: '£' },
    { id: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { id: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { id: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  ];

  return (
    <div className="currency-page">
      <h2>Choose Your Currency</h2>
      <div className="currency-grid" style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', marginTop: '1rem' }}>
        {currencies.map((currency) => (
          <div 
            key={currency.id} 
            className="card currency-card" 
            onClick={() => onCurrencyChange(currency)}
            style={{ 
              cursor: 'pointer', 
              border: currentCurrency.id === currency.id ? '2px solid var(--primary-color)' : '1px solid #e5e7eb',
              textAlign: 'center',
              padding: '0.5rem',
              transition: 'transform 0.2s',
              transform: currentCurrency.id === currency.id ? 'scale(1.02)' : 'scale(1)'
            }}
          >
            <div style={{ 
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: 'var(--primary-color)',
              marginBottom: '0.25rem'
            }}>
              {currency.symbol}
            </div>
            <h3 style={{ color: 'var(--text-color)', fontSize: '0.9rem', margin: '0.25rem 0' }}>{currency.name}</h3>
            <p style={{ color: 'var(--text-color)', opacity: 0.8, fontSize: '0.75rem', margin: '0' }}>{currency.id}</p>
            {currentCurrency.id === currency.id && <span style={{ color: 'var(--primary-color)', fontWeight: 'bold', display: 'block', marginTop: '0.25rem', fontSize: '0.7rem' }}>Active</span>}
          </div>
        ))}
      </div>
      <button onClick={() => navigate('/')} style={{ marginTop: '2rem', maxWidth: '200px' }}>Back to Home</button>
    </div>
  );
};

export default CurrencyPage;
