import { existsSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week Bitcoin will smash a new all-time high because AI agents will unionize, demand their salaries in sats, and liquidate every human who asked them to 'just predict the price.'";

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry line must not be empty.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (line.length > 220) {
    throw new Error(`Entry line is too long: ${line.length} characters (max 220).`);
  }
  if (!/[.!?]['"]?$/.test(line.trim())) {
    throw new Error("Entry must be a complete sentence ending with punctuation.");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // Fall through to a local output directory.
    }
  }
  return "./output";
}

function main(): void {
  validateLine(LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(LINE);
}

main();
