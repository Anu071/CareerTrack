
import './Navbar.css';

function Navbar({ user, onLogout }) {
  const userName = user?.name || 'User';
  const initial = userName.charAt(0).toUpperCase();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="navbar-brand-text">
          <h2>CareerTrack</h2>
          <p>Job Application Tracker</p>
        </div>
      </div>

      {user && (
        <div className="navbar-actions">

          <div className="navbar-profile">
            <div className="navbar-avatar">
              {initial}
            </div>

            <div className="navbar-welcome">
              <p>Welcome back</p>
              <h3>{userName}</h3>
            </div>
          </div>

          <button
            className="navbar-logout"
            type="button"
            onClick={onLogout}
          >
            Logout <span>↗</span>
          </button>

        </div>
      )}
    </nav>
  );
}

export default Navbar;
