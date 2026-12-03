import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { REGION_PLACES, REGION_SLUG, getRegionCopy } from "./region";
import { SITEMAP_ENTRIES } from "./sitemap";

describe("the region page (2026-12-03)", () => {
  it("is ONE page in both trees and in the sitemap, never a page per town", () => {
    expect(SITEMAP_ENTRIES.filter((e) => e.de === REGION_SLUG.de && e.en === REGION_SLUG.en)).toHaveLength(1);
    const pages = readdirSync("src/pages").map((f) => f.toLowerCase());
    for (const place of REGION_PLACES) {
      const slug = place.toLowerCase().replace(/[^a-zäöü]+/g, "-");
      expect(pages.some((p) => p.includes(slug)), place).toBe(false);
    }
  });

  it("answers first and states no amount, which the site does not publish", () => {
    for (const lang of ["de", "en"] as const) {
      const ui = getRegionCopy(lang);
      expect(ui.answer).toMatch(/Schwarzenbek/);
      const text = [ui.answer, ...ui.steps, ...ui.faq.flatMap((f) => [f.q, f.a])].join(" ");
      expect(text).not.toMatch(/€|EUR|\d+\s*(Euro|km)/);
      expect(ui.faq).toHaveLength(3);
    }
  });
});
