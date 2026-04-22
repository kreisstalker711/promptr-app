import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TemplateCard from "../components/TemplateCard";
import { templateFilters, templates } from "../data/templates";

function TemplatesPage({ app }) {
  const navigate = useNavigate();

  const filteredTemplates = useMemo(() => {
    if (app.filters.templateCategory === "all") {
      return templates;
    }
    return templates.filter((template) => template.category === app.filters.templateCategory);
  }, [app.filters.templateCategory]);

  return (
    <div className="page-shell">
      <Navbar app={app} />
      <div className="container">
        <Sidebar app={app} activePath="/templates" />
        <main className="main-content">
          <h1 className="page-title">Prompt Templates</h1>

          <div className="filter-section">
            {templateFilters.map((filter) => (
              <button
                key={filter.value}
                className={`filter-btn${app.filters.templateCategory === filter.value ? " active" : ""}`}
                onClick={() => app.setFilters((current) => ({ ...current, templateCategory: filter.value }))}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="templates-grid">
            {filteredTemplates.map((template) => (
              <TemplateCard
                key={template.title}
                template={template}
                isLiked={app.likedPrompts.some((item) => item.prompt === template.prompt)}
                onToggleLike={(selected) =>
                  app.toggleLike({
                    title: selected.title,
                    desc: selected.desc,
                    category: selected.categoryLabel,
                    prompt: selected.prompt,
                  })
                }
                onCopy={(prompt) => app.copyText(prompt)}
                onUse={(selected) => {
                  app.downloadPrompt(selected.title, selected.prompt);
                  navigate("/generate", { state: { template: selected } });
                }}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default TemplatesPage;
