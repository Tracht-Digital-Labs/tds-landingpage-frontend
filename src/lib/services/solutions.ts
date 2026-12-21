import type { ServiceDefinition } from "../services";

/** The service at `/leistungen/individuelle-loesungen`. */
export const solutions = {
  id: "solutions",
  number: "04",
  cmsKey: "service_solutions",
  slug: { de: "individuelle-loesungen", en: "tailored-solutions" },
  seoTitle: {
    de: "Auftragsprogrammierung & Automatisierung | Tracht Digital",
    en: "Custom Programming & Automation | Tracht Digital",
  },
  seoDescription: {
    de: "Auftragsprogrammierung, Excel-Tools und Datenanalyse für Betriebe: Skripte übernehmen Datenpflege und Klickarbeit. Tracht Digital Solutions nahe Hamburg.",
    en: "Custom programming, Excel tools and data analysis for businesses: scripts take over data handling and clicking. Tracht Digital Solutions near Hamburg.",
  },
  // 2026-10-12: leads with contract programming — small tools and scripts
  // that take over dull data handling and repetitive clicking.
  updatedAt: "2026-12-07",
  keywords: {
    de: ["Auftragsprogrammierung", "Automatisierung", "Excel-Tools", "Datenanalyse"],
    en: ["Contract programming", "Automation", "Excel tools", "Data analysis"],
  },
  tagline: {
    de: "Tools und Skripte statt Handarbeit",
    en: "Tools and scripts instead of manual work",
  },
  image: "/images/services/03-loesungen-editorial.webp",
  fallback: {
    de: {
      label: "Alle Leistungen",
      title: "Individuelle Lösungen",
      summary:
        "Auftragsprogrammierung für Betriebe: Tools, Skripte und Excel-Lösungen übernehmen Datenverarbeitung, Auswertungen und Klickarbeit.",
      intro:
        "Daten abtippen, Listen abgleichen, jeden Tag dieselben Klicks: Solche Arbeit kann ein Tool oder Skript übernehmen. Es wird in Ihrem Auftrag entwickelt, passend zu Ihrem Ablauf. Soll Ihr Team weiter mit Excel arbeiten, werden bestehende Excel-Tools modernisiert oder neue Tabellen und Tools in Excel gebaut. Ihre vorhandene Technik bleibt, ergänzt wird *nur, was fehlt*.",
      situationsTitle: "Wann lohnt sich eine eigene Lösung?",
      situations: [
        "Sie tippen Daten ab oder klicken jeden Tag dieselben Schritte.",
        "Ihre Programme arbeiten nicht zusammen.",
        "Ihre Standardsoftware kann eine Besonderheit Ihres Betriebs nicht.",
        "Ihr Betrieb hängt an einer gewachsenen Excel-Datei, die kaum noch jemand durchschaut.",
        "Sie haben viele Daten, aber keine Auswertung, die Ihre Fragen beantwortet.",
      ],
      responsibilitiesTitle: "Was kann ich für Sie programmieren?",
      responsibilities: [
        "Auftragsprogrammierung: Tools und Automatisierungsskripte für Datenverarbeitung und Klickarbeit",
        "Excel-Tools modernisieren oder neu erstellen: Tabellen, Formeln, Auswertungen",
        "Datenanalyse und Verarbeitung großer oder unübersichtlicher Datenmengen",
        "Schnittstellen zwischen vorhandenen Programmen",
        "Abwägen: Standardprodukt, Schnittstelle oder Eigenbau",
        "Entwicklung und Test nach klarer Aufgabenstellung",
        "Übergabe, Dokumentation und weitere Betreuung",
      ],
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Stumpfe Handarbeit erledigt ein Skript",
        "Ihre Programme arbeiten zusammen",
        "Ihre Excel-Datei rechnet nachvollziehbar und lässt sich weiter pflegen",
        "Auswertungen aus Ihren eigenen Daten beantworten Ihre Fragen",
        "Lesbarer, dokumentierter Quellcode",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Bewährte Standardsoftware wird nicht ohne Grund neu gebaut.",
        "Schnittstellen gehen nur so weit, wie die Anbieter sie zulassen.",
      ],
      processTitle: "Wie entsteht die Lösung?",
      process: [
        "Ziele und vorhandene Technik erfassen",
        "In klaren Etappen bauen und testen",
        "Einführen und weiter betreuen",
      ],
      priceLabel: "Preis",
      priceText: "Auf Anfrage. Bei festem Umfang gibt es Festpreise für einzelne Etappen.",
      referencesLabel: "Veröffentlicht nur mit Freigabe der Kunden.",
      referencesHeadline: "Einblicke aus der Praxis",
      references: [],
      ctaTitle: "Ein Tool für Ihren Ablauf anfragen",
      ctaText: "Eine kurze Beschreibung Ihres Ablaufs genügt. Im Erstgespräch klären wir, was sich automatisieren lässt.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      label: "All services",
      title: "Tailored Solutions",
      summary:
        "Contract programming for businesses: tools, scripts and Excel solutions take over data handling, reports and repetitive clicking.",
      intro:
        "Typing data over, matching lists, the same clicks every day: a tool or script can take over that work. It is developed to your order, fitted to your workflow. If your team should keep working in Excel, existing Excel tools are modernised or new spreadsheets and tools are built in Excel. Your existing technology stays; only *what is missing* is added.",
      situationsTitle: "When is a custom solution worth it?",
      situations: [
        "You type data over or click the same steps every day.",
        "Your programs do not work together.",
        "Your standard software cannot handle a quirk of your business.",
        "Your business depends on an Excel file that has grown until hardly anyone understands it.",
        "You have plenty of data but no report that answers your questions.",
      ],
      responsibilitiesTitle: "What can I build for you?",
      responsibilities: [
        "Contract programming: tools and automation scripts for data handling and repetitive clicking",
        "Modernising or building Excel tools: spreadsheets, formulas, reports",
        "Data analysis and processing of large or messy data sets",
        "Integrations between existing programs",
        "Weigh it up: off-the-shelf, integration or custom build",
        "Development and testing against a clear brief",
        "Hand-over, documentation and ongoing support",
      ],
      outcomesTitle: "What do you have afterwards?",
      outcomes: [
        "A script does the dull manual work",
        "Your programs work together",
        "Your Excel file calculates in a way you can follow and stays maintainable",
        "Reports built from your own data answer your questions",
        "Readable, documented source code",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Proven standard software is not rebuilt without reason.",
        "Integrations go only as far as the vendors allow.",
      ],
      processTitle: "How is the solution built?",
      process: [
        "Capture goals and existing technology",
        "Build and test in clear stages",
        "Roll out and keep supporting",
      ],
      priceLabel: "Price",
      priceText: "On request. Once the scope is set, fixed prices for single stages.",
      referencesLabel: "Published only with the client's approval.",
      referencesHeadline: "Examples from practice",
      references: [],
      ctaTitle: "Ask about a tool for your workflow",
      ctaText: "A short description of your workflow is enough. In the initial consultation we settle what can be automated.",
      ctaButton: "Arrange an initial consultation",
    },
  },
} satisfies ServiceDefinition;
