import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import '../styles/Home.css';

function Home() {
  const { user } = useSelector((state) => state.auth);

  if (user) {
    return (
      <div className="home-container">
        <div className="home-content">
          <h1>Welcome Back!</h1>
          <p>You are already logged in as {user.name}</p>
          <Link to="/dashboard" className="btn-home btn-login">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to Our App</h1>
        <p>
          A secure and scalable authentication system with role-based access control.
          Sign up or log in to access your personalized dashboard.
        </p>
        <div className="home-buttons">
          <Link to="/login" className="btn-home btn-login">
            Login
          </Link>
          <Link to="/signup" className="btn-home btn-signup">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
