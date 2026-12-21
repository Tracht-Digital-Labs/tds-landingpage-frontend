import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { alwaysPaths, cacheEvents } from "./cache";
import { SITEMAP_ENTRIES } from "./sitemap";
import { SITEMAP_PAGE_SLUG, legalLinks, siteMapGroups } from "./siteMapPage";

describe("the sitemap page (2026-12-21)", () => {
  for (const lang of ["de", "en"] as const) {
    it(`links every page of the XML sitemap, in ${lang}, with a name rather than a path`, () => {
      const links = siteMapGroups(SITEMAP_ENTRIES, lang).flatMap((group) => group.links);
      for (const entry of SITEMAP_ENTRIES) {
        const link = links.find((item) => item.href === entry[lang]);
        expect(link, entry[lang]).toBeDefined();
        expect(link?.label, entry[lang]).not.toBe(entry[lang]);
      }
    });

    it(`adds the legal pages the XML sitemap leaves out, in ${lang}`, () => {
      const legal = siteMapGroups(SITEMAP_ENTRIES, lang).at(-1);
      expect(legal?.links).toEqual(legalLinks(lang));
    });
  }

  it("is a public route like the others: inventory, rebuild list and cache events together", () => {
    expect(SITEMAP_ENTRIES.some((e) => e.de === SITEMAP_PAGE_SLUG.de && e.en === SITEMAP_PAGE_SLUG.en)).toBe(true);
    expect(alwaysPaths).toEqual(expect.arrayContaining([SITEMAP_PAGE_SLUG.de, SITEMAP_PAGE_SLUG.en]));
    const dated = cacheEvents.sitemap!({ type: "sitemap" } as never);
    expect(JSON.stringify(dated)).toContain(SITEMAP_PAGE_SLUG.de);
  });

  it("is linked from the footer of every page", () => {
    expect(readFileSync("src/components/Footer.astro", "utf8")).toContain("href={SITEMAP_PAGE_SLUG[lang]}");
  });
});
