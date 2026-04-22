import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function LikedPage({ app }) {
  const navigate = useNavigate();

  return (
    <div className="page-shell">
      <Navbar app={app} />
      <div className="container">
        <Sidebar app={app} activePath="/liked" />
        <main className="main-content">
          <h1 className="page-title">Liked Prompts</h1>
          <div className="templates-grid">
            {app.likedPrompts.length === 0 ? (
              <div className="empty-state filled-empty">
                <h3>No liked prompts yet</h3>
                <p>Go to Templates to explore and save your favorites!</p>
                <button className="btn btn-use empty-state-btn" onClick={() => navigate("/templates")}>
                  Explore Templates
                </button>
              </div>
            ) : (
              app.likedPrompts.map((prompt) => (
                <div className="template-card" key={prompt.prompt}>
                  <div className="template-category">{prompt.category}</div>
                  <h3 className="template-title">{prompt.title}</h3>
                  <p className="template-desc">{prompt.desc}</p>
                  <div className="template-actions">
                    <button className="btn btn-like liked" onClick={() => app.removeLiked(prompt.prompt)}>
                      ❤️
                    </button>
                    <button className="btn btn-copy" onClick={() => app.copyText(prompt.prompt)}>
                      📋 Copy
                    </button>
                    <button className="btn btn-use" onClick={() => navigate("/generate", { state: { template: prompt } })}>
                      ✨ Use
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default LikedPage;
