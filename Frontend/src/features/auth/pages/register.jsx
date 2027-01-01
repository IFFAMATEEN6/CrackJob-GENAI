import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import LoadingOverlay from '../../interview/components/LoadingOverlay.jsx'
import HomeButton from '../../../components/HomeButton.jsx'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")

    const {loading,handleRegister} = useAuth()
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        const success = await handleRegister({ name: username.trim(), email: email.trim(), password })

        if (success) {
            navigate("/home")
        }
    }

    return (
        <main className="auth-page">
        <HomeButton />
        {loading && <LoadingOverlay />}
        <section className="auth-card" aria-labelledby="register-title">
            <div className="auth-card__header">
            <p className="auth-card__eyebrow">Join us</p>
            <h1 id="register-title">Create your account</h1>
            <p>Start your journey with a few simple details.</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-form__field input-group">
                <label htmlFor="username">Username</label>
                <input
                id="username"
                name="username"
                type="text"
                placeholder="Jane Doe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                />
            </div>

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
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button type="submit" className="button">
                Create Account
            </button>
            </form>

            <p className="auth-card__footer">
            Already have an account? <Link to="/login">Login</Link>
            </p>
        </section>
        </main>
    )
}

export default Register