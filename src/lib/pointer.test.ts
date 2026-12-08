import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { readStylesheet } from "../__tests__/stylesheet";

const css = readStylesheet("global");
const layout = readFileSync(new URL("../layouts/Layout.astro", import.meta.url), "utf8");

describe("the pointer is the system's own (2026-12-08)", () => {
  it("never hides the native pointer", () => {
    expect(css).not.toMatch(/cursor:\s*none/);
  });

  it("draws no cursor and no frame over the page", () => {
    expect(layout).not.toMatch(/tds-cursor|data-cursor-/);
  });

  it("shows the hand over clickable controls, at zero specificity", () => {
    expect(css).toMatch(/:where\(\s*button:not\(:disabled\)[\s\S]*?\)\s*\{\s*cursor: pointer;/);
  });
});
