import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Zap, Star, Brain, BookOpen, Flame, Lightbulb } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === 'light') {
        document.documentElement.classList.add('light-theme');
      }
    }

    // Load prompts from localStorage
    const recentPrompts = JSON.parse(localStorage.getItem('recentPrompts') || '[]');
    setPrompts(recentPrompts);

    // Simulate loading
    setTimeout(() => setLoading(false), 1500);
  }, []);

  useEffect(() => {
    // Update theme class on root element
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
    }
  }, [theme]);

  const timeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "y ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "mo ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "d ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "m ago";
    return Math.floor(seconds) + "s ago";
  };

  const filteredPrompts = prompts.filter(prompt => {
    const matchesSearch = 
      prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prompt.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = 
      categoryFilter === 'all' || 
      prompt.category.toLowerCase() === categoryFilter.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  const copyPrompt = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Prompt copied to clipboard!');
    });
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="loader">
          <div className="box1 animate-box1"></div>
          <div className="box2 animate-box2"></div>
          <div className="box3 animate-box3"></div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Navbar */}
      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="mobile-menu-btn"
          >
            {sidebarOpen ? <X /> : <Menu />}
          </button>
          <div className="logo">
            Promptr_
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            onClick={() => {
              const newTheme = theme === 'dark' ? 'light' : 'dark';
              setTheme(newTheme);
              localStorage.setItem('theme', newTheme);
            }}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '8px'
            }}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <a href="#" style={{ color: 'var(--text)', textDecoration: 'none', fontWeight: '500', fontSize: '14px' }}>Login</a>
          <div className="user-avatar">
            U
          </div>
        </div>
      </nav>

      <div className="container">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div>
            <SidebarItem icon="📊" label="Dashboard" active />
            <a></a><SidebarItem icon="📝" label="Templates" />
            <SidebarItem icon="❤️" label="Liked Prompts" />
            <SidebarItem icon="✨" label="Generate Prompt" />
            <SidebarItem icon="⚙️" label="Settings" />
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {/* Hero Section */}
          <div className="hero-section">
            <div className="typewriter">
              <h1>Reshape your prompt with <span style={{ fontSize: '29px', color: '#ffffff' }}>&lt;promptr_&gt;</span></h1>
            </div>
          </div>

          {/* Carousel */}
          <div className="carousel-container">
            <div className="carousel-track">
              {[...Array(6)].map((_, i) => (
                <React.Fragment key={i}>
                  <div className="carousel-item"><span>🤖</span> ChatGPT</div>
                  <div className="carousel-item"><span>🧠</span> Claude</div>
                  <div className="carousel-item"><span>✨</span> Gemini</div>
                </React.Fragment>
              ))}
            </div>
          </div>

          <h1 className="welcome">Welcome back, Creator 👋</h1>

          {/* Quick Actions */}
          <div className="quick-actions">
            <ActionCard icon={<Zap />} label="Generate Prompt" />
            <ActionCard icon={<Star />} label="Saved Prompts" />
            <ActionCard icon={<Brain />} label="Optimize Prompt" />
            <ActionCard icon={<BookOpen />} label="Browse Templates" />
          </div>

          {/* Dashboard Grid */}
          <div className="dashboard-grid">
            <div className="stat-box">
              <div className="graph-header">
                <span style={{ fontWeight: '600' }}>Activity (Last 7 Days)</span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Total: 25 Prompts</span>
              </div>
              <div className="graph-bars">
                {[30, 50, 20, 70, 40, 80, 60].map((height, i) => (
                  <div key={i} className="bar-container">
                    <div 
                      className={`bar ${i === 6 ? 'active' : ''}`}
                      style={{ height: `${height}%` }}
                    ></div>
                    <span className="bar-label">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="streak-card">
                <Flame style={{ color: '#f59e0b', width: '32px', height: '32px' }} />
                <div>
                  <h4 style={{ fontWeight: '600', marginBottom: '4px' }}>3 Day Streak</h4>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>You're on fire! Keep creating.</p>
                </div>
              </div>

              <div className="tip-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Lightbulb style={{ width: '20px', height: '20px', color: '#f59e0b' }} />
                  <span style={{ fontWeight: '600' }}>Daily Tip</span>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                  Adding constraints like "under 50 words" drastically improves output precision.
                </p>
              </div>
            </div>
          </div>

          {/* Pinned Prompts */}
          <div className="pinned-section">
            <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>⭐ Pinned Prompts</h2>
            <div className="pinned-grid">
              <PinnedCard title="SEO Blog Post" category="Writing" uses={12} />
              <PinnedCard title="Python Debugger" category="Coding" uses={8} />
            </div>
          </div>

          {/* Recent Prompts */}
          <div className="section-header">
            <h2 className="section-title">Recent Prompts</h2>
            <button className="btn-primary">
              <span>+</span> Create New Prompt
            </button>
          </div>

          {/* Search & Filter */}
          <div className="controls-bar">
            <div className="search-wrapper">
              <Search className="search-icon" style={{ width: '20px', height: '20px' }} />
              <input
                type="text"
                placeholder="Search recent prompts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              <option value="Writing">Writing</option>
              <option value="Coding">Coding</option>
              <option value="Marketing">Marketing</option>
              <option value="Study">Study</option>
            </select>
          </div>

          {/* Prompts List */}
          {filteredPrompts.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>✨</div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>
                {prompts.length === 0 ? "You haven't created any prompts yet" : "No matching prompts found"}
              </h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
                {prompts.length === 0 ? "Start by creating your first AI prompt." : "Try adjusting your search filters."}
              </p>
              <button className="btn-primary">
                Create your first prompt
              </button>
            </div>
          ) : (
            <div className="prompts-list">
              {filteredPrompts.map((prompt, index) => (
                <div
                  key={prompt.id}
                  onClick={() => copyPrompt(prompt.desc)}
                  className="prompt-item"
                >
                  <div className="prompt-header">
                    <div className="prompt-title">{prompt.title || 'Untitled Prompt'}</div>
                    <div className="prompt-date">{timeAgo(prompt.date)}</div>
                  </div>
                  <div className="prompt-desc">
                    {prompt.desc.length > 120 ? prompt.desc.substring(0, 120) + '...' : prompt.desc}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="prompt-category">
                      {prompt.category || 'General'}
                    </span>
                    <div className="badges">
                      <span className="badge">{prompt.model || 'AI'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active = false }) => (
  <a
    href="#"
    className={`sidebar-item ${active ? 'active' : ''}`}
  >
    <span>{icon}</span>
    <span>{label}</span>
  </a>
);

const ActionCard = ({ icon, label }) => (
  <a href="#" className="action-card">
    <div className="action-icon">{icon}</div>
    <div className="action-label">{label}</div>
  </a>
);

const PinnedCard = ({ title, category, uses }) => (
  <div className="pinned-card">
    <div style={{ fontWeight: '600', marginBottom: '4px' }}>{title}</div>
    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{category} • Used {uses} times</div>
  </div>
);

export default Dashboard;