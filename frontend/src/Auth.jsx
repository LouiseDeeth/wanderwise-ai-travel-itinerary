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
              <label>Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {!isSignUp && (
                <div className="forgot-password">
                  <a href="#" onClick={(e) => e.preventDefault()}>Forgot password?</a>
                </div>
              )}
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? <div className="spinner"></div> : (isSignUp ? 'Sign Up' : 'Sign In')}
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <button 
            onClick={handleGoogleLogin} 
            className="btn-google"
            disabled={loading}
          >
            <img 
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
              alt="Google" 
              width="20" 
              height="20"
            />
            Continue with Google
          </button>

          <div className="signup-link">
            {isSignUp ? (
              <p>Already have an account? <a onClick={() => setIsSignUp(false)}>Sign in</a></p>
            ) : (
              <p>Don't have an account? <a onClick={() => setIsSignUp(true)}>Sign up free</a></p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
