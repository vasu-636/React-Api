import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { changePassword, clearError, clearSuccess } from '../redux/authSlice';
import '../styles/Auth.css';

function ChangePassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [localError, setLocalError] = useState('');
  const [localSuccess, setLocalSuccess] = useState('');

  // Clear any leftover Redux success/error from previous actions on mount
  useEffect(() => {
    dispatch(clearError());
    dispatch(clearSuccess());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    setLocalSuccess('');
    dispatch(clearError());

    if (!formData.oldPassword || !formData.newPassword || !formData.confirmPassword) {
      setLocalError('All fields are required');
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setLocalError('New passwords do not match!');
      return;
    }
    if (formData.oldPassword === formData.newPassword) {
      setLocalError('New password must be different from old password!');
      return;
    }
    if (formData.newPassword.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }

    const result = await dispatch(
      changePassword({ oldPassword: formData.oldPassword, newPassword: formData.newPassword })
    );

    if (changePassword.fulfilled.match(result)) {
      // Only show success AFTER API confirms it
      setLocalSuccess('Password changed successfully!');
      setFormData({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } else {
      // Show API error
      setLocalError(result.payload || 'Failed to change password');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Change Password</h1>
        <p style={{ color: '#666', marginBottom: '20px', textAlign: 'center', fontSize: '14px' }}>
          Hello, {user?.name}! Update your password below.
        </p>

        {/* Only show error or success from LOCAL state — never from Redux directly */}
        {localError && <div className="error-message">{localError}</div>}
        {localSuccess && <div className="success-message">✓ {localSuccess}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="oldPassword">Current Password</label>
            <input
              type="password"
              id="oldPassword"
              name="oldPassword"
              value={formData.oldPassword}
              onChange={handleChange}
              required
              placeholder="Enter current password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              required
              placeholder="Enter new password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm New Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Confirm new password"
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Changing Password...' : 'Change Password'}
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              background: 'none',
              border: 'none',
              color: '#667eea',
              cursor: 'pointer',
              textDecoration: 'underline',
              fontSize: '14px',
            }}
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;
