import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function SettingsPage({ app }) {
  return (
    <div className="page-shell">
      <Navbar app={app} />
      <div className="container">
        <Sidebar app={app} activePath="/settings" />
        <main className="main-content">
          <h1 className="page-title">Settings</h1>

          <div className="settings-card">
            <div className="setting-item">
              <div className="setting-label">
                <h3>Theme</h3>
                <p>Switch between light and dark mode.</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={app.theme === "light"} onChange={app.toggleTheme} />
                <span className="slider" />
              </label>
            </div>
          </div>

          <div className="settings-card spaced-card">
            <div className="setting-item">
              <div className="setting-label">
                <h3>Profile Information</h3>
                <p>Your account details and usage stats.</p>
              </div>
            </div>
            <div className="setting-item">
              <div className="setting-label">
                <h3>Username</h3>
                <p className="settings-strong">{app.user.email}</p>
              </div>
            </div>
            <div className="setting-item">
              <div className="setting-label">
                <h3>Password</h3>
                <p className="password-mask">••••••••</p>
              </div>
            </div>
            <div className="setting-item">
              <div className="setting-label">
                <h3>Total Prompts Generated</h3>
                <p className="settings-primary">{app.user.promptCount}</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default SettingsPage;
