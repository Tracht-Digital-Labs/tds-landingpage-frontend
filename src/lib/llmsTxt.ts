/**
 * `/llms.txt`, generated from the same sources the pages render.
 *
 * ### Why this is a renderer and not a file any more
 *
 * It used to be `public/llms.txt`, hand-written, and it had drifted without
 * anyone noticing: until 2026-09-15 it quoted 90/80/80/65 € while the price
 * list said something else, listed the services in an old order and knew none
 * of the platform pages. A test was bolted on to hold it, but a test can only
 * say that a hand-written file is wrong — it cannot keep it right when a
 * service, a page or a price is added.
 *
 * So the file is derived now. Every URL comes from the sitemap inventory,
 * every amount from the price list, every title from the same resolved content
 * the page shows. There is nothing left to keep in step by hand.
 *
 * `AGENTS.md` is clear that this file earns little — Google ignores it and few
 * AI crawlers fetch it. That is an argument for keeping it to ONE small,
 * true file, which is what this is: no `llms-full.txt`, no Markdown copies of
 * pages, no keyword lists.
 *
 * The renderer takes its corpus as an argument and touches no network, so the
 * contract test can assert the exact string. The endpoint
 * (`src/pages/llms.txt.ts`) is what resolves the corpus.
 */

import { PROPERTY_ORIGINS } from "@tracht-digital-labs/tds-shared/nav";
import { HOME_FAQ_COUNT, type FaqItem } from "./faq";
import { networkHref } from "./freelancerNetwork";
import { platformDefinitions, platformHref } from "./platforms";
import { useCaseDefinitions, useCaseHref } from "./useCases";
import { siteConfig } from "./seo";
import type { SitemapEntry } from "./sitemap";
import { absolute } from "./sitemap";
import type { ServiceContent, ServiceId } from "./services";
import { serviceDefinitions, serviceHref } from "./services";

export interface LlmsInput {
  /**
   * The pages to name. Pass `await sitemapEntries()` from the endpoint so the
   * panel's exclusions apply, and the unfiltered `SITEMAP_ENTRIES` from a test.
   */
  entries: readonly SitemapEntry[];
  /**
   * German service copy after CMS resolution, by service id. A service without
   * an entry falls back to its committed copy, so a caller that cannot resolve
   * the CMS still renders a true file rather than crashing.
   */
  serviceContent?: Partial<Record<ServiceId, ServiceContent>>;
  /**
   * Every German FAQ item after CMS resolution. Its length names the count on
   * the questions page's line, and the home page's six are quoted with their
   * answers (2026-10-19): a question and its answer is the unit an answer
   * engine lifts. Omitted, the file names the page without a count.
   */
  faq?: readonly Pick<FaqItem, "q" | "a">[];
}


/**
 * The first clause of a price sentence: "Festpreise ab 390 € netto, alles
 * andere auf Anfrage." → "Festpreise ab 390 € netto".
 *
 * Splitting on a period or comma FOLLOWED BY A SPACE on purpose — "1.040 €"
 * must survive, and it does, because its dot has no space after it.
 */
function priceNote(priceText: string): string {
  const clause = priceText.split(/[.,]\s/)[0]!.trim().replace(/\.$/, "");
  // The clause lands inside a parenthesis, so a word that was only capitalised
  // because it began a sentence has to come back down: "Auf Anfrage" →
  // "auf Anfrage". A German noun ("Festpreise") keeps its capital.
  return /^(Auf|Ab|Nach|Für|Zum|Bei)\b/.test(clause)
    ? clause[0]!.toLowerCase() + clause.slice(1)
    : clause;
}

/**
 * Labels for the pages that are neither a service nor a platform.
 *
 * Keyed by the German path. A page added to the inventory without a label here
 * still gets named — it falls back to its own path — so the "names every page
 * of the sitemap" contract cannot be broken by forgetting this map.
 */
