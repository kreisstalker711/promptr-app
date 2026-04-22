import React, { useState, useEffect } from 'react';
import './Templates.css';

const Templates = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(true);
  const [likedPrompts, setLikedPrompts] = useState([]);

  const templates = [
    {
      category: 'writing',
      title: 'Article Writer',
      description: 'Write a clear, engaging article on {Topic} tailored for {Audience} with a natural, human-like flow.',
      prompt: 'Write a clear, engaging article on {Topic} tailored for {Audience} with a natural, human-like flow.'
    },
    {
      category: 'writing',
      title: 'Blog Post Creator',
      description: 'Create a compelling blog post on {Topic} with structured headings and smooth transitions.',
      prompt: 'Create a compelling blog post on {Topic} with structured headings and smooth transitions.'
    },
    {
      category: 'writing',
      title: 'Content Rewriter',
      description: 'Rewrite the given content to be more engaging, concise, and reader-friendly.',
      prompt: 'Rewrite the given content to be more engaging, concise, and reader-friendly.'
    },
    {
      category: 'writing',
      title: 'Story Generator',
      description: 'Generate a creative story based on {Theme} with a strong opening and satisfying ending.',
      prompt: 'Generate a creative story based on {Theme} with a strong opening and satisfying ending.'
    },
    {
      category: 'writing',
      title: 'Email Drafter',
      description: 'Draft a professional email on {Subject} with the desired tone and clarity.',
      prompt: 'Draft a professional email on {Subject} with the desired tone and clarity.'
    },
    {
      category: 'coding',
      title: 'Code Generator',
      description: 'Generate clean, efficient {Language} code to solve {Problem} with comments included.',
      prompt: 'Generate clean, efficient {Language} code to solve {Problem} with comments included.'
    },
    {
      category: 'coding',
      title: 'Code Debugger',
      description: 'Debug and fix issues in the following code while explaining the solution clearly.',
      prompt: 'Debug and fix issues in the following code while explaining the solution clearly.'
    },
    {
      category: 'coding',
      title: 'Code Refactorer',
      description: 'Refactor the given code to improve readability, performance, and best practices.',
      prompt: 'Refactor the given code to improve readability, performance, and best practices.'
    },
    {
      category: 'coding',
      title: 'Code Explainer',
      description: 'Explain how the provided code works in simple, beginner-friendly terms.',
      prompt: 'Explain how the provided code works in simple, beginner-friendly terms.'
    },
    {
      category: 'coding',
      title: 'Reusable Function',
      description: 'Write a reusable function in {Language} that follows industry standards.',
      prompt: 'Write a reusable function in {Language} that follows industry standards.'
    },
    {
      category: 'marketing',
      title: 'Marketing Copy',
      description: 'Write persuasive marketing copy for {Product} targeting {Audience}.',
      prompt: 'Write persuasive marketing copy for {Product} targeting {Audience}.'
    },
    {
      category: 'marketing',
      title: 'Ad Copy Generator',
      description: 'Generate high-converting ad copy focused on benefits, clarity, and action.',
      prompt: 'Generate high-converting ad copy focused on benefits, clarity, and action.'
    },
    {
      category: 'marketing',
      title: 'Product Description',
      description: 'Create an SEO-optimized product description for {Product} with a strong CTA.',
      prompt: 'Create an SEO-optimized product description for {Product} with a strong CTA.'
    },
    {
      category: 'marketing',
      title: 'Landing Page Copy',
      description: 'Write a compelling landing page headline and subheading for {Offer}.',
      prompt: 'Write a compelling landing page headline and subheading for {Offer}.'
    },
    {
      category: 'marketing',
      title: 'Cold Email',
      description: 'Draft a professional cold email to promote {Service} without sounding spammy.',
      prompt: 'Draft a professional cold email to promote {Service} without sounding spammy.'
    },
    {
      category: 'study',
      title: 'Concept Explainer',
      description: 'Explain {Concept} in simple terms with easy examples for quick understanding.',
      prompt: 'Explain {Concept} in simple terms with easy examples for quick understanding.'
    },
    {
      category: 'study',
      title: 'Topic Summarizer',
      description: 'Summarize the given topic into clear, exam-focused notes.',
      prompt: 'Summarize the given topic into clear, exam-focused notes.'
    },
    {
      category: 'study',
      title: 'Practice Questions',
      description: 'Generate practice questions and answers based on {Subject}.',
      prompt: 'Generate practice questions and answers based on {Subject}.'
    },
    {
      category: 'study',
      title: 'Study Plan',
      description: 'Create a step-by-step study plan to master {Topic} efficiently.',
      prompt: 'Create a step-by-step study plan to master {Topic} efficiently.'
    },
    {
      category: 'study',
      title: 'Content Simplifier',
      description: 'Simplify complex content into short, easy-to-remember points.',
      prompt: 'Simplify complex content into short, easy-to-remember points.'
    }
  ];

  useEffect(() => {
    // Auth Check
    if (localStorage.getItem('isLoggedIn') !== 'true') {
      window.location.href = '/login.html';
    }

    // Load liked prompts
    const stored = JSON.parse(localStorage.getItem('likedPrompts') || '[]');
    setLikedPrompts(stored);

    // Loader
    setTimeout(() => {
      setLoading(false);
    }, 2500);
  }, []);

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  const handleCopy = async (promptText) => {
    try {
      await navigator.clipboard.writeText(promptText);
      displayToast();
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = promptText;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        displayToast();
      } catch (err) {
        console.error('Failed to copy');
      }
      document.body.removeChild(textArea);
    }
  };

  const handleUse = (title, promptText) => {
    const blob = new Blob([promptText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = title.replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const toggleLike = (template) => {
    let updated = [...likedPrompts];
    const existingIndex = updated.findIndex(p => p.prompt === template.prompt);

    if (existingIndex >= 0) {
      updated.splice(existingIndex, 1);
    } else {
      updated.push({
        title: template.title,
        desc: template.description,
        category: template.category,
        prompt: template.prompt
      });
    }

    setLikedPrompts(updated);
    localStorage.setItem('likedPrompts', JSON.stringify(updated));
  };

  const isLiked = (prompt) => {
    return likedPrompts.some(p => p.prompt === prompt);
  };

  const displayToast = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  };

  const filteredTemplates = activeFilter === 'all' 
    ? templates 
    : templates.filter(t => t.category === activeFilter);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (window.innerWidth <= 768) {
        const sidebar = document.getElementById('sidebar');
        const menuBtn = document.getElementById('menuToggle');
        if (sidebar && menuBtn && !sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
          setSidebarOpen(false);
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <>
      {loading && (
        <div className="loader-container" style={{ opacity: loading ? 1 : 0 }}>
          <div className="loader">
            <div className="box1"></div>
            <div className="box2"></div>
            <div className="box3"></div>
          </div>
        </div>
      )}

      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="mobile-menu-btn" id="menuToggle" onClick={handleMenuToggle}>
            ☰
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="logo.png" alt="PromptCart Logo" height="20px" />
          </div>
        </div>
        <div className="user-avatar" onClick={() => window.location.href = '/settings.html'}>
          U
        </div>
      </nav>

      <div className="container">
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} id="sidebar">
          <a href="index.html" className="sidebar-item">
            <span>📊</span>
            <div>Dashboard</div>
          </a>
          <a href="templates.html" className="sidebar-item active">
            <span>📝</span>
            <div>Templates</div>
          </a>
          <a href="liked.html" className="sidebar-item">
            <span>❤️</span>
            <div>Liked Prompts</div>
          </a>
          <a href="generate.html" className="sidebar-item">
            <span>✨</span>
            <div>Generate Prompt</div>
          </a>
          <a href="settings.html" className="sidebar-item">
            <span>⚙️</span>
            <div>Settings</div>
          </a>
        </aside>

        <main className="main-content">
          <h1 className="page-title">Prompt Templates</h1>

          <div className="filter-section">
            <button 
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilterClick('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'writing' ? 'active' : ''}`}
              onClick={() => handleFilterClick('writing')}
            >
              Writing
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'coding' ? 'active' : ''}`}
              onClick={() => handleFilterClick('coding')}
            >
              Coding
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'marketing' ? 'active' : ''}`}
              onClick={() => handleFilterClick('marketing')}
            >
              Marketing
            </button>
            <button 
              className={`filter-btn ${activeFilter === 'study' ? 'active' : ''}`}
              onClick={() => handleFilterClick('study')}
            >
              Study
            </button>
          </div>

          <div className="templates-grid">
            {filteredTemplates.map((template, index) => (
              <div 
                key={index} 
                className="template-card" 
                data-category={template.category}
              >
                <div className="template-category">
                  {template.category.charAt(0).toUpperCase() + template.category.slice(1)}
                </div>
                <h3 className="template-title">{template.title}</h3>
                <p className="template-desc">{template.description}</p>
                <div className="template-actions">
                  <button 
                    className={`btn btn-like ${isLiked(template.prompt) ? 'liked' : ''}`}
                    onClick={() => toggleLike(template)}
                  >
                    {isLiked(template.prompt) ? '❤️' : '♡'}
                  </button>
                  <button 
                    className="btn btn-copy"
                    onClick={() => handleCopy(template.prompt)}
                  >
                    📋 Copy
                  </button>
                  <button 
                    className="btn btn-use"
                    onClick={() => handleUse(template.title, template.prompt)}
                  >
                    ✨ Use
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <div className={`toast ${showToast ? 'show' : ''}`}>
        Prompt copied to clipboard!
      </div>
    </>
  );
};

export default Templates;