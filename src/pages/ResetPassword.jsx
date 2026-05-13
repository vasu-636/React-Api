import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { forgotPassword, resetPassword, clearError, clearSuccess, resetOtpState } from '../redux/authSlice';
import '../styles/Auth.css';

// ⚠️  OTP is static for now — any email will accept "1234"
const STATIC_OTP = '1234';

function ResetPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [step, setStep] = useState(1);   // 1 = send OTP  2 = verify OTP  3 = new password
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [localSuccess, setLocalSuccess] = useState('');

  // Clear stale Redux state on mount; clean up on unmount
  useEffect(() => {
    dispatch(clearError());
    dispatch(clearSuccess());
    return () => dispatch(resetOtpState());
  }, [dispatch]);

  // ── Step 1: Send OTP via API ───────────────────────────────────────────────
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLocalError('');
    setLocalSuccess('');
    dispatch(clearError());

    if (!email) {
      setLocalError('Please enter your email address');
      return;
    }

    const result = await dispatch(forgotPassword({ email }));
    if (forgotPassword.fulfilled.match(result)) {
      setLocalSuccess(`OTP sent to ${email}`);
      setStep(2);
    }
    // error handled via Redux state
  };

  // ── Step 2: Verify OTP (static check = 1234) ──────────────────────────────
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setLocalError('');
    setLocalSuccess('');

    if (!otp) {
      setLocalError('Please enter the OTP');
      return;
    }

    if (otp !== STATIC_OTP) {
      setLocalError('Invalid OTP. Please try again.');
      return;
    }

    setLocalSuccess('OTP verified successfully!');
    setStep(3);
  };

  // ── Step 3: Reset Password via API ────────────────────────────────────────
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLocalError('');
    setLocalSuccess('');
    dispatch(clearError());

    if (!newPassword || !confirmPassword) {
      setLocalError('All fields are required');
      return;
    }
    if (newPassword !== confirmPassword) {
      setLocalError('Passwords do not match!');
      return;
    }
    if (newPassword.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }

    const result = await dispatch(resetPassword({ email, otp, newPassword }));
    if (resetPassword.fulfilled.match(result)) {
      setLocalSuccess('Password reset successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
    }
  };

  // ── Shared error/success display ──────────────────────────────────────────
  const displayError = localError || error;
  const displaySuccess = localSuccess;

  // ── Step 1 ─────────────────────────────────────────────────────────────────
  if (step === 1) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Reset Password</h1>
          <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center', fontSize: '14px' }}>
            Enter your email address to receive an OTP.
          </p>

          {displayError && <div className="error-message">{displayError}</div>}
          {displaySuccess && <div className="success-message">✓ {displaySuccess}</div>}

          <form onSubmit={handleSendOtp}>
            <div className="form-group">
              <label htmlFor="reset-email">Email Address</label>
              <input
                type="email"
                id="reset-email"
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

  // ── Step 2 ─────────────────────────────────────────────────────────────────
  if (step === 2) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Verify OTP</h1>
          <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center', fontSize: '14px' }}>
            Enter the OTP sent to <strong>{email}</strong>
          </p>

          {displayError && <div className="error-message">{displayError}</div>}
          {displaySuccess && <div className="success-message">✓ {displaySuccess}</div>}

          <form onSubmit={handleVerifyOtp}>
            <div className="form-group">
              <label htmlFor="otp">One-Time Password (OTP)</label>
              <input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                maxLength="4"
                required
                placeholder="Enter 4-digit OTP"
                style={{ letterSpacing: '10px', fontSize: '24px', textAlign: 'center' }}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              Verify OTP
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '15px', fontSize: '14px', color: '#666' }}>
            Didn't receive OTP?{' '}
            <button
              type="button"
              onClick={() => { setStep(1); setOtp(''); setLocalError(''); setLocalSuccess(''); dispatch(clearError()); }}
              style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', textDecoration: 'underline' }}
            >
              Resend
            </button>
          </p>
        </div>
      </div>
    );
  }

  // ── Step 3 ─────────────────────────────────────────────────────────────────
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>New Password</h1>
        <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center', fontSize: '14px' }}>
          Enter your new password below.
        </p>

        {displayError && <div className="error-message">{displayError}</div>}
        {displaySuccess && <div className="success-message">✓ {displaySuccess}</div>}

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
              placeholder="Confirm new password"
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

export default ResetPassword;
