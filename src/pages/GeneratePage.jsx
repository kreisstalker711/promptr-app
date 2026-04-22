import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { templates } from "../data/templates";

function extractPlaceholders(prompt) {
  const matches = [...prompt.matchAll(/\{([^}]+)\}/g)];
  return [...new Set(matches.map((match) => match[1]))];
}

function GeneratePage({ app }) {
  const location = useLocation();
  const selectedFromState = location.state?.template;
  const [selectedTitle, setSelectedTitle] = useState(selectedFromState?.title || templates[0].title);
  const selectedTemplate = useMemo(
    () => templates.find((template) => template.title === selectedTitle) || templates[0],
    [selectedTitle],
  );
  const placeholders = useMemo(() => extractPlaceholders(selectedTemplate.prompt), [selectedTemplate.prompt]);
  const [inputs, setInputs] = useState(() =>
    placeholders.reduce((accumulator, key) => ({ ...accumulator, [key]: "" }), {}),
  );
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [requestState, setRequestState] = useState({ loading: false, error: "" });

  const syncInputsForTemplate = (template) => {
    const nextKeys = extractPlaceholders(template.prompt);
    setInputs(nextKeys.reduce((accumulator, key) => ({ ...accumulator, [key]: "" }), {}));
  };

  const handleTemplateChange = (event) => {
    const nextTemplate = templates.find((template) => template.title === event.target.value) || templates[0];
    setSelectedTitle(nextTemplate.title);
    syncInputsForTemplate(nextTemplate);
    setGeneratedPrompt("");
    setRequestState({ loading: false, error: "" });
  };

  const handleGenerate = async () => {
    setRequestState({ loading: true, error: "" });
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          template: selectedTemplate.prompt,
          inputs,
          title: selectedTemplate.title,
          category: selectedTemplate.categoryLabel,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "Unable to generate prompt.");
      }

      setGeneratedPrompt(payload.prompt);
      app.saveGeneratedPrompt({
        title: selectedTemplate.title,
        desc: payload.prompt,
        category: selectedTemplate.categoryLabel,
        model: "Prompt AI",
        prompt: payload.prompt,
        date: new Date().toISOString(),
      });
      app.showToast("Professional prompt generated!");
    } catch (error) {
      setRequestState({ loading: false, error: error.message || "Unable to generate prompt." });
      return;
    }

    setRequestState({ loading: false, error: "" });
  };

  return (
    <div className="page-shell">
      <Navbar app={app} />
      <div className="container">
        <Sidebar app={app} activePath="/generate" />
        <main className="main-content">
          <h1 className="page-title">Generate Prompt</h1>

          <div className="generate-layout">
            <section className="generate-panel">
              <div className="input-group">
                <label htmlFor="templateSelect">Template</label>
                <select id="templateSelect" className="search-input filter-select full-width" value={selectedTitle} onChange={handleTemplateChange}>
                  {templates.map((template) => (
                    <option key={template.title} value={template.title}>
                      {template.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="template-preview">
                <div className="template-category">{selectedTemplate.categoryLabel}</div>
                <h3 className="template-title">{selectedTemplate.title}</h3>
                <p className="template-desc">{selectedTemplate.prompt}</p>
              </div>

              {placeholders.length > 0 ? (
                placeholders.map((key) => (
                  <div className="input-group" key={key}>
                    <label htmlFor={key}>{key}</label>
                    <input
                      id={key}
                      value={inputs[key] || ""}
                      onChange={(event) => setInputs((current) => ({ ...current, [key]: event.target.value }))}
                      placeholder={`Enter ${key}`}
                    />
                  </div>
                ))
              ) : (
                <div className="tip-card">
                  <div className="tip-header">ℹ️ Ready to optimize</div>
                  <p className="tip-text">This template does not require placeholders. Generate it directly for a professionally structured prompt.</p>
                </div>
              )}

              <button className="login-btn" onClick={handleGenerate} disabled={requestState.loading}>
                {requestState.loading ? "Generating..." : "Generate Professional Prompt"}
              </button>

              {requestState.error && <div className="api-error">{requestState.error}</div>}
            </section>

            <section className="generate-panel">
              <div className="graph-header">
                <span className="graph-title">Generated Prompt</span>
                {generatedPrompt && (
                  <div className="result-actions">
                    <button className="btn btn-copy" onClick={() => app.copyText(generatedPrompt)}>
                      📋 Copy
                    </button>
                    <button className="btn btn-use" onClick={() => app.downloadPrompt(selectedTemplate.title, generatedPrompt)}>
                      ⬇ Download
                    </button>
                  </div>
                )}
              </div>

              <div className="generated-output">
                {generatedPrompt || "Your professionally refined prompt will appear here."}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default GeneratePage;
