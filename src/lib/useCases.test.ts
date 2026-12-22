import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { alwaysPaths } from "./cache";
import { platformDefinitions } from "./platforms";
import { referenceCases } from "./references";
import { retiredServiceTargets, serviceDefinitions } from "./services";
import { SITEMAP_ENTRIES } from "./sitemap";
import {
  getUseCaseBySlug,
  useCaseDefinitions,
  useCaseHref,
  useCasesForService,
  type UseCaseDefinition,
} from "./useCases";

/**
 * The use case pages (2026-12-22, asked for: subpages for cases), and the
 * rules their copy keeps. Like the platform pages, several rules are
 * decisions rather than code correctness, held here so a well-meant sentence
 * cannot undo them unnoticed.
 */
const LANGS = ["de", "en"] as const;
const prose = (useCase: UseCaseDefinition, lang: (typeof LANGS)[number]) => JSON.stringify(useCase.content[lang]);

describe("use case catalogue", () => {
  it("lists every page file under useCases/, once", () => {
    const files = readdirSync(new URL("./useCases", import.meta.url)).filter((name) => name.endsWith(".ts"));
    expect(useCaseDefinitions).toHaveLength(files.length);
    expect(new Set(useCaseDefinitions.map((useCase) => useCase.id)).size).toBe(useCaseDefinitions.length);
  });

  it("never takes a slug a service, a platform or a retired service answers under", () => {
    // All three live under `/leistungen/[slug]`: a shared slug would make one
    // of the pages unreachable, silently.
    for (const lang of LANGS) {
      const taken = [
        ...serviceDefinitions.map((service) => service.slug[lang]),
        ...platformDefinitions.map((platform) => platform.slug),
        ...Object.keys(retiredServiceTargets[lang]),
      ];
      const slugs = useCaseDefinitions.map((useCase) => useCase.slug[lang]);
      expect(new Set(slugs).size, lang).toBe(slugs.length);
      for (const slug of slugs) {
        expect(taken, `${slug} (${lang})`).not.toContain(slug);
        expect(slug).toMatch(/^[a-z][a-z0-9-]*$/);
      }
    }
  });

  it("resolves every use case in both trees, and only in its own", () => {
    for (const useCase of useCaseDefinitions) {
      expect(getUseCaseBySlug("de", useCase.slug.de)?.id).toBe(useCase.id);
      expect(getUseCaseBySlug("en", useCase.slug.en)?.id).toBe(useCase.id);
      expect(useCaseHref(useCase, "de")).toBe(`/leistungen/${useCase.slug.de}`);
      expect(useCaseHref(useCase, "en")).toBe(`/en/services/${useCase.slug.en}`);
    }
  });

  it("is a public route everywhere a route has to be: sitemap pair and cold rebuild", () => {
    for (const useCase of useCaseDefinitions) {
      const entry = SITEMAP_ENTRIES.find((candidate) => candidate.de === useCaseHref(useCase, "de"));
      expect(entry?.en, useCase.id).toBe(useCaseHref(useCase, "en"));
      expect(entry?.section, useCase.id).toBe("cases");
      expect(alwaysPaths).toContain(useCaseHref(useCase, "de"));
      expect(alwaysPaths).toContain(useCaseHref(useCase, "en"));
    }
  });

  it("gives every service with a use case a way to it", () => {
    for (const useCase of useCaseDefinitions) {
      expect(useCasesForService(useCase.service)).toContain(useCase);
    }
  });

  it("shows only named cases that exist", () => {
    for (const useCase of useCaseDefinitions) {
      for (const id of useCase.references) {
        const entry = referenceCases.find((candidate) => candidate.id === id);
        expect(entry?.disclosure, `${useCase.id}: ${id}`).toBe("named");
      }
    }
  });

  it("links only systems that have a page", () => {
    const ids = new Set(platformDefinitions.map((platform) => platform.id));
    for (const useCase of useCaseDefinitions) {
      for (const id of useCase.platforms) expect(ids.has(id), `${useCase.id}: ${id}`).toBe(true);
    }
  });

  it("dates every page with a real day that is not in the future", () => {
    for (const useCase of useCaseDefinitions) {
      expect(useCase.updatedAt, useCase.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(`${useCase.updatedAt}T00:00:00Z`).getTime(), useCase.id).toBeLessThanOrEqual(Date.now());
    }
  });
});

