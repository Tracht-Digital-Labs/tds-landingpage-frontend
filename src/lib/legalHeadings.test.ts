import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const src = (path: string) => readFileSync(join(__dirname, "..", path), "utf8");
const h1Class = (source: string) => source.match(/<h1\s+class="([^"]+)"/)?.[1] ?? "";

describe("legal page headings", () => {
  // "Datenschutzerklärung" and "Geschäftsbedingungen" are single words that
  // do not fit a 375px column at text-4xl; the Datenschutz page scrolled
  // sideways by 27px until 2026-11-30.
  it.each(["pages/legal/datenschutz.astro", "components/LegalDocPage.astro"])(
    "%s starts at text-3xl and may hyphenate",
    (path) => {
      const cls = h1Class(src(path));
      expect(cls).toMatch(/(^|\s)text-3xl\s/);
      expect(cls).toContain("hyphens-auto");
    },
  );
});
