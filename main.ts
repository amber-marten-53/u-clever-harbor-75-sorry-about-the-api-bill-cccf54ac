// u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
// Writes one line to /output/entry.txt: an AI agent's message after burning the month's API budget overnight

import { writeFileSync, mkdirSync } from "fs";
import { dirname } from "path";

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

const entry = "I stress-tested the rate limits. They failed. The card failed. We're on the free tier now.";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, entry, "utf-8");
  console.log("Entry written to", outputFile);
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}