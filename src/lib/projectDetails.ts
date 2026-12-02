/**
 * Every project shown here has ONE detail page: the one on the freelance
 * profile (2026-12-02, asked for). This site keeps no detail pages of its own,
 * so a tile, the hero carousel and the project overview all lead there.
 *
 * Code-owned: the key is this site's entry key (`ProjectEntry.key`), the value
 * the project's id in tds-freelance-frontend's `src/data/projects.json`. An
 * entry without a twin there keeps its own destination.
 */
import type { Lang } from "./i18n";

const FREELANCE_ORIGIN = "https://freelance.tracht-digital.de";

export const FREELANCE_PROJECT_IDS: Readonly<Record<string, string>> = {
  "case:product-data-pipeline": "produktdaten-automatisierung",
  "case:hof-meerheck": "hof-meerheck",
  "case:astera": "astera",
  "project:wparted": "wparted",
  "project:wparted-website": "wparted-website",
  "project:pi-imager-android": "pi-imager-android",
  "project:kanlo": "kanlo",
  "business-card": "digitale-visitenkarte",
  "demo:demo1": "demo-kanzlei",
  "demo:demo2": "block-01",
  "demo:demo3": "nordstern-immobilien",
  "demo:demo4": "schreinerei-lindgrund",
  "demo:shop": "tdshop",
  "study:kinderarztpraxis-sonnengarten": "kinderarztpraxis-sonnengarten",
  "study:mira-markt": "mira-markt",
  "study:prisma-coat": "prisma-coat",
  "study:mkb-beratung": "mkb-beratung",
  "study:serverspace24": "serverspace24",
  "study:jurisblick": "jurisblick",
};

/** The freelance detail page for an entry key, or `null` when it has none. */
export function projectDetailHref(key: string, lang: Lang): string | null {
  const id = FREELANCE_PROJECT_IDS[key];
  if (!id) return null;
  return `${FREELANCE_ORIGIN}${lang === "en" ? "/en/projects/" : "/projekte/"}${id}/`;
}

export const projectDetailLabel: Record<Lang, string> = {
  de: "Projektdetails",
  en: "Project details",
};
