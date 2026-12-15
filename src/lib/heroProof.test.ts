import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { APPROVED_CLIENT_NAMES, GOOGLE_REVIEWS, MIN_REVIEWS_SHOWN, heroProof, proofText } from "./heroProof";
import { REGION_AREAS, regionHref } from "./region";
import { telHref } from "./phone";
import { siteConfig } from "./seo";

describe("the hero's proof line (#8)", () => {
  it("shows only the region while no reviews and no approved client names exist", () => {
    expect(GOOGLE_REVIEWS.count).toBeLessThan(MIN_REVIEWS_SHOWN);
    expect(APPROVED_CLIENT_NAMES).toEqual([]);
    for (const lang of ["de", "en"] as const) {
      const items = heroProof(lang);
      expect(items.map((i) => i.id)).toEqual(["region"]);
      expect(items[0].href).toBe(regionHref(lang));
      expect(items[0].values).toEqual(REGION_AREAS[lang]);
      expect(proofText(items[0])).toBe(`${lang === "de" ? "Vor Ort" : "On site"}: ${REGION_AREAS[lang].join(", ")}`);
    }
  });

  it("shows reviews only from five on, with the rating as given", () => {
    const few = heroProof("de", { reviews: { count: MIN_REVIEWS_SHOWN - 1, rating: 5 }, clients: [] });
    expect(few.some((i) => i.id === "reviews")).toBe(false);
    const enough = heroProof("de", { reviews: { count: 7, rating: 4.9 }, clients: [] });
    expect(enough[0]).toMatchObject({ id: "reviews", href: siteConfig.socials.google });
    expect(proofText(enough[0])).toBe("★ 4,9 aus 7 Google-Bewertungen");
  });

  it("names clients only from the approved list", () => {
    const items = heroProof("en", { reviews: { count: 0, rating: 0 }, clients: ["A GmbH", "B KG"] });
    expect(items.map((i) => i.id)).toEqual(["clients", "region"]);
    expect(proofText(items[0])).toBe("Clients: A GmbH, B KG");
  });
});

describe("calling from the first screen (#8)", () => {
  const hero = readFileSync("src/components/sections/Hero.astro", "utf8");
  const header = readFileSync("src/components/Header.astro", "utf8");

  it("dials the landline from the one contact source, never a typed number", () => {
    expect(telHref(siteConfig.telephone)).toBe("tel:+4941518788264");
    expect(hero).toContain("telHref(siteConfig.telephone)");
    expect(hero).not.toMatch(/tel:\+?\d/);
  });

  it("swaps the second hero button for the call on a phone", () => {
    expect(hero).toMatch(/hero-cta--wide[\s\S]*hero-cta--phone/);
    expect(hero).toMatch(/@media \(max-width: 639px\)[\s\S]*\.hero-cta--wide[\s\S]*display: none/);
  });

  it("keeps the phone number out of the header navigation (2026-12-15, asked for)", () => {
    expect(header).not.toMatch(/tel:|telHref|siteConfig\.telephone|header-phone/);
  });

  it("renders the proof line from data", () => {
    expect(hero).toContain("heroProof(lang)");
  });
});
