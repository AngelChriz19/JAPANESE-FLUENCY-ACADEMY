// FREE BUILD: live AI features (for words/kanji/grammar not yet converted to fixed
// examples) are disabled so the app works immediately with no backend server and no
// Anthropic API key required. The 140 N5 words that have been converted to fixed
// 4-register examples work fully offline already — this only affects the remainder.
export async function callClaude() {
  throw new Error(
    "Live AI examples aren't available in this build yet for this word. Many N5 words already have fixed example sentences built in — check the Word tab."
  );
}

// Strips markdown code fences and parses the model's JSON reply.
export function parseClaudeJson(text) {
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}
