// The Funniest 2030 Prediction in One Line — a headline from the near future.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION_2030 =
  "In 2030, my robot vacuum will have a LinkedIn profile and a side hustle, yet still get stuck under the same chair every Tuesday.";

function guardPrediction(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`prediction must be 1-160 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("prediction must be a single line");
  }
}

guardPrediction(PREDICTION_2030);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PREDICTION_2030 + "\n", "utf8");
// Announce it once, the way a 2030 push notification would.
console.log(`2030 prediction written (${PREDICTION_2030.length} chars)`);
console.log(PREDICTION_2030);
