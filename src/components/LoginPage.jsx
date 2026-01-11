import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock } from 'lucide-react';
import './LandingPage.css';
import './LoginPage.css';

export default function LoginPage({ onBack }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Demo Login: Access Granted!');
        onBack();
    };

    return (
        <div className="login-container">
            <div className="login-card glass-effect">
                <div className="login-header">
                    <h2>Welcome Back</h2>
                    <p>Login to access your saved photos</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label>Email</label>
                        <div className="input-wrapper">
                            <Mail size={18} className="input-icon" />
                            <input
                                type="email"
                                placeholder="hello@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="input-wrapper">
                            <Lock size={18} className="input-icon" />
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button type="submit" className="primary-btn full-width">
                        Login
                    </button>

                    <div className="divider">
                        <span>or continue with</span>
                    </div>

                    <button type="button" className="secondary-btn full-width google-btn" onClick={() => alert('Social Login Mock')}>
                        G Google
                    </button>
                </form>

                <div className="login-footer">
                    <button className="text-btn" onClick={onBack}>
                        <ArrowLeft size={16} /> Back to Home
                    </button>
                </div>
            </div>

            <div className="pattern-bg"></div>
        </div>
    );
}
