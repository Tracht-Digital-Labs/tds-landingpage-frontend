import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { alwaysPaths } from "./cache";
import { NETWORK_SLUG, getNetworkCopy, isWebLink, normalizeLink } from "./freelancerNetwork";
import { SITEMAP_ENTRIES } from "./sitemap";

describe("the freelancer network page (2026-12-16)", () => {
  it("is one page in both trees, in the sitemap and in the cold rebuild", () => {
    expect(existsSync("src/pages/freelancer-netzwerk.astro")).toBe(true);
    expect(existsSync("src/pages/en/freelancer-network.astro")).toBe(true);
    expect(SITEMAP_ENTRIES.filter((e) => e.de === NETWORK_SLUG.de && e.en === NETWORK_SLUG.en)).toHaveLength(1);
    expect(alwaysPaths).toEqual(expect.arrayContaining([NETWORK_SLUG.de, NETWORK_SLUG.en]));
  });

  it("answers first, says how to delete an entry and states no amount", () => {
    for (const lang of ["de", "en"] as const) {
      const ui = getNetworkCopy(lang);
      expect(ui.answer.length).toBeGreaterThan(80);
      expect(ui.faq).toHaveLength(4);
      expect(ui.faq.some((f) => f.a.includes("kontakt@tracht-digital.de"))).toBe(true);
      const text = [ui.answer, ...ui.steps, ...ui.faq.flatMap((f) => [f.q, f.a])].join(" ");
      expect(text).not.toMatch(/€|EUR|\d+\s*Euro|Stundensatz|Tagessatz|hourly rate|day rate/i);
    }
  });

  it("has the same fields and error keys in both languages", () => {
    const de = getNetworkCopy("de");
    const en = getNetworkCopy("en");
    expect(Object.keys(en.form).sort()).toEqual(Object.keys(de.form).sort());
    expect(Object.keys(en.errors).sort()).toEqual(Object.keys(de.errors).sort());
  });

  it("is covered by the privacy policy, including the resend notification", () => {
    const policy = readFileSync("src/pages/legal/datenschutz.astro", "utf8");
    expect(policy).toContain('id="freelancer-netzwerk"');
    expect(policy).toMatch(/Eintragungen ins Freelancer-Netzwerk nutzen wir Resend/);
  });
});

describe("profile links (the API's rule)", () => {
  it("accepts absolute web links only", () => {
    expect(isWebLink("https://www.linkedin.com/in/erika")).toBe(true);
    expect(isWebLink("http://example.org")).toBe(true);
    expect(isWebLink("linkedin.com/in/erika")).toBe(false);
    expect(isWebLink("javascript:alert(1)")).toBe(false);
    expect(isWebLink("ftp://example.org")).toBe(false);
  });

  it("completes a bare host with https:// and leaves schemes and ports alone", () => {
    expect(normalizeLink(" linkedin.com/in/erika ")).toBe("https://linkedin.com/in/erika");
    expect(normalizeLink("example.org:8080/cv")).toBe("https://example.org:8080/cv");
    expect(normalizeLink("http://example.org")).toBe("http://example.org");
    expect(normalizeLink("javascript:alert(1)")).toBe("javascript:alert(1)");
    expect(normalizeLink("")).toBe("");
  });
});
