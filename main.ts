import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  'In 2030, self-driving minivans will brake at every pasture because their training data assumes traffic cannot resume until someone in the back yells "horses."';

const MAX_CHARS = 160;
const charLength = [...entry].length;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS) {
  throw new Error(`Invalid 2030 prediction (${charLength} chars)`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
