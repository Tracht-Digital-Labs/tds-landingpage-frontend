import type { UseCaseDefinition } from "../useCases";
import { COST } from "../platforms/shared";

/** A customer portal instead of spreadsheets and e-mail (`/leistungen/kundenportal-statt-excel`). */
export const customerPortal: UseCaseDefinition = {
  id: "customer-portal",
  slug: { de: "kundenportal-statt-excel", en: "customer-portal-instead-of-spreadsheets" },
  service: "panels",
  seoTitle: {
    de: "Kundenportal statt Excel-Listen | Tracht Digital",
    en: "Customer Portal Instead of Spreadsheets | Tracht Digital",
  },
  updatedAt: "2026-12-26",
  platforms: [],
  references: [],
  articleSlugs: ["konzept-vor-umsetzung"],
  content: {
    de: {
      title: "Kundenportal statt Excel-Listen und E-Mails",
      summary:
        "Aufträge, Kunden und Unterlagen aus verstreuten Tabellen und Postfächern bringe ich in ein Kundenportal, mit Zugängen für Ihr Team und Ihre Kunden.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek baue ich Kundenportale und Verwaltungspanels für Betriebe, deren Aufträge in Excel-Listen, E-Mails und Ordnern verteilt sind. Daraus wird ein System mit Zugängen für Team und Kunden, das wiederkehrende Schritte wie Erinnerungen selbst erledigt.",
      situationsTitle: "Wann reichen Listen und E-Mails nicht mehr?",
      situations: [
        "Mehrere Excel-Listen beschreiben denselben Auftrag, und keine ist aktuell.",
        "Kunden fragen per E-Mail nach dem Stand oder nach Unterlagen.",
        "Nur eine Person weiß, wo welche Information liegt.",
      ],
      offersTitle: "Was gehört zum Umstieg auf ein Portal?",
      offers: [
        {
          id: "bestand",
          title: "Bestand übernehmen",
          text: "Ihre vorhandenen Listen und Abläufe sind der Ausgangspunkt.",
          points: [
            "Tabellen, Felder und Abläufe erfassen",
            "Daten aus Excel übernehmen",
            "Rollen für Team und Kunden festlegen",
          ],
        },
        {
          id: "portal",
          title: "Portal aufbauen",
          text: "Das Portal startet mit dem Wichtigsten und wächst danach.",
          points: [
            "Aufträge, Kunden und Unterlagen an einem Ort",
            "Sichere Logins für Team und Kunden",
            "Erinnerungen und Status-Mails automatisch",
          ],
        },
        {
          id: "einfuehrung",
          title: "Einführung und Betreuung",
          text: "Ihr Team arbeitet von Anfang an im Portal mit.",
          points: ["Schulung im Team", "Anpassungen nach den ersten Wochen", "Laufende Betreuung"],
        },
      ],
      outcomesTitle: "Was ändert sich im Alltag?",
      outcomes: [
        "Sie sehen zu jedem Auftrag den aktuellen Stand",
        "Alle wichtigen Informationen liegen an einem Ort, auch mobil",
        "Ihre Kunden erledigen Anfragen selbst im Portal",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Buchhaltung und Lohn bleiben in Ihren bisherigen Programmen.",
        "Was ein fertiges Programm gut kann, wird nicht nachgebaut.",
      ],
      processTitle: "Wie entsteht das Portal?",
      process: [
        "Abläufe und Rollen erfassen",
        "Mit dem Wichtigsten starten, dann erweitern",
        "Einführen, schulen und weiter betreuen",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      faqTitle: "Häufige Fragen zum Kundenportal",
      faq: [
        {
          q: "Wann reicht Excel nicht mehr aus?",
          a: "Wenn mehrere Personen an denselben Daten arbeiten, Stände auseinanderlaufen oder Kunden Informationen per E-Mail erfragen. Dann spart ein gemeinsames System Rückfragen.",
        },
        {
          q: "Lassen sich unsere Excel-Daten übernehmen?",
          a: "Ja. Die Daten werden geprüft, bereinigt und ins Portal übernommen, bevor Ihr Team damit arbeitet.",
        },
        {
          q: "Gibt es dafür nicht fertige Software?",
          a: "Oft ja, und dann ist sie meist die bessere Wahl. Ein eigenes Portal lohnt sich, wenn Ihre Abläufe nicht in ein Standardprogramm passen. Das klären wir vorher.",
        },
        {
          q: "Was kostet ein Kundenportal?",
          a: "Das hängt von Abläufen und Rollen ab. Bei festem Umfang gibt es Festpreise für einzelne Ausbaustufen. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
        },
      ],
      ctaTitle: "Kundenportal anfragen",
      ctaText: "Beschreiben Sie kurz, welche Listen und Abläufe heute nebeneinander laufen.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      title: "A customer portal instead of spreadsheets and e-mail",
      summary:
        "I bring orders, customers and documents out of scattered spreadsheets and inboxes into a customer portal, with access for your team and your customers.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek, I build customer portals and admin panels for businesses whose orders are spread across spreadsheets, e-mails and folders. They become one system with access for team and customers that handles recurring steps such as reminders on its own.",
      situationsTitle: "When are lists and e-mails no longer enough?",
      situations: [
        "Several spreadsheets describe the same order, and none is current.",
        "Customers ask by e-mail for the status or for documents.",
        "Only one person knows where which information is.",
      ],
      offersTitle: "What does the move to a portal include?",
      offers: [
        {
          id: "existing-data",
          title: "Taking over what exists",
          text: "Your existing lists and routines are the starting point.",
          points: ["Record tables, fields and routines", "Import data from spreadsheets", "Define roles for team and customers"],
        },
        {
          id: "portal",
          title: "Building the portal",
          text: "The portal starts with what matters most and grows from there.",
          points: [
            "Orders, customers and documents in one place",
            "Secure logins for team and customers",
            "Reminders and status e-mails sent automatically",
          ],
        },
        {
          id: "rollout",
          title: "Rollout and care",
          text: "Your team works in the portal from the start.",
          points: ["Training for the team", "Adjustments after the first weeks", "Ongoing care"],
        },
      ],
      outcomesTitle: "What changes day to day?",
      outcomes: [
        "You see the current status of every order",
        "All important information is in one place, on mobile too",
        "Your customers handle requests themselves in the portal",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Accounting and payroll stay in the programs you rely on.",
        "What a ready-made program does well is not rebuilt.",
      ],
      processTitle: "How is the portal built?",
      process: ["Record routines and roles", "Start with what matters most, then extend", "Introduce, train and keep looking after it"],
      costTitle: COST.en.title,
      costText: COST.en.text,
      faqTitle: "Common questions about a customer portal",
      faq: [
        {
          q: "When is a spreadsheet no longer enough?",
          a: "When several people work on the same data, versions drift apart or customers ask for information by e-mail. Then a shared system saves the back and forth.",
        },
        {
          q: "Can our spreadsheet data be imported?",
          a: "Yes. The data is checked, cleaned and imported into the portal before your team works with it.",
        },
        {
          q: "Is there not ready-made software for this?",
          a: "Often there is, and then it is usually the better choice. A portal of your own pays off when your routines do not fit a standard program. We settle that first.",
        },
        {
          q: "What does a customer portal cost?",
          a: "That depends on the routines and roles. With a fixed scope there are fixed prices for individual stages. Costs only arise once we agree on an assignment.",
        },
      ],
      ctaTitle: "Ask about a customer portal",
      ctaText: "Describe briefly which lists and routines run side by side today.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
