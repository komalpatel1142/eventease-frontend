import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        EventEase Planners
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/packages">Packages</Link>

        {user?.role === "client" && (
          <>
            <Link to="/client-dashboard">Client Dashboard</Link>
            <Link to="/submit-request">Submit Booking</Link>
          </>
        )}

        {user?.role === "admin" && (
          <>
            <Link to="/admin-dashboard">Admin Dashboard</Link>
            <Link to="/manage-packages">Manage Packages</Link>
          </>
        )}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-small">
              Register
            </Link>
          </>
        ) : (
          <button onClick={handleLogout} className="btn-small">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;