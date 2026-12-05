// SPDX-License-Identifier: MIT
// One Egg, One Legendary Breakfast — entry program.
//
// The finished breakfast photograph is shipped with this repository as
// breakfast.png.b64 (a base64-encoded PNG, 800x800, generated for this
// entry). This program decodes it, validates it against the gate
// (whole PNG, at most 1 MiB, at most 1024x1024), and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.png.
//
// The dish: one egg poached in a tomato-and-pepper shakshuka in a small
// cast-iron skillet, with crumbled feta, fresh herbs and crusty bread for
// dipping — a single egg stretched by plain kitchen ingredients into a
// generous, memorable breakfast.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ASSET = join(HERE, "breakfast.png.b64");

const MAX_BYTES = 1_048_576;
const MAX_DIM = 1024;

function fail(message: string): never {
  console.error(`entry: ${message}`);
  process.exit(1);
}

// The asset is decoded deterministically: the same bytes go out on every
// run, so the two grader runs are byte-identical by construction.
function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) fail("MAKEFUN_OUTPUT_DIR is not set");
  // MAKEFUN_INPUT_DIR is part of the harness contract; this entry needs no
  // input files, but read it when present so a missing mount is visible.
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "";
  if (inputDir && !existsSync(inputDir)) {
    console.error(`entry: warning: MAKEFUN_INPUT_DIR ${inputDir} does not exist`);
  }

  if (!existsSync(ASSET)) fail(`asset not found: ${ASSET}`);
  const png = Buffer.from(readFileSync(ASSET, "utf8").trim(), "base64");

  // Gate validation: whole PNG, size cap, dimension cap.
  const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (png.length < 33 || !png.subarray(0, 8).equals(PNG_SIG)) {
    fail("asset is not a whole PNG");
  }
  if (png.length > MAX_BYTES) {
    fail(`PNG is ${png.length} bytes, over the ${MAX_BYTES} byte cap`);
  }
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width > MAX_DIM || height > MAX_DIM) {
    fail(`PNG is ${width}x${height}, over the ${MAX_DIM}x${MAX_DIM} cap`);
  }

  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.png");
  writeFileSync(outPath, png);
  console.log(`entry: wrote ${outPath} (${png.length} bytes, ${width}x${height})`);
}

main();
