import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword, clearError, clearSuccess } from '../redux/authSlice';
import '../styles/Auth.css';

function ForgotPassword() {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [localError, setLocalError] = useState('');

  // Clear stale Redux success/error from previous actions on mount
  useEffect(() => {
    dispatch(clearError());
    dispatch(clearSuccess());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    dispatch(clearError());

    if (!email) return;

    const result = await dispatch(forgotPassword({ email }));
    if (forgotPassword.fulfilled.match(result)) {
      setSubmitted(true);
    } else {
      setLocalError(result.payload || 'Failed to send OTP. Please try again.');
    }
  };

  if (submitted) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Check Your Email</h1>
          <div className="success-message" style={{ marginBottom: '20px' }}>
            ✓ OTP sent to {email}
          </div>
          <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center' }}>
            We've sent a 4-digit OTP to your email. Use it on the Reset Password
            page to create a new password.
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

        {localError && <div className="error-message">{localError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="forgot-email">Email Address</label>
            <input
              type="email"
              id="forgot-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your registered email"
            />
          </div>

          <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
            We'll send a one-time OTP to your email address.
          </p>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Sending OTP...' : 'Send OTP'}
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
