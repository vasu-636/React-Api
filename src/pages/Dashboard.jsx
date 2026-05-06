import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/authSlice';
import '../styles/Dashboard.css';

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <h2>Dashboard</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className="btn-logout" 
            onClick={() => navigate('/change-password')}
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', marginRight: '10px' }}
          >
            Change Password
          </button>
          <button className="btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="user-info">
          <h1>Welcome, {user.name}!</h1>
          <p className="user-role">Role: <span className={`role-badge role-${user.role}`}>{user.role.toUpperCase()}</span></p>
          <p>Email: {user.email}</p>
        </div>

        {/* USER ROLE CONTENT */}
        {user.role === 'user' && (
          <div className="role-section">
            <h2>User Dashboard</h2>
            <div className="section-content">
              <div className="card">
                <h3>Your Profile</h3>
                <p>View and manage your profile information</p>
                <button className="btn-secondary">View Profile</button>
              </div>
              <div className="card">
                <h3>Your Orders</h3>
                <p>Track and manage your orders</p>
                <button className="btn-secondary">View Orders</button>
              </div>
              <div className="card">
                <h3>Settings</h3>
                <p>Manage your account settings</p>
                <button className="btn-secondary">Go to Settings</button>
              </div>
            </div>
          </div>
        )}

        {/* ADMIN ROLE CONTENT */}
        {user.role === 'admin' && (
          <div className="role-section">
            <h2>Admin Dashboard</h2>
            <div className="section-content">
              <div className="card">
                <h3>Manage Users</h3>
                <p>View, edit, and manage all user accounts</p>
                <button className="btn-secondary">Manage Users</button>
              </div>
              <div className="card">
                <h3>Manage Orders</h3>
                <p>View and process all orders</p>
                <button className="btn-secondary">Manage Orders</button>
              </div>
              <div className="card">
                <h3>Reports</h3>
                <p>View analytics and system reports</p>
                <button className="btn-secondary">View Reports</button>
              </div>
              <div className="card">
                <h3>System Settings</h3>
                <p>Configure system-wide settings</p>
                <button className="btn-secondary">Settings</button>
              </div>
            </div>
          </div>
        )}

        {/* OWNER ROLE CONTENT */}
        {user.role === 'owner' && (
          <div className="role-section">
            <h2>Owner Dashboard</h2>
            <div className="section-content">
              <div className="card">
                <h3>Business Analytics</h3>
                <p>View detailed business analytics and insights</p>
                <button className="btn-secondary">View Analytics</button>
              </div>
              <div className="card">
                <h3>Financial Reports</h3>
                <p>View revenue, expenses, and profit reports</p>
                <button className="btn-secondary">View Reports</button>
              </div>
              <div className="card">
                <h3>Team Management</h3>
                <p>Manage admins and team members</p>
                <button className="btn-secondary">Manage Team</button>
              </div>
              <div className="card">
                <h3>System Configuration</h3>
                <p>Configure all system settings and features</p>
                <button className="btn-secondary">Configure System</button>
              </div>
              <div className="card">
                <h3>Audit Logs</h3>
                <p>View system audit logs and activity</p>
                <button className="btn-secondary">View Logs</button>
              </div>
              <div className="card">
                <h3>Billing</h3>
                <p>Manage subscription and billing information</p>
                <button className="btn-secondary">View Billing</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
