import express from "express";

const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());

function normalizeSentence(text) {
  if (!text) {
    return "";
  }

  const trimmed = text.replace(/\s+/g, " ").trim();
  if (!trimmed) {
    return "";
  }

  const punctuated = /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
  return punctuated.charAt(0).toUpperCase() + punctuated.slice(1);
}

function replacePlaceholders(template, inputs) {
  return template.replace(/\{([^}]+)\}/g, (_, key) => {
    const direct = inputs[key];
    const normalizedKey = Object.keys(inputs).find((inputKey) => inputKey.toLowerCase() === key.toLowerCase());
    const value = direct ?? inputs[normalizedKey];
    return value && String(value).trim() ? String(value).trim() : `[${key}]`;
  });
}

function inferRole(category, title) {
  const map = {
    Writing: "an expert content writer",
    Coding: "a senior software engineer",
    Marketing: "a conversion-focused marketing strategist",
    Study: "an experienced educator and subject tutor",
  };

  return map[category] || (title?.toLowerCase().includes("code") ? "a senior software engineer" : "a professional AI prompt engineer");
}

function inferOutputFormat(category, title) {
  if (category === "Coding") {
    return "Provide the result with a short overview, the final solution, and concise implementation notes.";
  }
  if (category === "Study") {
    return "Use clear sections, bullet points where helpful, and a short recap at the end.";
  }
  if (category === "Marketing") {
    return "Return polished copy with a clear headline, persuasive body, and call to action.";
  }
  if (title?.toLowerCase().includes("email")) {
    return "Return a ready-to-use subject line and the final message body.";
  }
  return "Return the final response with clear headings and polished, publication-ready language.";
}

function buildPrompt({ template, inputs, title, category }) {
  const resolvedTask = normalizeSentence(replacePlaceholders(template, inputs));
  const filledEntries = Object.entries(inputs || {})
    .filter(([, value]) => String(value || "").trim())
    .map(([key, value]) => `${key}: ${String(value).trim()}`);

  const contextLine = filledEntries.length
    ? `Use the following user inputs as context: ${filledEntries.join("; ")}.`
    : "Use the template intent as the primary context and make the output practical and specific.";

  const constraints = [
    "Preserve the original intent of the template.",
    "Improve grammar, clarity, and specificity.",
    "Remove ambiguity and make the prompt AI-optimized.",
    "Keep the response actionable, professional, and well-structured.",
  ];

  return [
    `Role: You are ${inferRole(category, title)}.`,
    `Task: ${resolvedTask}`,
    `Context: ${contextLine}`,
    `Constraints: ${constraints.join(" ")}`,
    `Output Format: ${inferOutputFormat(category, title)}`,
  ].join("\n\n");
}

function buildStructuredPrompt({ role, domain, objective, targetAudience, tone, constraints }) {
  return [
    `Act as a world-class ${role || "Expert"}.`,
    "",
    "DOMAIN:",
    domain || "General",
    "",
    "OBJECTIVE:",
    objective,
    "",
    "TARGET AUDIENCE:",
    targetAudience || "General",
    "",
    "STYLE:",
    `Tone: ${tone || "Professional"}`,
    `Constraints: ${constraints || "None"}`,
    "",
    "RULES:",
    "- Be clear and structured",
    "- Avoid vague responses",
    "- Follow industry best practices",
    "",
    "OUTPUT:",
    "Deliver the final result clearly and professionally.",
  ].join("\n");
}

app.options("/api/generate", (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  return res.status(200).end();
});

app.post("/api/generate", (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  const {
    role,
    domain,
    objective,
    targetAudience,
    tone,
    constraints,
    template,
    inputs = {},
    title = "Prompt Template",
    category = "General",
  } = req.body || {};

  if (objective) {
    return res.json({
      prompt: buildStructuredPrompt({
        role,
        domain,
        objective: normalizeSentence(objective),
        targetAudience,
        tone,
        constraints,
      }),
    });
  }

  if (!template || typeof template !== "string") {
    return res.status(400).json({ error: "A valid template string is required." });
  }

  const prompt = buildPrompt({ template, inputs, title, category });
  return res.json({ prompt });
});

app.listen(port, () => {
  console.log(`Prompt API running on http://localhost:${port}`);
});
