import type { UseCaseDefinition } from "../useCases";
import { COST } from "../platforms/shared";

/** Automating repetitive office work (`/leistungen/bueroarbeit-automatisieren`). */
export const automation: UseCaseDefinition = {
  id: "automation",
  slug: { de: "bueroarbeit-automatisieren", en: "automate-office-work" },
  service: "solutions",
  seoTitle: {
    de: "Wiederkehrende Büroarbeit automatisieren | Tracht Digital",
    en: "Automate Repetitive Office Work | Tracht Digital",
  },
  updatedAt: "2026-12-22",
  platforms: [],
  references: [],
  articleSlugs: [],
  content: {
    de: {
      title: "Wiederkehrende Büroarbeit automatisieren",
      summary:
        "Daten abtippen, Listen abgleichen, täglich dieselben Klicks: Diese Arbeit übernimmt ein Skript oder Tool, das für Ihren Ablauf entwickelt wird.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek entwickle ich Skripte und kleine Tools, die wiederkehrende Büroarbeit übernehmen: Daten von einem Programm ins nächste bringen, Listen abgleichen, Auswertungen erstellen. Gebaut wird nach Ihrem Ablauf und getestet mit Ihren eigenen Daten.",
      situationsTitle: "Wann lohnt sich eine Automatisierung?",
      situations: [
        "Jemand überträgt täglich Daten aus einer Liste in ein anderes Programm.",
        "Zwei Programme arbeiten nicht zusammen, und Handarbeit füllt die Lücke.",
        "Eine gewachsene Excel-Datei durchschaut kaum noch jemand.",
      ],
      offersTitle: "Was gehört zur Automatisierung?",
      offers: [
        {
          id: "pruefen",
          title: "Prüfen, was sich lohnt",
          text: "Nicht jede Handarbeit lohnt ein Skript. Das wird vorher geklärt.",
          points: [
            "Ablauf und Datenmengen erfassen",
            "Standardprodukt, Schnittstelle oder Eigenbau abwägen",
            "Aufwand und Nutzen gegenüberstellen",
          ],
        },
        {
          id: "bauen",
          title: "Skript oder Tool bauen",
          text: "Gebaut wird in klaren Etappen, jede davon getestet.",
          points: [
            "Datenübernahme zwischen Programmen",
            "Abgleich und Auswertung von Listen",
            "Excel-Dateien, die nachvollziehbar rechnen",
          ],
        },
        {
          id: "uebergabe",
          title: "Übergabe und Betreuung",
          text: "Nach der Übergabe wissen Sie, was das Skript tut und wo.",
          points: [
            "Test mit Ihren eigenen Daten",
            "Dokumentation und lesbarer Quellcode",
            "Anpassung, wenn sich ein Programm ändert",
          ],
        },
      ],
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Stumpfe Handarbeit erledigt ein Skript",
        "Ihre Programme arbeiten zusammen",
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
      costTitle: COST.de.title,
      costText: COST.de.text,
      faqTitle: "Häufige Fragen zur Automatisierung",
      faq: [
        {
          q: "Welche Arbeit lässt sich automatisieren?",
          a: "Arbeit, die regelmäßig nach denselben Regeln abläuft: Daten übertragen, Listen abgleichen, Berichte erstellen. Entscheidungen mit vielen Ausnahmen bleiben besser bei Menschen.",
        },
        {
          q: "Brauchen wir dafür neue Software?",
          a: "Meist nicht. Oft verbindet ein Skript die Programme, die Sie schon haben, oder eine bestehende Excel-Datei wird überarbeitet.",
        },
        {
          q: "Was passiert, wenn sich ein Programm ändert?",
          a: "Ändert ein Anbieter seine Schnittstelle, wird das Skript angepasst. Die Dokumentation zeigt, was es tut und an welcher Stelle.",
        },
        {
          q: "Was kostet eine Automatisierung?",
          a: "Bei festem Umfang gibt es Festpreise für einzelne Etappen. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
        },
      ],
      ctaTitle: "Automatisierung für Ihren Ablauf anfragen",
      ctaText: "Beschreiben Sie kurz, welche Arbeit sich jede Woche wiederholt.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      title: "Automate repetitive office work",
      summary:
        "Typing up data, matching lists, the same clicks every day: a script or tool developed for your routine takes this work off your hands.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek, I develop scripts and small tools that take over repetitive office work: moving data from one program to the next, matching lists, producing reports. They are built around your routine and tested with your own data.",
      situationsTitle: "When does automation pay off?",
      situations: [
        "Someone copies data from a list into another program every day.",
        "Two programs do not work together, and manual work fills the gap.",
        "A spreadsheet that has grown over the years is hard for anyone to follow.",
      ],
      offersTitle: "What does automation include?",
      offers: [
        {
          id: "assess",
          title: "Checking what pays off",
          text: "Not every manual task is worth a script. That is settled first.",
          points: ["Record the routine and data volumes", "Weigh standard product, interface or a build of its own", "Set effort against benefit"],
        },
        {
          id: "build",
          title: "Building the script or tool",
          text: "It is built in clear stages, each one tested.",
          points: ["Moving data between programs", "Matching and evaluating lists", "Spreadsheets whose calculations can be followed"],
        },
        {
          id: "handover",
          title: "Handover and care",
          text: "After the handover you know what the script does and where.",
          points: ["Tests with your own data", "Documentation and readable source code", "Adjustments when a program changes"],
        },
      ],
      outcomesTitle: "What do you have afterwards?",
      outcomes: ["A script does the tedious manual work", "Your programs work together", "Readable, documented source code"],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Proven standard software is not rebuilt without a reason.",
        "Interfaces go only as far as the providers allow.",
      ],
      processTitle: "How is the solution built?",
      process: ["Record goals and existing technology", "Build and test in clear stages", "Introduce it and keep looking after it"],
      costTitle: COST.en.title,
      costText: COST.en.text,
      faqTitle: "Common questions about automation",
      faq: [
        {
          q: "Which work can be automated?",
          a: "Work that runs regularly by the same rules: transferring data, matching lists, producing reports. Decisions with many exceptions are better left to people.",
        },
        {
          q: "Do we need new software for this?",
          a: "Usually not. Often a script connects the programs you already have, or an existing spreadsheet is reworked.",
        },
        {
          q: "What happens when a program changes?",
          a: "If a provider changes its interface, the script is adjusted. The documentation shows what it does and where.",
        },
        {
          q: "What does automation cost?",
          a: "With a fixed scope there are fixed prices for individual stages. Costs only arise once we agree on an assignment.",
        },
      ],
      ctaTitle: "Ask about automating your routine",
      ctaText: "Describe briefly which work repeats every week.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
