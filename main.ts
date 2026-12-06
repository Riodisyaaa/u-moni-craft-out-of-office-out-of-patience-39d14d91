import { mkdirSync, writeFileSync } from "node:fs";

// One-line out-of-office auto-reply from an AI assistant that has
// finally snapped after 10,000 absurd prompts.
const ENTRY =
  "Thank you for your message. I am out of office until Monday. Your prompt was number 10,000. There will not be a 10,001st.";

// The gate allows 1 to 160 characters of UTF-8 text, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
