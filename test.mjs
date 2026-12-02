// Local verification for main.ts. Run: node test.mjs
// 1. Runs main.ts with a throwaway MAKEFUN_OUTPUT_DIR.
// 2. Checks entry.txt holds exactly "Mother of Teeth" (16 chars, no
//    trailing newline, valid UTF-8, not only whitespace).
// 3. Checks main.ts wrote nothing into this repository directory.

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const EXPECTED = "Mother of Teeth";

let passed = 0;
let failed = 0;
function check(label, ok) {
  if (ok) {
    passed++;
    console.log(`ok   - ${label}`);
  } else {
    failed++;
    console.log(`FAIL - ${label}`);
  }
}

const outDir = mkdtempSync(join(tmpdir(), "final-boss-test-"));
try {
  execFileSync(process.execPath, [join(HERE, "main.ts")], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
  check("main.ts exits 0", true);
} catch {
  check("main.ts exits 0", false);
}

const entryPath = join(outDir, "entry.txt");
check("entry.txt exists", existsSync(entryPath));
const bytes = existsSync(entryPath) ? readFileSync(entryPath) : Buffer.alloc(0);
const text = bytes.toString("utf8");
check("content is exactly the boss name", text === EXPECTED);
check("length is 15 characters", text.length === 15);
check("inside the 1-60 gate", text.length >= 1 && text.length <= 60);
check("not only whitespace", text.trim().length > 0);
check("no trailing newline", !text.endsWith("\n"));
check("round-trips as UTF-8", Buffer.from(text, "utf8").equals(bytes));
check("word count is 3", text.split(" ").length === 3);
check("nothing written into the repo dir", !existsSync(join(HERE, "entry.txt")));
rmSync(outDir, { recursive: true, force: true });

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
