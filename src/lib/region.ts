/**
 * The region page (2026-12-03): one page for the businesses Tracht Digital
 * Solutions serves on site, Kreis Herzogtum Lauenburg, Hamburg-Ost and the
 * Lüneburg area (decided by Julian on 2026-12-03).
 *
 * ONE page, never a page per town: near-identical town pages are doorway pages
 * to Google and template filler to a reader (tds-ops quality standard). The
 * towns are named once, in the list where a reader looks for their own.
 *
 * Every statement restates a fact the site already makes: the address from
 * the Impressum (`siteConfig.address`), the services from `lib/services.ts`,
 * fixed prices from the FAQ. Nothing about travel costs or response times,
 * which the site does not state.
 */
import type { Lang } from "./i18n";
import type { FaqItem } from "./faq";

export const REGION_SLUG = { de: "/region", en: "/en/region" } as const;
/** When the page's text last changed: `dateModified`, the "Stand" line and the sitemap. */
export const REGION_UPDATED_AT = "2026-12-03";

export function regionHref(lang: Lang): string {
  return REGION_SLUG[lang];
}

/** The places a reader looks for, in the order of the drive from Schwarzenbek. */
export const REGION_PLACES = [
  "Schwarzenbek",
  "Geesthacht",
  "Lauenburg/Elbe",
  "Mölln",
  "Ratzeburg",
  "Reinbek",
  "Hamburg-Bergedorf",
  "Lüneburg",
] as const;

/** The three areas the region page names, short enough for the hero's proof line. */
export const REGION_AREAS: Record<Lang, readonly string[]> = {
  de: ["Kreis Herzogtum Lauenburg", "Hamburg-Ost", "Lüneburg"],
  en: ["Kreis Herzogtum Lauenburg", "east Hamburg", "Lüneburg"],
};

/**
 * The service area as one sentence a reader, a search engine and an assistant
 * can read (2026-12-15): the map under the contact card is a picture. Built
 * from `REGION_PLACES`, so the sentence, the region page and the JSON-LD
 * `areaServed` name the same towns.
 */
export function areaSentence(lang: Lang): string {
  const places: string[] = [...REGION_PLACES];
  const last = places.pop();
  return lang === "de"
    ? `Vor Ort in ${places.join(", ")} und ${last}, remote in ganz Deutschland.`
    : `On site in ${places.join(", ")} and ${last}, remote across Germany.`;
}

export interface RegionCopy {
  seoTitle: string;
  headline: string;
  headlineAccent: string;
  answer: string;
  placesTitle: string;
  placesText: string;
  servicesTitle: string;
  stepsTitle: string;
  steps: string[];
  faqTitle: string;
  faq: Pick<FaqItem, "q" | "a">[];
  ctaTitle: string;
  ctaButton: string;
  backLabel: string;
  breadcrumb: string;
}

const copy: Record<Lang, RegionCopy> = {
  de: {
    seoTitle: "IT und Websites für Betriebe in Schwarzenbek und Umgebung | Tracht Digital",
    headline: "IT und Websites für Betriebe",
    headlineAccent: "rund um Schwarzenbek",
    answer:
      "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek baue ich Websites, Kundenportale und digitale Abläufe für Betriebe im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg. Termine finden auf Wunsch bei Ihnen vor Ort statt, alles Weitere per Telefon und Video.",
    placesTitle: "Wo Termine vor Ort stattfinden",
    placesText:
      "Rund um Schwarzenbek, im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg, unter anderem in:",
    servicesTitle: "Was Betriebe hier beauftragen",
    stepsTitle: "So läuft es ab",
    steps: [
      "Sie schreiben über das Formular oder rufen an und nennen kurz, worum es geht.",
      "Wir sprechen bei Ihnen vor Ort, per Telefon oder per Video über Ziel, Umfang und Zeitplan.",
      "Sie bekommen ein Angebot mit Festpreis oder Budgetobergrenze und entscheiden in Ruhe.",
    ],
    faqTitle: "Fragen aus der Region",
    faq: [
      {
        q: "Kommen Sie für Termine zu uns in den Betrieb?",
        a: "Ja, im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg nach Absprache. Viele Abstimmungen laufen danach per Telefon oder Video.",
      },
      {
        q: "Arbeiten Sie nur für Betriebe aus der Region?",
        a: "Nein. Projekte laufen auch bundesweit per Telefon und Video; in der Region sind Termine vor Ort einfach möglich.",
      },
      {
        q: "Wo sitzt Tracht Digital Solutions?",
        a: "In Schwarzenbek im Kreis Herzogtum Lauenburg, Elbinger Straße 19, 21493 Schwarzenbek.",
      },
    ],
    ctaTitle: "Ein Vorhaben in Ihrem Betrieb besprechen",
    ctaButton: "Termin anfragen",
    backLabel: "Zurück zur Startseite",
    breadcrumb: "Region",
  },
  en: {
    seoTitle: "IT and Websites for Businesses near Schwarzenbek | Tracht Digital",
    headline: "IT and websites for businesses",
    headlineAccent: "around Schwarzenbek",
    answer:
      "At Tracht Digital Solutions, based in Schwarzenbek, I build websites, customer portals and digital workflows for businesses in Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area. Meetings take place at your premises if you like, everything else by phone and video.",
    placesTitle: "Where meetings take place on site",
    placesText:
      "Around Schwarzenbek, in Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area, among others in:",
    servicesTitle: "What businesses here commission",
    stepsTitle: "How it works",
    steps: [
      "You write through the form or call and say briefly what it is about.",
      "We talk at your premises, by phone or by video about the goal, scope and timeline.",
      "You receive a quote with a fixed price or a budget cap and decide in your own time.",
    ],
    faqTitle: "Questions from the region",
    faq: [
      {
        q: "Do you come to our premises for meetings?",
        a: "Yes, in Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area by arrangement. Many follow-ups then happen by phone or video.",
      },
      {
        q: "Do you only work for businesses in the region?",
        a: "No. Projects also run across Germany by phone and video; in the region, meetings on site are simply easy.",
      },
      {
        q: "Where is Tracht Digital Solutions based?",
        a: "In Schwarzenbek in Kreis Herzogtum Lauenburg, Elbinger Straße 19, 21493 Schwarzenbek.",
      },
    ],
    ctaTitle: "Discuss a project at your business",
    ctaButton: "Request a meeting",
    backLabel: "Back to the home page",
    breadcrumb: "Region",
  },
};

export function getRegionCopy(lang: Lang): RegionCopy {
  return copy[lang];
}
