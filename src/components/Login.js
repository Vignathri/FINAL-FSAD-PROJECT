import React, { useState, useEffect } from 'react';
import './Login.css';

function Login({ onLogin, onSignup, onForgotPassword, darkMode, toggleDarkMode }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setError(''), 5000);
    return () => clearTimeout(timer);
  }, [error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (isSignup) {
      if (!name || !email || !password) {
        setError('All fields are required');
        setIsLoading(false);
        return;
      }
      const success = onSignup(name, email, password, role);
      if (success) {
        setError('');
        setIsSignup(false);
        setError('✅ Account created! Please login.');
      } else {
        setError('❌ Signup failed');
      }
    } else {
      const success = onLogin(email, password, role);
      if (!success) {
        setError('❌ Invalid credentials');
      }
    }
    setIsLoading(false);
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email');
      return;
    }
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const result = onForgotPassword(email, role);
    if (result.success) {
      setError(`✅ Password sent to ${email}`);
      setShowForgotPassword(false);
    } else {
      setError('❌ Email not found');
    }
    setIsLoading(false);
  };

  const quickLogin = (userEmail, userPassword, userRole) => {
    setEmail(userEmail);
    setPassword(userPassword);
    setRole(userRole);
    // Auto-submit after setting values
    setTimeout(() => {
      const success = onLogin(userEmail, userPassword, userRole);
      if (!success) {
        setError('❌ Demo login failed');
      }
    }, 100);
  };

  return (
    <div className={`login-container ${darkMode ? 'dark' : ''}`}>
      <div className="theme-toggle">
        <button onClick={toggleDarkMode} className="theme-btn">
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
      
      <div className="login-card fade-in">
        <div className="app-header">
          <div className="app-icon">📊</div>
          <h1>EduTrack Pro</h1>
          <p className="subtitle">Smart Academic Performance Analytics</p>
        </div>
        
        {showForgotPassword ? (
          <form onSubmit={handleForgotPassword} className="auth-form">
            <h3>🔐 Reset Password</h3>
            
            <div className="form-group">
              <label>👤 Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="form-control">
                <option value="student">🎓 Student</option>
                <option value="teacher">👨‍🏫 Teacher</option>
              </select>
            </div>

            <div className="form-group">
              <label>📧 Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="form-control"
                required
              />
            </div>

            {error && <div className={`message ${error.includes('✅') ? 'success' : 'error'}`}>{error}</div>}

            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? '⏳ Sending...' : '📤 Send Password'}
            </button>
            
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => {
                setShowForgotPassword(false);
                setError('');
              }}
            >
              ← Back to Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <h3>{isSignup ? '🚀 Create Account' : '🔑 Welcome Back'}</h3>
            
            <div className="form-group">
              <label>👤 Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="form-control">
                <option value="student">🎓 Student</option>
                <option value="teacher">👨‍🏫 Teacher</option>
              </select>
            </div>

            {isSignup && (
              <div className="form-group">
                <label>📝 Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="form-control"
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>📧 Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="form-control"
                required
              />
            </div>

            <div className="form-group">
              <label>🔒 Password</label>
              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="form-control"
                  required
                />
                <button 
                  type="button" 
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {error && <div className={`message ${error.includes('✅') ? 'success' : 'error'}`}>{error}</div>}

            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? '⏳ Processing...' : (isSignup ? '🚀 Create Account' : '🔑 Login')}
            </button>

            {!isSignup && (
              <button 
                type="button" 
                className="link-btn" 
                onClick={() => {
                  setShowForgotPassword(true);
                  setError('');
                }}
              >
                🤔 Forgot Password?
              </button>
            )}
          </form>
        )}

        <div className="toggle-auth">
          <button 
            type="button" 
            className="link-btn" 
            onClick={() => {
              setIsSignup(!isSignup);
              setError('');
              setName('');
              setEmail('');
              setPassword('');
            }}
          >
            {isSignup ? '← Already have an account? Login' : '→ New here? Create Account'}
          </button>
        </div>

        <div className="quick-login">
          <h4>⚡ Quick Login</h4>
          <div className="demo-buttons">
            <button 
              type="button" 
              className="demo-btn teacher"
              onClick={() => quickLogin('teacher@school.com', 'teacher123', 'teacher')}
            >
              👨‍🏫 Teacher Demo
            </button>
            <button 
              type="button" 
              className="demo-btn student"
              onClick={() => quickLogin('john@student.com', 'student123', 'student')}
            >
              🎓 Student Demo
            </button>
          </div>
        </div>

        <div className="app-features">
          <div className="feature">
            <span className="feature-icon">📈</span>
            <span>Real-time Analytics</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🎯</span>
            <span>Performance Tracking</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📱</span>
            <span>Mobile Friendly</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
