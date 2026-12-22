import type { UseCaseDefinition } from "../useCases";
import { COST } from "../platforms/shared";

/** Introducing digital bookkeeping (`/leistungen/digitale-buchfuehrung-einfuehren`). */
export const digitalBookkeeping: UseCaseDefinition = {
  id: "digital-bookkeeping",
  slug: { de: "digitale-buchfuehrung-einfuehren", en: "digital-bookkeeping-setup" },
  service: "process",
  seoTitle: {
    de: "Digitale Buchführung im Betrieb einführen | Tracht Digital",
    en: "Set Up Digital Bookkeeping | Tracht Digital",
  },
  updatedAt: "2026-12-22",
  platforms: [],
  references: [],
  articleSlugs: [],
  content: {
    de: {
      title: "Digitale Buchführung im Betrieb einführen",
      summary:
        "Belege und Rechnungen laufen digital in die Buchführung und zur Kanzlei. Das passende Werkzeug wähle ich mit Ihnen aus und richte es ein.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek führe ich digitale Buchführung in Betrieben ein. Belege und Rechnungen werden digital erfasst, liegen geordnet im System und gehen an die Kanzlei, ohne Papierstapel und ohne doppeltes Abtippen.",
      situationsTitle: "Wann lohnt sich die Umstellung?",
      situations: [
        "Belege und Rechnungen wandern auf Papier oder per E-Mail hin und her.",
        "Am Monatsende wird ein Ordner für die Kanzlei zusammengesucht.",
        "Dieselben Rechnungsdaten werden mehrfach eingetippt.",
      ],
      offersTitle: "Was gehört zur Einführung?",
      offers: [
        {
          id: "ablauf",
          title: "Ablauf und Werkzeug",
          text: "Zuerst wird aufgenommen, welchen Weg ein Beleg heute nimmt.",
          points: [
            "Belegwege mit dem Team erfassen",
            "Werkzeug passend zur Kanzlei auswählen",
            "Zeitfresser und Fehlerquellen benennen",
          ],
        },
        {
          id: "einrichtung",
          title: "Einrichtung",
          text: "Das Werkzeug wird an Ihre Abläufe angepasst.",
          points: [
            "Belege per Handy oder E-Mail erfassen",
            "Rechnungen digital schreiben und ablegen",
            "Übergabe an die Kanzlei einrichten",
          ],
        },
        {
          id: "einfuehrung",
          title: "Einführung im Team",
          text: "Alle, die mit Belegen zu tun haben, kennen danach denselben Weg.",
          points: ["Einweisung im Team", "Ein Ablauf für alle", "Nachbessern nach den ersten Wochen"],
        },
      ],
      outcomesTitle: "Was ist danach anders?",
      outcomes: [
        "Sie geben Daten nur noch einmal ein",
        "Abtippfehler fallen weg",
        "Belege finden Sie im System statt im Postfach",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Die Buchführung selbst und die Steuerberatung bleiben bei Ihrer Kanzlei.",
        "Gebühren für das Buchhaltungsprogramm zahlen Sie direkt an den Anbieter.",
      ],
      processTitle: "Wie läuft die Umstellung ab?",
      process: [
        "Ablauf mitverfolgen und dokumentieren",
        "Die größten Zeitfresser zuerst angehen",
        "Einführen und bei Bedarf nachbessern",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      faqTitle: "Häufige Fragen zur digitalen Buchführung",
      faq: [
        {
          q: "Welches Buchhaltungsprogramm passt zu unserem Betrieb?",
          a: "Das hängt davon ab, womit Ihre Kanzlei arbeitet und wie viele Belege anfallen. Die Auswahl treffen wir gemeinsam mit Blick auf beides.",
        },
        {
          q: "Übernehmen Sie auch die Buchführung?",
          a: "Nein. Die Buchführung und die Steuerberatung bleiben bei Ihrer Kanzlei. Meine Aufgabe ist, dass Belege digital und vollständig dort ankommen.",
        },
        {
          q: "Was passiert mit unseren Papierbelegen?",
          a: "Neue Belege werden ab dem Start digital erfasst. Wie ältere Belege aufbewahrt werden, klären Sie mit Ihrer Kanzlei.",
        },
        {
          q: "Was kostet die Einführung?",
          a: "Sobald Ablauf und Ziel klar sind, gibt es einen Festpreis. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
        },
      ],
      ctaTitle: "Umstellung auf digitale Belege anfragen",
      ctaText: "Beschreiben Sie kurz, wie Belege heute in Ihrem Betrieb zur Kanzlei kommen.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      title: "Set up digital bookkeeping in your business",
      summary:
        "Receipts and invoices flow digitally into the books and to your accountant: I choose the right tool with you, set it up and introduce it.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek, I introduce digital bookkeeping in businesses. Receipts and invoices are captured digitally, filed in order and passed to the accountant, without stacks of paper and without typing things twice.",
      situationsTitle: "When is the switch worth it?",
      situations: [
        "Receipts and invoices travel back and forth on paper or by e-mail.",
        "At the end of the month someone gathers a folder for the accountant.",
        "The same invoice data is typed in several times.",
      ],
      offersTitle: "What does the introduction include?",
      offers: [
        {
          id: "routine",
          title: "Routine and tool",
          text: "First the path a receipt takes today is recorded.",
          points: ["Record receipt paths with the team", "Choose a tool that suits the accountant", "Name time sinks and sources of error"],
        },
        {
          id: "setup",
          title: "Setup",
          text: "The tool is fitted to your routines.",
          points: ["Capture receipts by phone or e-mail", "Write and file invoices digitally", "Set up the handover to the accountant"],
        },
        {
          id: "rollout",
          title: "Rollout in the team",
          text: "Everyone who handles receipts knows the same path afterwards.",
          points: ["Introduction for the team", "One routine for everyone", "Adjustments after the first weeks"],
        },
      ],
      outcomesTitle: "What is different afterwards?",
      outcomes: ["You enter data only once", "Typing errors disappear", "You find receipts in the system instead of the inbox"],
      boundariesTitle: "What is not included?",
      boundaries: [
        "The bookkeeping itself and tax advice stay with your accountant.",
        "You pay fees for the accounting program directly to the provider.",
      ],
      processTitle: "How does the switch run?",
      process: ["Follow and document the routine", "Tackle the biggest time sinks first", "Introduce it and adjust where needed"],
      costTitle: COST.en.title,
      costText: COST.en.text,
      faqTitle: "Common questions about digital bookkeeping",
      faq: [
        {
          q: "Which accounting program suits our business?",
          a: "That depends on what your accountant works with and how many receipts come in. We make the choice together with both in view.",
        },
        {
          q: "Do you do the bookkeeping as well?",
          a: "No. The bookkeeping and tax advice stay with your accountant. I make sure receipts arrive there digitally and complete.",
        },
        {
          q: "What happens to our paper receipts?",
          a: "New receipts are captured digitally from the start. How older receipts are kept is something you settle with your accountant.",
        },
        {
          q: "What does the introduction cost?",
          a: "Once the routine and the goal are clear, there is a fixed price. Costs only arise once we agree on an assignment.",
        },
      ],
      ctaTitle: "Ask about switching to digital receipts",
      ctaText: "Describe briefly how receipts reach your accountant today.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
