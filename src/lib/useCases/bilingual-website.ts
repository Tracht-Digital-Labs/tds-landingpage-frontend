import type { UseCaseDefinition } from "../useCases";
import { COST } from "../platforms/shared";

/** A website in two languages (`/leistungen/zweisprachige-website`). */
export const bilingualWebsite: UseCaseDefinition = {
  id: "bilingual-website",
  slug: { de: "zweisprachige-website", en: "bilingual-website" },
  service: "web-presence",
  seoTitle: {
    de: "Zweisprachige Website erstellen lassen | Tracht Digital",
    en: "Bilingual Website for Your Business | Tracht Digital",
  },
  updatedAt: "2026-12-22",
  platforms: ["typo3", "wordpress"],
  references: ["astera"],
  articleSlugs: ["website-fuenf-dinge-die-fehlen"],
  content: {
    de: {
      title: "Zweisprachige Website für Ihren Betrieb",
      summary:
        "Websites auf Deutsch und Englisch baue ich mit eigenen Adressen je Sprache, damit Suchmaschinen die Fassungen zuordnen und Sie beide selbst pflegen.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek baue ich Websites in zwei Sprachen, meist Deutsch und Englisch. Jede Sprache bekommt eigene Adressen und einen Sprachwechsel auf jeder Seite, und Suchmaschinen erfahren, welche Fassungen zusammengehören.",
      situationsTitle: "Wann braucht Ihr Betrieb eine zweite Sprache?",
      situations: [
        "Ihre Kunden, Partner oder Bewerber kommen auch aus dem Ausland.",
        "Ihre englischen Inhalte liegen nur als PDF oder auf einer einzelnen Seite.",
        "Ihre Website soll eine zweite Sprache bekommen, ohne dass die Pflege doppelt so lange dauert.",
      ],
      offersTitle: "Was gehört zu einer zweisprachigen Website?",
      offers: [
        {
          id: "aufbau",
          title: "Aufbau der Sprachen",
          text: "Jede Sprache bekommt eigene Adressen und denselben Seitenaufbau.",
          points: [
            "Eigene Adressen je Sprache, zum Beispiel /en/",
            "Sprachwechsel auf jeder Seite",
            "Navigation und Formulare in beiden Sprachen",
          ],
        },
        {
          id: "suchmaschinen",
          title: "Angaben für Suchmaschinen",
          text: "Suchmaschinen erkennen, welche Seiten zusammengehören, und zeigen die passende Sprache.",
          points: [
            "Sprachverweise (hreflang) zwischen den Fassungen",
            "Titel und Beschreibungen je Sprache",
            "Eine Sitemap mit beiden Sprachen",
          ],
        },
        {
          id: "pflege",
          title: "Pflege der Inhalte",
          text: "Beide Fassungen pflegen Sie im selben System.",
          points: [
            "Beide Sprachen in einem System",
            "Einweisung in die Pflege",
            "Übersetzungen von Ihnen oder einem Übersetzungsbüro",
          ],
        },
      ],
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Besucher lesen Ihre Seite in ihrer Sprache",
        "Suchmaschinen zeigen die passende Fassung",
        "Sie pflegen beide Sprachen an einem Ort",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Die Übersetzungen kommen von Ihnen oder einem Übersetzungsbüro.",
        "Rechtstexte in der zweiten Sprache stimmen Sie mit Ihrer Rechtsberatung ab.",
      ],
      processTitle: "Wie entsteht die zweisprachige Seite?",
      process: [
        "Sprachen, Seiten und Zielgruppen festlegen",
        "Aufbau und Gestaltung für beide Sprachen",
        "Inhalte einpflegen, prüfen und veröffentlichen",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      faqTitle: "Häufige Fragen zur zweisprachigen Website",
      faq: [
        {
          q: "Braucht jede Sprache eine eigene Domain?",
          a: "Nein. Meist genügt ein Unterordner wie /en/ auf derselben Domain. Eigene Domains je Sprache sind möglich, wenn Sie das möchten.",
        },
        {
          q: "Lässt sich eine bestehende Website um Englisch erweitern?",
          a: "Ja, wenn das System mehrere Sprachen beherrscht, etwa TYPO3 von Haus aus oder WordPress mit einer Erweiterung. Sonst gehört der Umbau zum Angebot.",
        },
        {
          q: "Übersetzen Sie auch die Texte?",
          a: "Nein. Die Übersetzungen kommen von Ihnen oder einem Übersetzungsbüro. Beim Einbau wird geprüft, dass jede Seite ihre Fassung hat.",
        },
        {
          q: "Was kostet eine zweisprachige Website?",
          a: "Das hängt von Seitenzahl und Funktionen ab. Vor Beginn steht ein Festpreis oder ein eigenes Angebot. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
        },
      ],
      ctaTitle: "Zweisprachige Website anfragen",
      ctaText: "Nennen Sie kurz die Sprachen und den Umfang Ihrer Seite.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      title: "A bilingual website for your business",
      summary:
        "I build websites in German and English with addresses of their own per language, so search engines match the versions and you maintain both yourself.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek, I build websites in two languages, usually German and English. Each language gets addresses of its own and a language switch on every page, and search engines learn which versions belong together.",
      situationsTitle: "When does your business need a second language?",
      situations: [
        "Your customers, partners or applicants also come from abroad.",
        "Your English content exists only as a PDF or on a single page.",
        "Your website should gain a second language without doubling the upkeep.",
      ],
      offersTitle: "What does a bilingual website include?",
      offers: [
        {
          id: "structure",
          title: "Structure of the languages",
          text: "Each language gets addresses of its own and the same page structure.",
          points: [
            "Addresses per language, for example /en/",
            "A language switch on every page",
            "Navigation and forms in both languages",
          ],
        },
        {
          id: "search-engines",
          title: "Signals for search engines",
          text: "Search engines recognise which pages belong together and show the right language.",
          points: [
            "Language links (hreflang) between the versions",
            "Titles and descriptions per language",
            "A sitemap with both languages",
          ],
        },
        {
          id: "upkeep",
          title: "Upkeep of the content",
          text: "You maintain both versions in the same system.",
          points: [
            "Both languages in one system",
            "An introduction to the upkeep",
            "Translations from you or a translation agency",
          ],
        },
      ],
      outcomesTitle: "What do you have afterwards?",
      outcomes: [
        "Visitors read your site in their language",
        "Search engines show the right version",
        "You maintain both languages in one place",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "The translations come from you or a translation agency.",
        "You agree legal texts in the second language with your legal adviser.",
      ],
      processTitle: "How is the bilingual site built?",
      process: [
        "Settle languages, pages and audiences",
        "Structure and design for both languages",
        "Add the content, check it and publish",
      ],
      costTitle: COST.en.title,
      costText: COST.en.text,
      faqTitle: "Common questions about a bilingual website",
      faq: [
        {
          q: "Does every language need a domain of its own?",
          a: "No. A subfolder such as /en/ on the same domain is usually enough. Separate domains per language are possible if you want them.",
        },
        {
          q: "Can an existing website be extended with English?",
          a: "Yes, if the system handles several languages, such as TYPO3 out of the box or WordPress with an extension. Otherwise the rebuild is part of the quote.",
        },
        {
          q: "Do you translate the texts too?",
          a: "No. The translations come from you or a translation agency. I add them and check that every page has its version.",
        },
        {
          q: "What does a bilingual website cost?",
          a: "That depends on the number of pages and the features. Work starts only after a fixed price or a quote of its own. Costs only arise once we agree on an assignment.",
        },
      ],
      ctaTitle: "Ask about a bilingual website",
      ctaText: "Name the languages and the size of your site briefly.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
