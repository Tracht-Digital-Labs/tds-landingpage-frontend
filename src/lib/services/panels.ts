import type { ServiceDefinition } from "../services";

/** The service at `/leistungen/kundenportale`. */
export const panels = {
  // The headline service since 2026-10-06: one panel per business — orders,
  // customers, appointments and reports in one place, with logins for the
  // team and a portal for the customers. It is built on the same panel
  // platform this studio runs itself (admin + customer portal), which is
  // why the copy may say "a proven base" without inventing a reference.
  id: "panels",
  number: "01",
  cmsKey: "service_panels",
  slug: { de: "kundenportale", en: "customer-portals" },
  seoTitle: {
    de: "Kundenportal & Verwaltungspanel erstellen lassen | Tracht Digital",
    en: "Customer Portal & Admin Panel Development | Tracht Digital",
  },
  seoDescription: {
    de: "Kundenportal und Verwaltungspanel erstellen lassen: Aufträge, Kunden und Termine in einem System. Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg.",
    en: "Customer portal and admin panel development: orders, customers and appointments in one system. Tracht Digital Solutions based in Schwarzenbek near Hamburg.",
  },
  // 2026-10-12: the point is structure — from project management to
  // automation, in one system the business runs on.
  updatedAt: "2026-12-02",
  keywords: {
    de: ["Kundenportal", "Projektmanagement", "Automatisierung", "Verwaltungspanel"],
    en: ["Customer portal", "Project management", "Automation", "Admin panel"],
  },
  tagline: {
    de: "Betrieb strukturieren, vom Projekt bis zur Automatisierung",
    en: "Structure the business, from projects to automation",
  },
  image: "/images/services/05-kundenportale-editorial.webp",
  fallback: {
    de: {
      label: "Alle Leistungen",
      title: "Kundenportale & Verwaltungspanels",
      summary:
        "Projekte, Kunden, Aufträge und Unterlagen in einer Weboberfläche, mit Zugängen für Ihr Team und Ihre Kunden und automatischen Erinnerungen.",
      intro:
        "Laufen in Ihrem Betrieb Tabellen, Mails und Notizen nebeneinander? Ein Panel bringt *Struktur* hinein: Projekte, Aufgaben, Kunden und Unterlagen an einem Ort, wiederkehrende Schritte laufen automatisch. Ihr Team sieht, was zu tun ist, Ihre Kunden finden ihre Unterlagen selbst. Grundlage ist ein erprobtes System, das Tracht Digital Solutions selbst einsetzt, kein Neubau von null.",
      situationsTitle: "Wann lohnt sich ein Kundenportal?",
      situations: [
        "Ihre Aufträge und Kundendaten liegen verteilt in Tabellen, Mails und Ordnern.",
        "Ihre Kunden fragen nach Informationen, die sie selbst abrufen könnten.",
        "Ihnen fehlt ein Überblick über den aktuellen Stand.",
      ],
      responsibilitiesTitle: "Was kann ein Panel für Ihren Betrieb?",
      responsibilities: [
        "Projektmanagement, Kunden, Aufträge und Unterlagen in einem System",
        "Automatisierungen für wiederkehrende Schritte, z. B. Erinnerungen und Status-Mails",
        "Rollen und sichere Logins für Team und Kunden",
        "Datenübernahme, Einführung und laufende Betreuung",
      ],
      outcomesTitle: "Was ändert sich im Alltag?",
      outcomes: [
        "Sie sehen den aktuellen Stand auf einen Blick",
        "Sie finden alle wichtigen Informationen an einem Ort, auch mobil",
        "Ihre Kunden erledigen Anfragen selbst im Portal",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Buchhaltung und Lohn bleiben in Ihren bewährten Programmen.",
        "Was ein fertiges Programm gut kann, wird nicht nachgebaut.",
      ],
      processTitle: "Wie entsteht Ihr Panel?",
      process: [
        "Abläufe und Rollen erfassen",
        "Mit dem Wichtigsten starten, dann erweitern",
        "Einführen, schulen und weiter betreuen",
      ],
      priceLabel: "Preis",
      priceText: "Auf Anfrage. Bei festem Umfang gibt es Festpreise für einzelne Ausbaustufen.",
      referencesLabel: "Veröffentlicht nur mit Freigabe der Kunden.",
      referencesHeadline: "Einblicke aus der Praxis",
      references: [],
      ctaTitle: "Verwaltungspanel anfragen",
      ctaText: "Im Erstgespräch sehen Sie, wie ein Panel für Ihren Betrieb aussehen kann.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      label: "All services",
      title: "Customer Portals & Admin Panels",
      summary:
        "Projects, customers, orders and documents in one web interface, with logins for your team and your customers and automatic reminders.",
      intro:
        "Does your business run spreadsheets, emails and notes side by side? A panel brings *structure*: projects, tasks, customers and documents in one place, recurring steps run automatically. Your team sees what needs doing, your customers find their documents themselves. It is built on a proven system that Tracht Digital Solutions runs itself, not from scratch.",
      situationsTitle: "When is a customer portal worth it?",
      situations: [
        "Your orders and customer data are spread across spreadsheets, emails and folders.",
        "Your customers ask for information they could look up themselves.",
        "You lack an overview of where things stand.",
      ],
      responsibilitiesTitle: "What can a panel do for your business?",
      responsibilities: [
        "Project management, customers, orders and documents in one system",
        "Automation for recurring steps, e.g. reminders and status emails",
        "Roles and secure logins for team and customers",
        "Data migration, rollout and ongoing support",
      ],
      outcomesTitle: "What changes day to day?",
      outcomes: [
        "You see where things stand at a glance",
        "You find all important information in one place, on mobile too",
        "Your customers handle requests themselves in the portal",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Accounting and payroll stay in the programs you already trust.",
        "What a ready-made program does well is not rebuilt.",
      ],
      processTitle: "How is your panel built?",
      process: [
        "Capture workflows and roles",
        "Start with what matters most, then extend",
        "Roll out, train and keep supporting",
      ],
      priceLabel: "Price",
      priceText: "On request. Once the scope is set, fixed prices for single stages.",
      referencesLabel: "Published only with the client's approval.",
      referencesHeadline: "Examples from practice",
      references: [],
      ctaTitle: "Ask about an admin panel",
      ctaText: "In an initial consultation you see what a panel for your business can look like.",
      ctaButton: "Arrange an initial consultation",
    },
  },
} satisfies ServiceDefinition;
