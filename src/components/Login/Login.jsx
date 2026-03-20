import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Login.css'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()

    const handleSignIn = (e) => {
        e.preventDefault()
        navigate('/home')
    }

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword)
    }

    return (
        <div className="login-container">
            {/* Background images and layers */}
            <div className="login-bg-media">
                <img src="/login-bg.png" alt="Human and robot connection background" />
            </div>

            <div className="login-overlay"></div>

            {/* Branding Text */}
            <header className="login-header">
                <div className="login-logo">VITA.3.0</div>
                <div className="branding-section">
                    <p className="subtitle">Intelligence that feels Human</p>
                </div>
                <Link to="/terms" className="ai-team">AI TEAM RESERVED</Link>
            </header>

            <main className="login-main-content">
                <div className="login-card-container">
                    <div className="login-card">
                        <h2>Artist Portal</h2>
                        <p>Sign in to your account</p>

                        <form onSubmit={handleSignIn}>
                            <div className="form-group">
                                <label>Email</label>
                                <div className="input-group">
                                    <div className="lock-box">
                                        <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
                                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                        </svg>
                                    </div>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Password</label>
                                <div className="input-group">
                                    <div className="lock-box">
                                        <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
                                            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
                                        </svg>
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="eye-button"
                                        onClick={togglePasswordVisibility}
                                    >
                                        <svg viewBox="0 0 24 24" width="20" height="20" fill="#666">
                                            {showPassword ? (
                                                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                                            ) : (
                                                <path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.82l2.92 2.92c1.51-1.26 2.7-2.89 3.44-4.74-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" />
                                            )}
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className="sign-in-button">Sign In</button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Login
