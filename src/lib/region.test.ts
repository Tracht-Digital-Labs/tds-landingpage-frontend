import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { REGION_PLACES, REGION_SLUG, areaSentence, getRegionCopy } from "./region";
import { siteConfig } from "./seo";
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

describe("the service area under the contact map (2026-12-15)", () => {
  it("names every town of the one place list as readable text in both languages", () => {
    for (const lang of ["de", "en"] as const) {
      const sentence = areaSentence(lang);
      for (const place of REGION_PLACES) expect(sentence, `${lang}: ${place}`).toContain(place);
      expect(sentence).toMatch(lang === "de" ? /remote in ganz Deutschland\.$/ : /remote across Germany\.$/);
    }
  });

  it("feeds the JSON-LD areaServed from the same list, never a second one", () => {
    expect(siteConfig.areaServed.slice(0, REGION_PLACES.length)).toEqual([...REGION_PLACES]);
    for (const place of siteConfig.areaServed.filter((p) => REGION_PLACES.includes(p as never))) {
      expect(areaSentence("de")).toContain(place);
    }
  });

  it("shows the sentence in the contact card", () => {
    expect(readFileSync("src/components/sections/Contact.astro", "utf8")).toContain("{areaSentence(lang)}");
  });
});
