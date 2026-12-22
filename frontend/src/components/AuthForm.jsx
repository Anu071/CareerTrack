
import { useState } from 'react';
import './AuthForm.css';

function AuthForm({ onLogin, onRegister }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        await onLogin({ email, password });
      } else {
        await onRegister({ name, email, password });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    }
  }

  function toggleMode() {
    setIsLogin(!isLogin);
    setError('');
    setPassword('');
  }

  return (
    <div className="auth-page">

      <div className="auth-left">
        <div className="auth-brand">
          <div className="brand-icon">C</div>
          <span>CareerTrack</span>
        </div>

        <div className="auth-hero">
          <span className="hero-tag">YOUR CAREER, YOUR JOURNEY</span>

          <h1>
            Track your career.
            <br />
            <span>Own your future.</span>
          </h1>

          <p>
            Organize your job applications, track interviews
            and stay focused on your career goals — all in one place.
          </p>

          <div className="hero-features">
            <div>✓ Manage all your applications</div>
            <div>✓ Track interview progress</div>
            <div>✓ Stay organized and focused</div>
          </div>
        </div>

        <div className="auth-footer">
          © 2026 CareerTrack. Built for your next opportunity.
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">

          <div className="mobile-brand">
            <div className="brand-icon">C</div>
            <span>CareerTrack</span>
          </div>

          <div className="form-heading">
            <span className="welcome-label">
              {isLogin ? 'WELCOME BACK' : 'GET STARTED'}
            </span>

            <h2>
              {isLogin ? 'Login to CareerTrack' : 'Create your account'}
            </h2>

            <p>
              {isLogin
                ? 'Enter your details to continue your journey.'
                : 'Create an account and take control of your career.'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && (
              <p className="auth-error">{error}</p>
            )}

            <button type="submit" className="auth-submit">
              {isLogin ? 'Login to Account' : 'Create Account'}
              <span>→</span>
            </button>

          </form>

          <div className="auth-switch">
            {isLogin
              ? "Don't have an account?"
              : 'Already have an account?'}

            <button type="button" onClick={toggleMode}>
              {isLogin ? 'Register' : 'Login'}
            </button>
          </div>

          <div className="auth-secure">
            🔒 Your account and data are securely protected.
          </div>

        </div>
      </div>

    </div>
  );
}

export default AuthForm;
