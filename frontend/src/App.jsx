import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './supabaseClient'
import Auth from './Auth'
import Header from './components/Header'
import ThemePage from './pages/ThemePage'
import CurrencyPage from './pages/CurrencyPage'
import Dashboard from './pages/Dashboard'
import MyTrips from './pages/MyTrips'
import logo from './assets/WanderWise Logo.png'
import './App.css'

function App() {
  const [session, setSession] = useState(null)
  const [theme, setTheme] = useState('wanderlust')
  const [currency, setCurrency] = useState({ id: 'EUR', name: 'Euro', symbol: '€' })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  if (!session) {
    return (
      <div className="container">
        <img src={logo} alt="WanderWise" style={{ maxWidth: '300px', marginBottom: '2rem' }} />
        <Auth />
      </div>
    )
  }

  return (
    <Router>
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
    </Router>
  )
}

export default App

