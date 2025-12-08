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
import React, { useState } from 'react';

const CurrencyPage = ({ currentCurrency, onCurrencyChange }) => {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const fetchRate = async () => {
    setLoading(true);
    setRate(null);
    try {
      const response = await fetch(`/api/exchange-rate?base=${fromCurrency}&target=${toCurrency}`);
      const data = await response.json();
      setRate(data.rate);
    } catch (error) {
      console.error('Error fetching rate:', error);
      setRate('Error');
    } finally {
      setLoading(false);
    }
  };
  
  const currencies = [
    { id: 'USD', name: 'US Dollar', symbol: '$' },
    { id: 'EUR', name: 'Euro', symbol: '€' },
    { id: 'GBP', name: 'British Pound', symbol: '£' },
    { id: 'JPY', name: 'Japanese Yen', symbol: '¥' },
    { id: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { id: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  ];

  return (
    <div className="currency-wrapper">
      <div className="currency-container">

        <h1 className="page-title">Currency Settings</h1>

        {/* Preferred Currency Block */}
        <div className="currency-card">
          <h2>Preferred Currency</h2>
          <p>Select the currency to use for your itinerary budgets.</p>

          <div className="currency-grid">
            {currencies.map((currency) => (
              <div 
                key={currency.id} 
                onClick={() => onCurrencyChange(currency)}
                className={`currency-tile ${currentCurrency.id === currency.id ? 'active' : ''}`}
              >
                <div style={{ 
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  color: currentCurrency.id === currency.id ? 'white' : 'rgba(255,255,255,0.8)',
                  marginBottom: '0.1rem'
                }}>
                  {currency.symbol}
                </div>
                <h3 style={{ color: 'white', fontSize: '0.8rem', margin: '0.1rem 0', fontWeight: 'bold' }}>{currency.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.7rem', margin: '0' }}>{currency.id}</p>
                {currentCurrency.id === currency.id && (
                  <span style={{ color: '#6ee7b7', fontWeight: 'bold', display: 'block', marginTop: '0.1rem', fontSize: '0.7rem' }}>Active</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Live Exchange Rate Checker */}
        <div className="currency-card">
          <h2>Live Exchange Rate Checker</h2>
          <p>Check real-time rates between currencies.</p>

          <div className="exchange-row">
            <select 
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              style={{
                padding: '0.5rem 0.5rem',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(0,0,0,0.3)',
                color: 'white',
                fontSize: '0.9rem',
                width: '85%'
              }}
            >
              {currencies.map(c => <option key={c.id} value={c.id}>{c.id} ({c.name})</option>)}
            </select>
            
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              width: '32px',
              height: '32px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 20V4"></path>
                <polyline points="3 8 7 4 11 8"></polyline>
                <path d="M17 4v16"></path>
                <polyline points="13 16 17 20 21 16"></polyline>
              </svg>
            </div>
            
            <select 
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              style={{
                padding: '0.5rem 0.5rem',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(0,0,0,0.3)',
                color: 'white',
                fontSize: '0.9rem',
                width: '85%'
              }}
            >
              {currencies.map(c => <option key={c.id} value={c.id}>{c.id} ({c.name})</option>)}
            </select>
          </div>

          <button 
            className="exchange-btn"
            onClick={fetchRate}
            disabled={loading}
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Fetching...' : 'Get Current Rate'}
          </button>

          {rate && (
            <div style={{ marginTop: '1rem', padding: '0.8rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}>
              <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.8 }}>Exchange Rate</p>
              <p style={{ margin: '0.2rem 0 0 0', fontSize: '1.2rem', fontWeight: 'bold' }}>
                {rate}
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default CurrencyPage;
