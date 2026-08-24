import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const HomePage = () => {
  const { customer, token, login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('demo@quickbite.com');
  const [password, setPassword] = useState('Demo12345');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLoginSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const response = await fetch('http://localhost:5000/api/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      login(data.customer, data.token);
      setSuccessMsg('Logged in successfully! Redirecting to orders...');
      setTimeout(() => {
        navigate('/order');
      }, 800);
    } catch (err) {
      setError(err.message || 'Error connecting to backend server');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = () => {
    setEmail('demo@quickbite.com');
    setPassword('Demo12345');
    handleLoginSubmit();
  };

  return (
    <div className="home-container">
      <section className="hero-section">
        <h1 className="hero-title">Welcome to QuickBite Food Ordering</h1>
        <p className="hero-subtitle">
          Discover top local restaurants, browse delicious menus, and place orders in seconds.
        </p>
      </section>

      <section className="auth-card-section">
        {token && customer ? (
          <div className="card logged-in-card">
            <h2>🎉 You are logged in!</h2>
            <p>
              Welcome back, <strong>{customer.name}</strong> ({customer.email})
            </p>
            <div className="button-group">
              <button
                className="btn btn-primary"
                onClick={() => navigate('/order')}
              >
                Go to Order Page →
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => navigate('/restaurants')}
              >
                Browse Restaurants
              </button>
            </div>
          </div>
        ) : (
          <div className="card login-card">
            <h2>Authentication / Demo Access</h2>
            <p className="helper-text">
              Log in with credentials or click <strong>Demo Login</strong> to authenticate instantly.
            </p>

            {error && <div className="alert alert-error">{error}</div>}
            {successMsg && <div className="alert alert-success">{successMsg}</div>}

            <form onSubmit={handleLoginSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="login-email">Email Address</label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                />
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? 'Logging in...' : 'Sign In'}
                </button>
                <button
                  type="button"
                  className="btn btn-demo"
                  onClick={handleQuickDemoLogin}
                  disabled={loading}
                >
                  ⚡ Demo Login
                </button>
              </div>
            </form>

            <div className="demo-credentials-box">
              <small>
                <strong>Demo Credentials:</strong><br />
                Email: <code>demo@quickbite.com</code> | Password: <code>Demo12345</code>
              </small>
            </div>
          </div>
        )}
      </section>

      <section className="features-grid">
        <div className="feature-box">
          <div className="feature-icon">🚀</div>
          <h3>Fast Delivery</h3>
          <p>Instant ordering and real-time status tracking from kitchen to doorstep.</p>
        </div>
        <div className="feature-box">
          <div className="feature-icon">🛡️</div>
          <h3>Secure Platform</h3>
          <p>Protected routes, JWT authentication, and validated schema integrity.</p>
        </div>
        <div className="feature-box">
          <div className="feature-icon">⭐</div>
          <h3>Top Restaurants</h3>
          <p>Carefully curated restaurants offering top-rated cuisines.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
