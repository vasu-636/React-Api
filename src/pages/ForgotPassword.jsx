import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Auth.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    // Simulate sending reset email
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setResetSent(true);
    }, 1500);
  };

  if (resetSent) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Check Your Email</h1>
          <div className="success-message" style={{ marginBottom: '20px' }}>
            ✓ Instructions sent to {email}
          </div>
          <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center' }}>
            We've sent password reset instructions to your email. 
            Please follow the link and verify your OTP to reset your password.
          </p>
          <Link 
            to="/reset-password" 
            className="btn-primary" 
            style={{ display: 'block', textAlign: 'center', textDecoration: 'none', padding: '12px' }}
          >
            Go to Reset Password
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Forgot Password</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your registered email"
            />
          </div>

          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
            We'll send you an email with a link to reset your password.
          </p>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Sending...' : 'Send Reset Instructions'}
          </button>
        </form>

        <p className="auth-link">
          Remember your password? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
