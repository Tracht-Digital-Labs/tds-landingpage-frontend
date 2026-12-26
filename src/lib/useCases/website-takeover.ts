import type { UseCaseDefinition } from "../useCases";
import { COST } from "../platforms/shared";

/** Taking over an existing website (`/leistungen/website-uebernehmen`). */
export const websiteTakeover: UseCaseDefinition = {
  id: "website-takeover",
  slug: { de: "website-uebernehmen", en: "website-takeover" },
  service: "web-presence",
  seoTitle: {
    de: "Bestehende Website übernehmen lassen | Tracht Digital",
    en: "Website Takeover and Modernisation | Tracht Digital",
  },
  updatedAt: "2026-12-26",
  platforms: ["wordpress", "typo3"],
  references: ["hof-meerheck"],
  articleSlugs: ["website-fuenf-dinge-die-fehlen", "konzept-vor-umsetzung"],
  content: {
    de: {
      title: "Bestehende Website übernehmen und modernisieren",
      summary:
        "Eine vorhandene Website übernehme ich von Ihrer früheren Agentur, bringe sie auf den aktuellen Stand und betreue sie danach weiter.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek übernehme ich bestehende Websites, auch wenn die frühere Agentur nicht mehr erreichbar ist. Dazu kläre ich die Zugänge, lege eine Sicherung an, bringe Technik und Gestaltung auf den aktuellen Stand und pflege die Seite danach weiter.",
      situationsTitle: "Wann lohnt sich eine Übernahme?",
      situations: [
        "Die Agentur, die Ihre Website gebaut hat, ist nicht mehr erreichbar.",
        "Ihre Website wirkt veraltet oder ist auf dem Handy schwer zu bedienen.",
        "Niemand spielt Updates ein, weil unklar ist, was danach noch funktioniert.",
      ],
      offersTitle: "Was gehört zur Übernahme?",
      offers: [
        {
          id: "bestandsaufnahme",
          title: "Zugänge und Bestandsaufnahme",
          text: "Zuerst wird geklärt, was vorhanden ist und wer welche Zugänge hat.",
          points: [
            "Zugänge zu Hosting, Domain und System sammeln",
            "Vollständige Sicherung vor jedem Eingriff",
            "Technik, Inhalte und Fehler erfassen",
          ],
        },
        {
          id: "modernisierung",
          title: "Modernisierung",
          text: "Die Seite wird technisch und in der Gestaltung auf den aktuellen Stand gebracht.",
          points: [
            "Updates von System, Theme und Erweiterungen",
            "Für Handy und Bildschirm",
            "Weiterleitungen für geänderte Adressen",
          ],
        },
        {
          id: "betreuung",
          title: "Weitere Betreuung",
          text: "Nach der Übernahme bleibt die Seite in einer Hand.",
          points: ["Updates mit Sicherung vorher", "Änderungen an Texten und Seiten", "Eine feste Ansprechperson"],
        },
      ],
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Alle Zugänge liegen wieder bei Ihnen",
        "Ihre Seite ist aktuell und auf dem Handy gut bedienbar",
        "Updates laufen geplant statt im Notfall",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Texte, Bilder und Rechtstexte kommen von Ihnen.",
        "Hosting, Domain und kostenpflichtige Erweiterungen zahlen Sie direkt an den Anbieter.",
      ],
      processTitle: "Wie läuft die Übernahme ab?",
      process: [
        "Sie schicken den Link zur Seite und, falls vorhanden, die Zugänge",
        "Bestandsaufnahme mit Aufwand und Vorschlag",
        "Sicherung, Modernisierung, danach Betreuung",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      faqTitle: "Häufige Fragen zur Übernahme einer Website",
      faq: [
        {
          q: "Können Sie eine Website übernehmen, die eine andere Agentur gebaut hat?",
          a: "Ja. Mit den Zugängen zu Hosting, Domain und System übernehme ich die Seite, sichere sie und betreue sie weiter. Fehlen Zugänge, klären wir gemeinsam, wie Sie sie vom Anbieter bekommen.",
        },
        {
          q: "Muss eine alte Website neu gebaut werden?",
          a: "Nicht unbedingt. Oft genügt es, Technik und Gestaltung zu modernisieren. Ein Neubau lohnt sich, wenn das System veraltet ist oder die Struktur nicht mehr zu Ihrem Betrieb passt.",
        },
        {
          q: "Was passiert mit alten Links und Suchergebnissen?",
          a: "Adressen, die sich ändern, bekommen Weiterleitungen. So führen alte Links und Suchergebnisse weiter auf die passende Seite.",
        },
        {
          q: "Was kostet die Übernahme einer Website?",
          a: "Das hängt vom Zustand der Seite ab. Nach der Bestandsaufnahme gibt es einen Festpreis oder ein eigenes Angebot. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
        },
      ],
      ctaTitle: "Übernahme Ihrer Website anfragen",
      ctaText: "Schicken Sie den Link zu Ihrer Seite und schreiben Sie kurz, was sich ändern soll.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      title: "Take over and modernise an existing website",
      summary:
        "I take over an existing website from your former agency, bring it up to date and keep looking after it, based near Hamburg.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek, I take over existing websites, even when the former agency can no longer be reached. I sort out the access, make a backup, bring technology and design up to date and keep looking after the site.",
      situationsTitle: "When is a takeover worth it?",
      situations: [
        "The agency that built your website can no longer be reached.",
        "Your website looks dated or is hard to use on a phone.",
        "Nobody installs updates because it is unclear what will still work afterwards.",
      ],
      offersTitle: "What does a takeover include?",
      offers: [
        {
          id: "assessment",
          title: "Access and assessment",
          text: "First it is clear what exists and who holds which access.",
          points: [
            "Collect access to hosting, domain and system",
            "A full backup before any change",
            "Record technology, content and errors",
          ],
        },
        {
          id: "modernisation",
          title: "Modernisation",
          text: "The site's technology and design are brought up to date.",
          points: ["Updates of system, theme and extensions", "For phone and desktop", "Redirects for changed addresses"],
        },
        {
          id: "care",
          title: "Ongoing care",
          text: "After the takeover the site stays in one pair of hands.",
          points: ["Updates with a backup first", "Changes to texts and pages", "One fixed contact"],
        },
      ],
      outcomesTitle: "What do you have afterwards?",
      outcomes: [
        "All access is back with you",
        "Your site is up to date and easy to use on a phone",
        "Updates are planned instead of emergencies",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Texts, images and legal texts come from you.",
        "You pay hosting, domain and paid extensions directly to the provider.",
      ],
      processTitle: "How does the takeover run?",
      process: [
        "You send the link to the site and, where available, the access details",
        "An assessment with effort and a proposal",
        "Backup, modernisation, then ongoing care",
      ],
      costTitle: COST.en.title,
      costText: COST.en.text,
      faqTitle: "Common questions about taking over a website",
      faq: [
        {
          q: "Can you take over a website another agency built?",
          a: "Yes. With access to hosting, domain and system I take over the site, back it up and keep looking after it. If access is missing, we work out together how you get it from the provider.",
        },
        {
          q: "Does an old website have to be rebuilt?",
          a: "Not necessarily. Modernising the technology and design is often enough. A rebuild pays off when the system is outdated or the structure no longer fits your business.",
        },
        {
          q: "What happens to old links and search results?",
          a: "Addresses that change get redirects. Old links and search results keep leading to the right page.",
        },
        {
          q: "What does taking over a website cost?",
          a: "That depends on the state of the site. After the assessment there is a fixed price or a quote of its own. Costs only arise once we agree on an assignment.",
        },
      ],
      ctaTitle: "Ask about a website takeover",
      ctaText: "Send the link to your site and say briefly what should change.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
