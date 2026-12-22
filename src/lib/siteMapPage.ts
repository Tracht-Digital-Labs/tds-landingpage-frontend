/**
 * The sitemap as a page for readers (2026-12-21, asked for), at
 * `/seitenuebersicht` and `/en/sitemap`.
 *
 * Built from the same inventory the XML sitemap renders (`sitemapEntries()`),
 * so a page the panel hides from search drops out here too and a new page
 * shows up without a second list. Grouped the way a reader looks: the start
 * page and the pages about the work, the services, the shop systems and CMS,
 * then the legal pages, which the XML sitemap leaves out because they are
 * `noindex`.
 */
import type { Lang } from "./i18n";
import { platformDefinitions, platformHref } from "./platforms";
import { useCaseDefinitions, useCaseHref } from "./useCases";
import { serviceDefinitions, serviceHref } from "./services";
import type { SitemapEntry } from "./sitemap";

export const SITEMAP_PAGE_SLUG = { de: "/seitenuebersicht", en: "/en/sitemap" } as const;
/** When the page's text last changed: the sitemap's `lastmod`. */
export const SITEMAP_PAGE_UPDATED_AT = "2026-12-21";

export interface SiteMapLink {
  href: string;
  label: string;
}

export interface SiteMapGroup {
  title: string;
  links: SiteMapLink[];
}

/** Names of the pages that are neither a service nor a platform, keyed by the German path. */
const PAGE_NAMES: Record<string, Record<Lang, string>> = {
  "/": { de: "Startseite", en: "Home" },
  "/projekte": { de: "Projekte und Referenzen", en: "Projects and references" },
  "/qualifikationen": { de: "Qualifikationen und Zertifikate", en: "Qualifications and certificates" },
  "/fragen": { de: "Häufige Fragen", en: "Frequently asked questions" },
  "/region": { de: "Vor Ort in der Region", en: "On site in the region" },
  "/freelancer-netzwerk": { de: "Freelancer-Netzwerk", en: "Freelancer network" },
  "/visitenkarte": { de: "Digitale Visitenkarte", en: "Digital business card" },
  "/bildrechte": { de: "Bildrechte", en: "Image rights" },
  [SITEMAP_PAGE_SLUG.de]: { de: "Seitenübersicht", en: "Sitemap" },
};

const GROUP_TITLES: Record<Lang, { pages: string; services: string; platforms: string; cases: string; legal: string }> = {
  de: { pages: "Seiten", services: "Leistungen", platforms: "Shopsysteme und CMS", cases: "Anwendungsfälle", legal: "Rechtliches" },
  en: { pages: "Pages", services: "Services", platforms: "Shop systems and CMS", cases: "Use cases", legal: "Legal" },
};

/** The legal pages, in the footer's order; the German texts are the binding ones. */
export function legalLinks(lang: Lang): SiteMapLink[] {
  const de = lang === "de";
  return [
    { href: "/legal/impressum", label: de ? "Impressum" : "Legal notice" },
    { href: "/legal/datenschutz", label: de ? "Datenschutz" : "Privacy policy" },
    { href: "/legal/barrierefreiheit", label: de ? "Barrierefreiheit" : "Accessibility" },
    { href: de ? "/legal/agb" : "/en/legal/agb", label: de ? "AGB" : "Terms and Conditions" },
  ];
}

/** The page's groups, each link in the reader's language. */
export function siteMapGroups(entries: readonly SitemapEntry[], lang: Lang): SiteMapGroup[] {
  const serviceTitle = new Map(serviceDefinitions.map((s) => [serviceHref(s, "de"), s.fallback[lang].title]));
  const platformTitle = new Map(platformDefinitions.map((p) => [platformHref(p, "de"), p.content[lang].title]));
  const caseTitle = new Map(useCaseDefinitions.map((u) => [useCaseHref(u, "de"), u.content[lang].title]));
  const link = (entry: SitemapEntry, label: string): SiteMapLink => ({ href: entry[lang], label });

  const pages = entries
    .filter((entry) => !entry.section)
    .map((entry) => link(entry, PAGE_NAMES[entry.de]?.[lang] ?? entry[lang]));
  const services = entries
    .filter((entry) => entry.section === "services")
    .map((entry) => link(entry, serviceTitle.get(entry.de) ?? entry[lang]));
  const platforms = entries
    .filter((entry) => entry.section === "platforms")
    .map((entry) => link(entry, platformTitle.get(entry.de) ?? entry[lang]));
  const cases = entries
    .filter((entry) => entry.section === "cases")
    .map((entry) => link(entry, caseTitle.get(entry.de) ?? entry[lang]));

  const titles = GROUP_TITLES[lang];
  return [
    { title: titles.pages, links: pages },
    { title: titles.services, links: services },
    { title: titles.platforms, links: platforms },
    { title: titles.cases, links: cases },
    { title: titles.legal, links: legalLinks(lang) },
  ].filter((group) => group.links.length > 0);
}