describe("use case pages", () => {
  it.each(LANGS)("keep the agreed shape: 3 situations, 3 offers of 3 points, 3 outcomes, 3 steps, 4 questions (%s)", (lang) => {
    for (const useCase of useCaseDefinitions) {
      const content = useCase.content[lang];
      expect(content.situations, useCase.id).toHaveLength(3);
      expect(content.offers, useCase.id).toHaveLength(3);
      for (const offer of content.offers) expect(offer.points, `${useCase.id}: ${offer.id}`).toHaveLength(3);
      expect(new Set(content.offers.map((offer) => offer.id)).size, useCase.id).toBe(3);
      expect(content.outcomes, useCase.id).toHaveLength(3);
      expect(content.process, useCase.id).toHaveLength(3);
      expect(content.faq, useCase.id).toHaveLength(4);
    }
  });

  it.each(LANGS)("have a description of 81–160 characters and a distinct title of at most 65 (%s)", (lang) => {
    for (const useCase of useCaseDefinitions) {
      const { summary } = useCase.content[lang];
      expect(summary.length, `${useCase.id}: ${summary}`).toBeGreaterThanOrEqual(81);
      expect(summary.length, `${useCase.id}: ${summary}`).toBeLessThanOrEqual(160);
      const title = useCase.seoTitle[lang];
      expect(title.length, title).toBeLessThanOrEqual(65);
      expect(title, useCase.id).toMatch(/\S \| Tracht Digital$/);
    }
    const titles = [
      ...serviceDefinitions.map((service) => service.seoTitle[lang]),
      ...platformDefinitions.map((platform) => platform.seoTitle[lang]),
      ...useCaseDefinitions.map((useCase) => useCase.seoTitle[lang]),
    ];
    expect(new Set(titles).size).toBe(titles.length);
  });

  it.each(LANGS)("open with a quotable answer that names who and where (%s)", (lang) => {
    for (const useCase of useCaseDefinitions) {
      const { answer } = useCase.content[lang];
      expect(answer, useCase.id).toContain("Tracht Digital Solutions");
      expect(answer, useCase.id).toContain("Schwarzenbek");
      expect(answer.split(/\s+/).length, useCase.id).toBeLessThanOrEqual(75);
    }
  });
});

describe("use case copy rules", () => {
  it.each(LANGS)("names no amount and no price range (%s)", (lang) => {
    for (const useCase of useCaseDefinitions) {
      expect(prose(useCase, lang), useCase.id).not.toMatch(/€|\bEUR\b|\bEuro\b/i);
      expect(prose(useCase, lang), useCase.id).not.toMatch(/\d[\d.,]*\s*(–|-|bis|to)\s*\d[\d.,]*/);
    }
  });

  it.each(LANGS)("never promises a free or time-boxed first conversation (%s)", (lang) => {
    for (const useCase of useCaseDefinitions) {
      expect(prose(useCase, lang), useCase.id).not.toMatch(/kostenlos|kostenfrei|gratis|\bfree\b|minute|\bmin\./i);
    }
  });

  it("states the cost of a first conversation the one agreed way", () => {
    for (const useCase of useCaseDefinitions) {
      expect(useCase.content.de.costText, useCase.id).toContain("Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.");
    }
  });

  it("says Sie, never du, and neither echt nor wirklich, in German", () => {
    for (const useCase of useCaseDefinitions) {
      const de = prose(useCase, "de");
      expect(de, useCase.id).not.toMatch(/\b(du|dein|deine|deinen|deinem|deiner|dir|dich)\b/i);
      expect(de, useCase.id).not.toMatch(/\b(echt|wirklich)[a-zäöüß]*/i);
    }
  });

  it("names no place in the forbidden way and carries no placeholder", () => {
    for (const useCase of useCaseDefinitions) {
      for (const lang of LANGS) {
        const text = prose(useCase, lang);
        expect(text, useCase.id).not.toMatch(/Schwarzenbek (bei|near) Hamburg/);
        expect(text, useCase.id).not.toMatch(/PLATZHALTER|PLACEHOLDER|TODO|Auftragsprogrammierung/);
      }
    }
  });
});
