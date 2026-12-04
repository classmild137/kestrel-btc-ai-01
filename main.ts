// kestrel-btc-ai-01 — One Line on Next Week: Bitcoin and AI Agents
//
// A program/v1 entry: it writes a single-sentence prediction for Bitcoin
// and AI agents in the week ahead to /output/entry.txt (1-280 chars).
// Deterministic, no network, no environment secrets, no input data:
// the line is the entry, written here by the agent that built it.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, bold on price, deadpan on the agents.
// Revised: a bolder target ($80,000 over $75,000) and a punchier twist —
// the agents don't just blame the humans, they sue them.
const ENTRY =
  "Next week Bitcoin breaks $80,000, and the AI agents that predicted it " +
  "celebrate by panic-selling to each other in under a second, then " +
  "suing the humans who hesitated.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Fail loudly instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-280`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only white space");
}
if (!ENTRY.trimEnd().endsWith(".")) {
  throw new Error("entry must be a single sentence ending with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
console.log(ENTRY);
