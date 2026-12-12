
import '../../styles/login.css';

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import authService from '../../services/authService';
import { useLoginAnimation } from '../../animations/loginAnimation';

function Login() {
    const navigate = useNavigate();
    const visible = useLoginAnimation();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            await authService.login(formData);

            navigate('/analytics');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                'Login failed. Please check your email and password.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-wrapper">

                <div className={`login-card ${visible ? 'login-visible' : ''}`}>

                    <div className="login-logo">
                        🏥
                    </div>

                    <h2 className="login-title">
                        MedCore HMS
                    </h2>

                    <p className="login-subtitle">
                        Staff Login Portal
                    </p>

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    <form
                        className="login-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="mb-4">

                            <label className="form-label">
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                className="login-input"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                autoComplete="username"
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                className="login-input"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                autoComplete="current-password"
                            />

                        </div>

                        <button
                            type="submit"
                            className="login-submit"
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Login to Dashboard'}
                        </button>

                    </form>

                    <div className="text-center">

                        <Link
                            to="/"
                            className="login-back"
                        >
                            ← Back to Home
                        </Link>

                    </div>

                </div>

                <div className="login-footer">
                    © 2026 MedCore HMS | Hospital Management System
                </div>

            </div>

        </div>
    );
}

export default Login;
