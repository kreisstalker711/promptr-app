import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  let interval = seconds / 31536000;
  if (interval > 1) return `${Math.floor(interval)}y ago`;
  interval = seconds / 2592000;
  if (interval > 1) return `${Math.floor(interval)}mo ago`;
  interval = seconds / 86400;
  if (interval > 1) return `${Math.floor(interval)}d ago`;
  interval = seconds / 3600;
  if (interval > 1) return `${Math.floor(interval)}h ago`;
  interval = seconds / 60;
  if (interval > 1) return `${Math.floor(interval)}m ago`;
  return `${Math.floor(seconds)}s ago`;
}

function DashboardPage({ app }) {
  const searchTerm = app.filters.search.toLowerCase();
  const filteredPrompts = app.recentPrompts.filter((prompt) => {
    const title = (prompt.title || "Untitled").toLowerCase();
    const description = (prompt.desc || "").toLowerCase();
    const category = prompt.category || "General";

    const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
    const matchesCategory =
      app.filters.recentCategory === "all" || category.toLowerCase() === app.filters.recentCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="page-shell">
      <Navbar app={app} showLogin />
      <div className="container">
        <Sidebar app={app} activePath="/" />
        <main className="main-content">
          <div className="hero-section">
            <div className="typewriter">
              <h1>
                Reshape your prompt with <span className="hero-accent">&lt;promptr_&gt;</span>
              </h1>
            </div>
          </div>

          <div className="carousel-container">
            <div className="carousel-track">
              {["🤖 ChatGPT", "🧠 Claude", "✨ Gemini", "🤖 ChatGPT", "🧠 Claude", "✨ Gemini", "🤖 ChatGPT", "🧠 Claude", "✨ Gemini", "🤖 ChatGPT", "🧠 Claude", "✨ Gemini", "🤖 ChatGPT", "🧠 Claude", "✨ Gemini", "🤖 ChatGPT", "🧠 Claude", "✨ Gemini"].map((item, index) => (
                <div className="carousel-item" key={`${item}-${index}`}>
                  <span>{item.split(" ")[0]}</span> {item.split(" ").slice(1).join(" ")}
                </div>
              ))}
            </div>
          </div>

          <h1 className="welcome">Welcome back, Creator 👋</h1>

          <div className="quick-actions">
            <a href="/generate" className="action-card">
              <span className="action-icon">⚡</span>
              <span className="action-label">Generate Prompt</span>
            </a>
            <a href="/liked" className="action-card">
              <span className="action-icon">⭐</span>
              <span className="action-label">Saved Prompts</span>
            </a>
            <a href="/generate" className="action-card">
              <span className="action-icon">🧠</span>
              <span className="action-label">Optimize Prompt</span>
            </a>
            <a href="/templates" className="action-card">
              <span className="action-icon">📚</span>
              <span className="action-label">Browse Templates</span>
            </a>
          </div>

          <div className="dashboard-grid">
            <div className="stat-box">
              <div className="graph-header">
                <span className="graph-title">Activity (Last 7 Days)</span>
                <span className="graph-total">Total: 25 Prompts</span>
              </div>
              <div className="graph-bars">
                {[
                  { label: "M", height: "30%" },
                  { label: "T", height: "50%" },
                  { label: "W", height: "20%" },
                  { label: "T", height: "70%" },
                  { label: "F", height: "40%" },
                  { label: "S", height: "80%" },
                  { label: "S", height: "60%", active: true },
                ].map((bar) => (
                  <div className="bar-container" key={bar.label + bar.height}>
                    <div className={`bar${bar.active ? " active" : ""}`} style={{ height: bar.height }} />
                    <span className="bar-label">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="dashboard-stack">
              <div className="streak-card">
                <span className="streak-icon">🔥</span>
                <div className="streak-info">
                  <h4>3 Day Streak</h4>
                  <p>You're on fire! Keep creating.</p>
                </div>
              </div>
              <div className="tip-card">
                <div className="tip-header">💡 Daily Tip</div>
                <p className="tip-text">Adding constraints like "under 50 words" drastically improves output precision.</p>
              </div>
            </div>
          </div>

          <div className="pinned-section">
            <h2 className="section-title pinned-title">⭐ Pinned Prompts</h2>
            <div className="pinned-grid">
              <div className="pinned-card">
                <div className="pinned-card-title">SEO Blog Post</div>
                <div className="pinned-card-meta">Writing • Used 12 times</div>
              </div>
              <div className="pinned-card">
                <div className="pinned-card-title">Python Debugger</div>
                <div className="pinned-card-meta">Coding • Used 8 times</div>
              </div>
            </div>
          </div>

          <div className="section-header">
            <h2 className="section-title">Recent Prompts</h2>
            <a className="btn-primary dashboard-primary-btn" href="/generate">
              <span>+</span>
              Create New Prompt
            </a>
          </div>

          <div className="controls-bar">
            <div className="search-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search recent prompts..."
                value={app.filters.search}
                onChange={(event) => app.setFilters((current) => ({ ...current, search: event.target.value }))}
              />
            </div>
            <select
              className="filter-select"
              value={app.filters.recentCategory}
              onChange={(event) => app.setFilters((current) => ({ ...current, recentCategory: event.target.value }))}
            >
              <option value="all">All Categories</option>
              <option value="Writing">Writing</option>
              <option value="Coding">Coding</option>
              <option value="Marketing">Marketing</option>
              <option value="Study">Study</option>
            </select>
          </div>

          {filteredPrompts.length === 0 ? (
            <div className="empty-state visible-empty">
              <div className="empty-icon">✨</div>
              <h3>{app.recentPrompts.length > 0 ? "No matching prompts found" : "You haven't created any prompts yet"}</h3>
              <p>{app.recentPrompts.length > 0 ? "Try adjusting your search filters." : "Start by creating your first AI prompt."}</p>
              {!app.recentPrompts.length && (
                <a href="/generate" className="btn-primary empty-state-cta">
                  Create your first prompt
                </a>
              )}
            </div>
          ) : (
            <div className="prompts-list">
              {filteredPrompts.map((prompt) => (
                <div className="prompt-item" key={`${prompt.title}-${prompt.date}`} onClick={() => app.copyText(prompt.desc || prompt.prompt)}>
                  <div className="prompt-header">
                    <div className="prompt-title">{prompt.title || "Untitled Prompt"}</div>
                    <div className="prompt-date">{timeAgo(prompt.date)}</div>
                  </div>
                  <div className="prompt-desc">
                    {(prompt.desc || "").length > 120 ? `${prompt.desc.slice(0, 120)}...` : prompt.desc}
                  </div>
                  <span className="prompt-category">{prompt.category || "General"}</span>
                  <div className="badges">
                    <span className="badge">{prompt.model || "AI"}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default DashboardPage;
