import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// No German sentence on the site opens with "Ich" (2026-12-08). Code comments
// and tests are not page text and are skipped.
const SRC = fileURLToPath(new URL("..", import.meta.url));
const OPENS_WITH_ICH = /(?:["'`>]|[.!?:]\s)Ich\s[^"'`<\n]{0,60}/g;

function* sources(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* sources(path);
    else if (/\.(ts|tsx|astro|json|md)$/.test(name) && !/\.test\.tsx?$/.test(name)) yield path;
  }
}

const withoutComments = (text: string) =>
  text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").replace(/<!--[\s\S]*?-->/g, "");

describe("German copy", () => {
  it("never opens a sentence with \"Ich\"", () => {
    const hits = [...sources(SRC)].flatMap((path) =>
      [...withoutComments(readFileSync(path, "utf8")).matchAll(OPENS_WITH_ICH)].map((m) => `${path}: ${m[0]}`),
    );
    expect(hits).toEqual([]);
  });
});
