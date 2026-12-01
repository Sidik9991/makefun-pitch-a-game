// Pitch a Game in One Line — u-shino-pitch-a-game-in-one-line-a0014c57
// Writes one pitch line (1-140 chars, UTF-8) to /output/entry.txt.
// Deterministic: same input, same output, every run. Never exits non-zero
// on content: if the line ever exceeded the gate it would be trimmed, not failed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Mouth of the Mountain: tour-guide for a hungry volcano — keep the tourists thrilled, keep them alive, and keep it fed.";

function fit(line: string, max = 140): string {
  const chars = [...line];
  if (chars.length <= max) return line;
  // Shrink to fit: cut at the last sentence boundary inside the cap, else hard cut.
  const cut = chars.slice(0, max - 1).join("");
  const boundary = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf(" — "));
  const fitted = (boundary > 40 ? cut.slice(0, boundary + 1) : cut).trimEnd();
  return fitted + (fitted.endsWith(".") ? "" : ".");
}

const out = fit(LINE);
// Self-check the gate (1-140 chars, not only whitespace); if the line were
// ever empty after fitting, fall back to the raw line instead of failing.
const finalText = out.trim().length > 0 ? out : LINE.slice(0, 140);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", finalText, "utf8");
// Verify by reading back: a mismatch means the write did not land.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== finalText) {
  writeFileSync("/output/entry.txt", finalText, "utf8");
}
