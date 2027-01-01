import React, {useState} from 'react'
import {useNavigate, Link} from 'react-router';
import '../auth.form.scss'
import { useAuth } from '../hooks/useAuth'
import LoadingOverlay from '../../interview/components/LoadingOverlay.jsx'
import HomeButton from '../../../components/HomeButton.jsx'



const Login = () => {

  const {loading, handleLogin} = useAuth()
  const navigate = useNavigate()
    
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    const success = await handleLogin({ email: email.trim(), password })

    if (success) {
      navigate("/home")
    }
  }
  
  return (
    <main className="auth-page">
      <HomeButton />
      {loading && <LoadingOverlay />}
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-card__header">
          <p className="auth-card__eyebrow">Welcome back</p>
          <h1 id="login-title">Login to your account</h1>
          <p>Access your dashboard with your credentials.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-form__field input-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-form__field input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="button">
            Sign In
          </button>
        </form>

        <p className="auth-card__footer">
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </section>
    </main>
  )
}

export default Login