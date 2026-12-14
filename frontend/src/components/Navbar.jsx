
function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div>
        <h2>CareerTrack</h2>
        <p>Job Application Tracker</p>
      </div>

      <div className="navbar-actions">
        {user && (
          <>
            <span>Welcome, {user.name}</span>
            <button type="button" onClick={onLogout}>
              Logout
            </button>
          </>
        )}

        <span className="navbar-tag">Track Your Career</span>
      </div>
    </nav>
  );
}

export default Navbar;
