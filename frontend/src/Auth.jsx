import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import logo from './assets/WanderWise Logo2.png'

export default function Auth() {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [message, setMessage] = useState('')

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

  const handleAuth = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        })
        if (error) throw error
        setMessage('Check your email for the login link!')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
      }
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      })
      if (error) throw error
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <div className="signin-glass">
      <div className="mesh-pattern"></div>
      
      <div className="floating-elements">
        <div className="float-shape"></div>
        <div className="float-shape"></div>
        <div className="float-shape"></div>
      </div>
      
      <div className="glass-card">
        <div className="card-header">
          <div className="logo">
             <img src={logo} alt="WanderWise" style={{ width: '80px', height: 'auto' }} />
          </div>
          <h1>WanderWise</h1>
          <p className="tagline">Wander wisely</p>
        </div>
        
        <div className="card-body">
          <h2>{isSignUp ? 'Create Account' : 'Welcome back'}</h2>
          <p className="subtitle">
            {isSignUp ? 'Join us to start your journey' : 'Sign in to continue your journey'}
          </p>
          
          {message && (
            <div className="error-banner">
              {message}
            </div>
          )}
          
          <form onSubmit={handleAuth}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
              {!isSignUp && (
                <a href="#" className="forgot-password" onClick={(e) => e.preventDefault()}>
                  Forgot password?
                </a>
              )}
            </div>

            <button 
              type="submit" 
              className="btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  {isSignUp ? 'Signing up...' : 'Signing in...'}
                </>
              ) : (
                isSignUp ? 'Sign Up' : 'Sign In'
              )}
            </button>

            <div className="divider">
              <span>OR</span>
            </div>

            <button 
              type="button" 
              className="btn-google"
              onClick={handleGoogleLogin}
              disabled={loading}
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
          </form>

          <div className="signup-link">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"} 
            <a onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? ' Sign In' : ' Sign up free'}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
