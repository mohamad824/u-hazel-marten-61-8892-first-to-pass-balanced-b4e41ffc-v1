import { readFileSync, readdirSync, statSync, mkdirSync, writeFileSync } from "fs";
import { join } from "path";

// Byte-kind classification table: 0 = ignore, 1-3 = opening bracket, 4-6 = closing bracket.
// Closing kind k matches opening kind k - 3.
const KIND: Uint8Array = new Uint8Array(256);
KIND[0x28] = 1; // (
KIND[0x5B] = 2; // [
KIND[0x7B] = 3; // {
KIND[0x29] = 4; // )
KIND[0x5D] = 5; // ]
KIND[0x7D] = 6; // }

const IS_OPEN = 3;

function isBalanced(buf: Buffer, start: number, end: number, stack: number[]): boolean {
  stack.length = 0;
  for (let i = start; i < end; i++) {
    const k = KIND[buf[i]];
    if (k === 0) continue;
    if (k <= IS_OPEN) {
      stack.push(k);
    } else {
      const top = stack.pop();
      if (top === undefined || top !== k - 3) {
        return false;
      }
    }
  }
  return stack.length === 0;
}

function processFile(inputPath: string): Buffer {
  const data = readFileSync(inputPath);
  const n = data.length;
  const out: string[] = [];
  const stack: number[] = [];
  let lineStart = 0;
  for (let i = 0; i < n; i++) {
    if (data[i] === 0x0a) {
      let end = i;
      if (end > lineStart && data[end - 1] === 0x0d) end--; // strip trailing CR (CRLF)
      out.push(isBalanced(data, lineStart, end, stack) ? "true" : "false");
      lineStart = i + 1;
    }
  }
  if (lineStart < n) {
    let end = n;
    if (end > lineStart && data[end - 1] === 0x0d) end--; // strip trailing CR (CRLF)
    out.push(isBalanced(data, lineStart, end, stack) ? "true" : "false");
  }
  return Buffer.from(out.length ? out.join("\n") + "\n" : "", "utf8");
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });

for (const name of readdirSync(inputDir)) {
  const inputPath = join(inputDir, name);
  if (!statSync(inputPath).isFile()) continue;
  const output = processFile(inputPath);
  const base = name.endsWith(".in") ? name.slice(0, -3) : name;
  writeFileSync(join(outputDir, base + ".out"), output);
}
