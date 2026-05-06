import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

function ResetPassword() {
  const navigate = useNavigate();

  // Step 1: Email verification
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    // Simulate sending OTP
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(`OTP has been sent to ${email}`);
      setStep(2);
    }, 1500);
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!otp) {
      setError('Please enter the OTP');
      return;
    }

    if (otp.length < 4) {
      setError('OTP should be at least 4 digits');
      return;
    }

    // Simulate verifying OTP
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess('OTP verified successfully!');
      setStep(3);
    }, 1500);
  };

  // Step 3: Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!newPassword || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password should be at least 6 characters long');
      return;
    }

    // Simulate resetting password
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess('Password reset successfully!');
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    }, 1500);
  };

  // Step 1: Enter Email
  if (step === 1) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Reset Password</h1>
          <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center', fontSize: '14px' }}>
            Enter your email address to receive an OTP.
          </p>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">✓ {success}</div>}

          <form onSubmit={handleSendOtp}>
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

  // Step 2: Verify OTP
  if (step === 2) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Verify OTP</h1>
          <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center', fontSize: '14px' }}>
            Enter the OTP sent to <strong>{email}</strong>
          </p>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">✓ {success}</div>}

          <form onSubmit={handleVerifyOtp}>
            <div className="form-group">
              <label htmlFor="otp">One-Time Password (OTP)</label>
              <input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                maxLength="6"
                required
                placeholder="Enter 6-digit OTP"
                style={{ letterSpacing: '10px', fontSize: '24px', textAlign: 'center' }}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Verifying OTP...' : 'Verify OTP'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '14px', color: '#666' }}>
            Didn't receive OTP?{' '}
            <button
              type="button"
              onClick={() => setStep(1)}
              style={{
                background: 'none',
                border: 'none',
                color: '#667eea',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Resend
            </button>
          </p>
        </div>
      </div>
    );
  }

  // Step 3: Reset Password
  if (step === 3) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Reset Password</h1>
          <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center', fontSize: '14px' }}>
            Enter your new password below.
          </p>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">✓ {success}</div>}

          <form onSubmit={handleResetPassword}>
            <div className="form-group">
              <label htmlFor="newPassword">New Password</label>
              <input
                type="password"
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                placeholder="Enter new password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Confirm password"
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Resetting Password...' : 'Reset Password'}
            </button>
          </form>

          <p className="auth-link">
            Remember your password? <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>
    );
  }
}

export default ResetPassword;
