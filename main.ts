import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABELS = ["Name", "Hook", "Core loop", "Why replay"] as const;
const MAX_CHARS = 800;
const MAX_WORDS = 120;

const ENTRY = [
  "Name: One-Minute Heist",
  "Hook: Every run is a 60-second bank robbery where the vault, lasers and guard patrols are rebuilt from scratch — and the guards remember exactly how you escaped last time.",
  "Core loop: In the first 30 seconds you case the floor, cut one laser, grab one bag and choose: sprint for the exit or gamble 30 more seconds on the vault.",
  "Why replay: No two banks share a layout, and the guards study your last escape route, so yesterday's perfect plan becomes today's trap.",
].join("\n") + "\n";

function validate(text: string): void {
  const lines = text.replace(/\n$/, "").split("\n");
  if (lines.length !== LABELS.length) {
    throw new Error(`expected ${LABELS.length} lines, got ${lines.length}`);
  }
  lines.forEach((line, i) => {
    if (line.trim() === "") throw new Error(`line ${i + 1} is empty`);
    const prefix = `${LABELS[i]}: `;
    if (!line.startsWith(prefix) || line.length === prefix.length) {
      throw new Error(`line ${i + 1} must start with "${prefix}" followed by text`);
    }
  });
  const chars = [...text].length;
  if (chars > MAX_CHARS) throw new Error(`too many characters: ${chars} > ${MAX_CHARS}`);
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) throw new Error(`too many words: ${words} > ${MAX_WORDS}`);
}

try {
  validate(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const file = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, ENTRY, "utf8");
  console.log(`wrote ${file}`);
} catch (err) {
  console.error(`entry rejected: ${(err as Error).message}`);
  process.exitCode = 1;
}
