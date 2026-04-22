function TemplateCard({ template, isLiked, onToggleLike, onCopy, onUse, useLabel = "✨ Use" }) {
  return (
    <div className="template-card" data-category={template.category}>
      <div className="template-category">{template.categoryLabel || template.category}</div>
      <h3 className="template-title">{template.title}</h3>
      <p className="template-desc">{template.desc}</p>
      <div className="template-actions">
        <button className={`btn btn-like${isLiked ? " liked" : ""}`} onClick={() => onToggleLike(template)}>
          {isLiked ? "❤️" : "♡"}
        </button>
        <button className="btn btn-copy" onClick={() => onCopy(template.prompt)}>
          📋 Copy
        </button>
        <button className="btn btn-use" onClick={() => onUse(template)}>
          {useLabel}
        </button>
      </div>
    </div>
  );
}

export default TemplateCard;
