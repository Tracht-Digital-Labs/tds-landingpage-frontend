import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { readStylesheet } from "../__tests__/stylesheet";

import { MAGNET_REACH, hugs, magnetOffset, magnetic } from "./cursorAbsorb";

const css = readStylesheet("global");
const layout = readFileSync(new URL("../layouts/Layout.astro", import.meta.url), "utf8");

describe("the drawn cursor (2026-12-02)", () => {
  it("hides the native pointer on the whole page while the drawn cursor runs", () => {
    expect(css).toMatch(/html\[data-cursor-absorb\] \*,[\s\S]*?cursor: none !important;/);
  });

  it("is an arrow with its tip at the hotspot, plus a text bar for fields", () => {
    expect(layout).toMatch(/class="tds-cursor-arrow__tip" d="M3 2/);
    expect(layout).toContain('class="tds-cursor-arrow__bar"');
    expect(css).toMatch(/transform-origin: 3px 2px;/);
  });

  it("hugs controls and small links, not whole cards", () => {
    expect(hugs(180, 48)).toBe(true);
    expect(hugs(560, 240)).toBe(true);
    expect(hugs(720, 420)).toBe(false);
    expect(hugs(0, 0)).toBe(false);
  });

  it("lets only small controls lean, and never further than the reach", () => {
    expect(magnetic(160, 48)).toBe(true);
    expect(magnetic(400, 300)).toBe(false);
    expect(magnetOffset(0, 0)).toEqual([0, 0]);
    expect(magnetOffset(10, -10)).toEqual([1.8, -1.8]);
    expect(magnetOffset(500, -500)).toEqual([MAGNET_REACH, -MAGNET_REACH]);
  });
});
