import { Link, useNavigate } from "react-router-dom";

function Navbar({ app, showLogin = false }) {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-left">
        <button className="mobile-menu-btn" onClick={() => app.setSidebarOpen((current) => !current)}>
          ☰
        </button>
        <div className="brand-wrap">
          <img src="/logo.png" alt="PromptCart Logo" height="20" />
        </div>
      </div>

      <div className="nav-right">
        {showLogin && (
          <Link to="/login" className="nav-link">
            Login
          </Link>
        )}
        <div className="user-avatar" onClick={() => navigate("/settings")} role="button" tabIndex={0}>
          U
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
