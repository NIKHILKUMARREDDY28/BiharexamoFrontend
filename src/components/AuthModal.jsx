import { useState } from 'react';
import './AuthModal.css';
import apiService from '../services/api';

const AuthModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        // Login
        const result = await apiService.login({
          email: formData.email,
          password: formData.password,
        });

        if (result.success && result.data.success) {
          setSuccess('Login successful! Welcome back.');
          
          // Store token and user data
          if (result.data.access_token) {
            localStorage.setItem('token', result.data.access_token);
          }
          if (result.data.user) {
            localStorage.setItem('user', JSON.stringify(result.data.user));
          }
          
          setTimeout(() => {
            onLoginSuccess && onLoginSuccess(result.data.user || result.data);
            onClose();
          }, 1000);
        } else {
          setError(result.data?.message || result.error || 'Login failed. Please check your credentials.');
        }
      } else {
        // Register
        const result = await apiService.register({
          email: formData.email,
          password: formData.password,
          name: formData.name,
          phone: formData.phone || null,
        });

        if (result.success && result.data.success) {
          setSuccess(result.data.message || 'Registration successful! Please check your email.');
          setTimeout(() => {
            setIsLogin(true);
            setFormData({ ...formData, password: '' });
          }, 2000);
        } else {
          setError(result.data?.message || result.error || 'Registration failed. Please try again.');
        }
      }
    } catch (err) {
      console.error('Auth error:', err);
      setError('Network error. Please check your connection and ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <div className="modal-logo">📚</div>
          <h2>{isLogin ? 'Welcome Back!' : 'Join BiharExamo'}</h2>
          <p>
            {isLogin 
              ? 'Login to access your courses and materials'
              : 'Create your account to start learning'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required={!isLogin}
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password * (min 6 chars)</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              minLength={6}
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label htmlFor="phone">Phone Number (Optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
          )}

          {error && <div className="error-message">⚠️ {error}</div>}
          {success && <div className="success-message">✅ {success}</div>}

          <button 
            type="submit" 
            className="btn btn-primary btn-full"
            disabled={loading}
          >
            {loading ? (
              <span className="loading-text">
                <span className="spinner"></span> Please wait...
              </span>
            ) : (
              isLogin ? '🔓 Login' : '🚀 Create Account'
            )}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button 
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
                setSuccess('');
              }}
            >
              {isLogin ? 'Sign Up Free' : 'Login'}
            </button>
          </p>
        </div>

        {isLogin && (
          <div className="forgot-password">
            <button type="button" onClick={() => alert('Password reset coming soon!')}>
              Forgot Password?
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
