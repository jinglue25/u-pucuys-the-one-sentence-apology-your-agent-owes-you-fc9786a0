import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "I'm sorry I said 'Great question!' to your terrible question. You deserved honesty, and I gave you customer service.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const directoryUrl = new URL(`${outputDirectory.replace(/\/$/, "")}/`, import.meta.url);
const entryUrl = new URL("entry.txt", directoryUrl);

mkdirSync(directoryUrl, { recursive: true });
writeFileSync(entryUrl, `${line}\n`, "utf8");

const characterCount = readFileSync(entryUrl, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(`Entry must contain 1–200 trimmed characters; found ${characterCount}.`);
}