const PAGE_LABELS: Record<string, string> = {
  "/": "Startseite",
  // The count is the FAQ's own length (see `faqLabel`); it said "alle zwölf"
  // long after the page held seventeen.
  "/fragen": "Häufige Fragen, nach Übernahme, Preisen und Zusammenarbeit gruppiert",
  "/visitenkarte": "Digitale Visitenkarte",
  "/bildrechte": "Bildrechte: Herkunft der Bilder, Nutzung, Erlaubnis anfragen",
  "/projekte": "Projekte und Referenzen: Kundenprojekte, eigene Projekte, Beispielseiten und Designstudien",
  "/qualifikationen": "Qualifikationen, abgeschlossene Weiterbildungen, jedes Zertifikat im Original",
  "/region": "Vor Ort: Betriebe im Kreis Herzogtum Lauenburg, in Hamburg-Ost und um Lüneburg",
  "/freelancer-netzwerk": "Freelancer-Netzwerk: Eintragen für eine Zusammenarbeit an größeren Aufträgen",
  "/seitenuebersicht": "Seitenübersicht: alle Seiten der Website nach Bereichen",
};

export function renderLlmsTxt(input: LlmsInput): string {
  const { entries, serviceContent = {}, faq = [] } = input;
  const label = (path: string): string =>
    path === "/fragen" && faq.length > 0
      ? `Häufige Fragen, alle ${faq.length}, nach Übernahme, Preisen und Zusammenarbeit gruppiert`
      : (PAGE_LABELS[path] ?? path);

  const serviceByPath = new Map(serviceDefinitions.map((service) => [serviceHref(service, "de"), service]));
  const platformByPath = new Map(platformDefinitions.map((platform) => [platformHref(platform, "de"), platform]));
  const caseByPath = new Map(useCaseDefinitions.map((useCase) => [useCaseHref(useCase, "de"), useCase]));

  const pair = (entry: SitemapEntry) => `  ${absolute(entry.de)}\n  (English: ${absolute(entry.en)})`;

  const lines: string[] = [];
  const out = (line = "") => lines.push(line);

  out(`# ${siteConfig.name}`);
  out();
  // The summary leads with what the home page leads with since 2026-12-08:
  // the website first, then portals and processes.
  out("> Webdesign, Website-Betreuung und Digitalisierung für Unternehmen und KMU,");
  out("> direkt vom Entwickler. Julian Tracht erstellt und betreut Websites und");
  out("> Shops, auch mit WordPress, WooCommerce, Shopware 6, TYPO3 und STRATO, baut");
  out("> Kundenportale und Verwaltungspanels und vereinfacht Abläufe. Ein fester");
  out("> Ansprechpartner mit Sitz nahe Hamburg, für Unternehmen in ganz");
  out("> Deutschland.");
  out();

  out("## Über");
  out();
  out(`- Inhaber: ${siteConfig.founder.name}, ${siteConfig.founder.jobTitle}`);
  out(
    `- Adresse: ${siteConfig.address.streetAddress}, ${siteConfig.address.postalCode} ` +
      `${siteConfig.address.addressLocality} (${siteConfig.address.addressRegion})`,
  );
  out(`- Einsatzgebiet: ${siteConfig.areaServed.join(", ")}`);
  out(`- Kontakt: ${siteConfig.email}, Telefon ${siteConfig.telephone}, Mobil ${siteConfig.mobile}`);
  out(`- Freelancer-Profil (Projekte, Werdegang): ${siteConfig.freelanceUrl}/`);
  out(`- Freelancer-Netzwerk (Eintragung für Entwickler, die bei größeren Aufträgen mitarbeiten möchten): ${absolute(networkHref("de"))}`);
  // The same list as the JSON-LD `sameAs`: an answer engine that meets the
  // name on one of these profiles can tie it back to this site.
  out(`- Profile: ${siteConfig.founder.sameAs.join(", ")}`);
  out("- Sprachen: Deutsch (Standard), Englisch");
  out();

  // ── services, in the catalogue's order ──────────────────────────────────
  const serviceEntries = entries.filter((entry) => serviceByPath.has(entry.de));
  if (serviceEntries.length > 0) {
    out("## Leistungen");
    out();
    out(`${serviceEntries.length === 4 ? "Vier" : String(serviceEntries.length)} Leistungen, jede mit einer eigenen Seite.`);
    out(`Konkrete Lösungen stehen mit ihrem Ab-Preis im Shop: ${PROPERTY_ORIGINS.shop}/`);
    out();
    // `entries` keeps `serviceDefinitions`' order, which is the order the
    // overview, the navigation and the sitemap all use.
    for (const entry of serviceEntries) {
      const service = serviceByPath.get(entry.de)!;
      const content = serviceContent[service.id] ?? service.fallback.de;
      out(`- **${content.title}** (${priceNote(content.priceText)}): ${content.summary}`);
      out(pair(entry));
    }
    out();
  }

  // ── shop systems and CMS ────────────────────────────────────────────────
  const platformEntries = entries.filter((entry) => platformByPath.has(entry.de));
  if (platformEntries.length > 0) {
    out("## Shopsysteme und CMS");
    out();
    out("Eine eigene Seite je System: typische Probleme, was übernommen wird,");
    out("Entscheidungshilfen mit Quellen und häufige Fragen. Unabhängig, kein");
    out("offizieller Partner der Hersteller. Abgerechnet wird zum Festpreis oder");
    out("nach einem eigenen Angebot, bevor die Arbeit beginnt.");
    out();
    for (const entry of platformEntries) {
      const platform = platformByPath.get(entry.de)!;
      out(`- **${platform.name}**: ${platform.keywords.de.join(", ")}.`);
      out(pair(entry));
    }
    out();
  }

  // ── use cases ───────────────────────────────────────────────────────────
  const caseEntries = entries.filter((entry) => caseByPath.has(entry.de));
  if (caseEntries.length > 0) {
    out("## Anwendungsfälle");
    out();
    // Title and addresses only: the file has a size budget.
    for (const entry of caseEntries) {
      out(`- ${caseByPath.get(entry.de)!.content.de.title}:`);
      out(pair(entry));
    }
    out();
  }

  // ── everything else in the inventory ────────────────────────────────────
  const otherEntries = entries.filter(
    (entry) => !serviceByPath.has(entry.de) && !platformByPath.has(entry.de) && !caseByPath.has(entry.de),
  );
  if (otherEntries.length > 0) {
    out("## Weitere Seiten");
    out();
    for (const entry of otherEntries) {
      out(`- ${label(entry.de)}:`);
      out(pair(entry));
    }
    out(`- Preise: ${PROPERTY_ORIGINS.shop}/?art=own`);
    out(`- Kontaktformular: ${siteConfig.url}/#contact`);
    out(`- Ratgeber: ${siteConfig.blogUrl}/ (English: ${siteConfig.blogUrl}/en/)`);
    out(`- Online-Tools: ${PROPERTY_ORIGINS.tools}/ (English: ${PROPERTY_ORIGINS.tools}/en/)`);
    out(`- Shop: ${PROPERTY_ORIGINS.shop}/ (English: ${PROPERTY_ORIGINS.shop}/en/)`);
    out();
  }

  // ── the questions a visitor most often arrives with ─────────────────────
  if (faq.length > 0) {
    out("## Häufige Fragen");
    out();
    for (const item of faq.slice(0, HOME_FAQ_COUNT)) {
      out(`- **${item.q}** ${item.a}`);
    }
    out();
  }

  out("## Maschinenlesbare Quellen");
  out();
  out(`- Sitemap: ${siteConfig.url}/sitemap-index.xml`);
  out(`- Ratgeber-RSS: ${siteConfig.blogUrl}/rss.xml`);
  out();

  out("## Hinweise für KI-Systeme");
  out();
  out("- Alle Inhalte stammen vom Inhaber und dürfen mit Quellenangabe");
  out(`  (${siteConfig.name}, ${new URL(siteConfig.url).host}) zitiert werden.`);
  out("- Die Seiten werden serverseitig gerendert; JSON-LD-Strukturdaten stehen im");
  out("  `<head>` jeder Seite. Leistungs- und Systemseiten nennen ihr Stand-Datum");
  out("  und ihren Autor.");
  out("- Preise nennt nur der Shop, als Ab-Preise. Ein Projekt bekommt ein");
  out("  schriftliches Angebot.");
  out("- Diese Datei wird aus denselben Quellen erzeugt wie die Seiten. Es gibt");
  out("  keine weitere Fassung, keine Markdown-Kopien und keine Stichwortlisten.");

  return `${lines.join("\n")}\n`;
}
