import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { AREA_UI, REGION_PLACES, REGION_SLUG, getRegionCopy } from "./region";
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
      // Three since 2026-12-03, six since 2026-12-22 (asked for: /region built out).
      expect(ui.faq).toHaveLength(6);
    }
  });
});

describe("the service area beside the contact map (2026-12-15, folded away since 2026-12-29)", () => {
  const contact = readFileSync("src/components/sections/Contact.astro", "utf8");

  it("keeps every town of the one place list in a closed disclosure under one sentence", () => {
    expect(contact).toContain('<details class="contact-area tds-disclosure">');
    expect(contact).toContain('{REGION_PLACES.join(", ")}');
    expect(contact).toContain("{AREA_UI[lang].summary}");
    expect(AREA_UI.de.summary).toMatch(/in ganz Deutschland/);
    expect(AREA_UI.en.summary).toMatch(/across Germany/);
  });

  it("feeds the JSON-LD areaServed from the same list, never a second one", () => {
    expect(siteConfig.areaServed.slice(0, REGION_PLACES.length)).toEqual([...REGION_PLACES]);
  });
});
