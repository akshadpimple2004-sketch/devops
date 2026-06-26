import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="navbar-logo">📝</div>
        <span className="navbar-title">DevOps Notes</span>
      </div>

      {user && (
        <div className="navbar-user">
          <span className="navbar-greeting">
            Welcome, <span>{user.username}</span>
          </span>
          <button className="btn btn-secondary" onClick={handleLogout} id="logout-btn">
            ⏻ Logout
          </button>
        </div>
      )}
    </nav>
  );
}
