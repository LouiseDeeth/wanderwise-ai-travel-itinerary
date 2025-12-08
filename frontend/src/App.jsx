/**
 * App Component
 * 
 * The root component of the application.
 * Handles global state management, routing, and authentication.
 * 
 * Features:
 * - Supabase authentication session management
 * - Global theme switching
 * - Global currency state
 * - Protected routes (redirects to SignIn if not authenticated)
 * - Animated background effects
 */
import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './supabaseClient'
import SignIn from './pages/SignIn'
import Header from './components/Header'
import ThemePage from './pages/ThemePage'
import CurrencyPage from './pages/CurrencyPage'
import Dashboard from './pages/Dashboard'
import MyTrips from './pages/MyTrips'
import './App.css'

function App() {
  // Global State
  const [session, setSession] = useState(null)
  const [theme, setTheme] = useState('wanderlust')
  const [currency, setCurrency] = useState({ id: 'EUR', name: 'Euro', symbol: '€' })

  // Effect to apply the selected theme to the document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Effect to handle Supabase authentication session
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    // Listen for auth changes (sign in, sign out)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  // Effect for interactive background animation
  useEffect(() => {
    const handleMouseMove = (e) => {
      const shapes = document.querySelectorAll('.float-shape');
      shapes.forEach((shape, i) => {
        const speed = (i + 1) * 0.05;
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;
        shape.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  /**
   * Handles user sign out
   * Signs out from Supabase and clears local session state
   */
  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  if (!session) {
    return (
      <Router>
        <Routes>
          <Route path="*" element={<SignIn />} />
        </Routes>
      </Router>
    )
  }

  return (
    <div className="app-glass">
      <div className="mesh-pattern"></div>
      
      <div className="floating-elements">
        <div className="float-shape"></div>
        <div className="float-shape"></div>
        <div className="float-shape"></div>
      </div>

      <Router>
        <div className="content-wrapper">
          <Header onSignOut={handleSignOut} />
          <div className="container">
            <Routes>
              <Route path="/" element={<Dashboard currency={currency} />} />
              <Route path="/my-trips" element={<MyTrips />} />
              <Route path="/themes" element={<ThemePage currentTheme={theme} onThemeChange={setTheme} />} />
              <Route path="/currency" element={<CurrencyPage currentCurrency={currency} onCurrencyChange={setCurrency} />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      </Router>
    </div>
  )
}

export default App

