import type { PlatformDefinition } from "../platforms";
import { COST, REFERENCES, SHOP_COMPARISON, SOURCE } from "./shared";

/** The WooCommerce page (`/leistungen/woocommerce`). */
export const woocommerce: PlatformDefinition = {
  id: "woocommerce",
  name: "WooCommerce",
  kind: "shop",
  slug: "woocommerce",
  seoTitle: {
    de: "WooCommerce: Shop erstellen & Fehler beheben | Tracht Digital",
    en: "WooCommerce: Shop Builds, Themes and Fixes | Tracht Digital",
  },
  updatedAt: "2026-12-02",
  wikipedia: {
    de: "https://de.wikipedia.org/wiki/WooCommerce",
    en: "https://en.wikipedia.org/wiki/WooCommerce",
  },
  keywords: {
    de: ["Fehler beheben", "Shop erstellen", "Theme anpassen"],
    en: ["Fixing errors", "Building shops", "Themes"],
  },
  articleSlugs: ["lohnt-sich-ein-webshop", "produktpflege-per-handy"],
  sources: [SOURCE.childThemes, SOURCE.wooGithub, SOURCE.shopwareGithub],
  content: {
    de: {
      label: "Webauftritt",
      title: "WooCommerce-Shop erstellen, reparieren und anpassen",
      summary:
        "WooCommerce-Shops baue ich neu, behebe Fehler und passe Themes update-sicher an, mit Sitz in Schwarzenbek bei Hamburg.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg suche ich Fehler in WooCommerce-Shops an der Ursache, richte neue Shops für den deutschen Markt ein und lege Änderungen am Design in ein Child-Theme, damit sie *das nächste Update überstehen*.",
      situationsTitle: "Wann brauchen Sie Hilfe bei WooCommerce?",
      situations: [
        "Nach einem Update zeigt Ihr Shop eine weiße Seite oder einen kritischen Fehler.",
        "Ihre Kunden brechen im Checkout ab, weil Zahlung oder Versand nicht funktionieren.",
        "Ihr Shop lädt langsam, und niemand weiß, warum.",
      ],
      offersTitle: "Was übernehme ich bei WooCommerce?",
      offers: [
        {
          id: "fehler-beheben",
          title: "WooCommerce-Fehler beheben",
          text: "Gesucht wird die Ursache, statt nur das Symptom zu überdecken.",
          points: [
            "Weiße Seite oder kritischer Fehler nach Updates",
            "Probleme in Warenkorb, Checkout oder Zahlung",
            "Plugin-Konflikte und langsame Ladezeiten",
          ],
        },
        {
          id: "shop-erstellen",
          title: "WooCommerce-Shop erstellen",
          text: "Einrichtung des Shops auf WordPress, bereit für den deutschen Markt.",
          points: [
            "WordPress und WooCommerce einrichten",
            "Produkte anlegen oder importieren",
            "Zahlung, Versand und rechtliche Grundlagen, z. B. mit Germanized",
          ],
        },
        {
          id: "theme",
          title: "WooCommerce-Theme anpassen",
          text: "Änderungen kommen in ein Child-Theme, so bleiben Updates möglich.",
          points: [
            "Design passend zur Marke",
            "Produktseiten, Kategorien und Warenkorb",
            "Für Handy und kurze Ladezeiten",
          ],
        },
      ],
      comparison: SHOP_COMPARISON.de,
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Ihr Shop läuft wieder, mit klarer Ursache",
        "Ihre Kunden kommen ohne Hürden durch den Checkout",
        "Das Design übersteht das nächste Update",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Rechtstexte liefert eine Kanzlei oder ein Rechtstexte-Dienst, eingebaut werden sie hier.",
        "Gebühren und Premium-Plugins zahlen Sie direkt an den Anbieter.",
        "Tracht Digital Solutions arbeitet unabhängig und ist kein offizieller Partner von WooCommerce oder Automattic.",
      ],
      processTitle: "Wie läuft die Arbeit ab?",
      process: [
        "Sie beschreiben kurz das Problem, gern mit Link",
        "Prüfung des Shops mit Ursache und Aufwand",
        "Änderungen werden auf einer Kopie getestet, dann gehen sie live",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      referencesHeadline: REFERENCES.de.headline,
      referencesLabel: REFERENCES.de.label,
      faqTitle: "Häufige Fragen zu WooCommerce",
      faq: [
        {
          q: "Wer behebt Fehler in einem WooCommerce-Shop?",
          a: "Die Ursache finde ich (meist ein Plugin, ein Update oder das Theme) und behebe sie.",
        },
        {
          q: "Was kostet ein WooCommerce-Shop?",
          a: "Das hängt von Produkten, Zahlungsarten und Design ab. Abgerechnet wird nach Aufwand oder zum Festpreis. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
        },
        {
          q: "Bleiben Anpassungen bei Theme-Updates erhalten?",
          a: "Ja, wenn sie in einem Child-Theme stehen. Genau so werden sie eingebaut.",
        },
        {
          q: "Für wen ist WooCommerce das richtige Shopsystem?",
          a: "Für Betriebe, die schon WordPress nutzen. Bei großen Sortimenten lohnt der Vergleich mit Shopware 6.",
        },
      ],
      ctaTitle: "Hilfe für Ihren WooCommerce-Shop anfragen",
      ctaText: "Schreiben Sie kurz, was nicht läuft, und schicken Sie den Link zum Shop mit.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      label: "Web presence",
      title: "Building, fixing and customising WooCommerce shops",
      summary:
        "I build WooCommerce shops, fix errors and customise themes in an update-safe way, based in Schwarzenbek near Hamburg.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek near Hamburg, I trace errors in WooCommerce shops to their cause, set up new shops for the German market and keep design changes in a child theme, so they *survive the next update*.",
      situationsTitle: "When do you need help with WooCommerce?",
      situations: [
        "After an update your shop shows a white page or a critical error.",
        "Your customers abandon checkout because payment or shipping does not work.",
        "Your shop loads slowly, and nobody knows why.",
      ],
      offersTitle: "What do I take on for WooCommerce?",
      offers: [
        {
          id: "fix-errors",
          title: "Fixing WooCommerce errors",
          text: "The cause is tracked down instead of covering up the symptom.",
          points: [
            "White page or critical error after updates",
            "Problems in cart, checkout or payment",
            "Plugin conflicts and slow loading times",
          ],
        },
        {
          id: "build-shop",
          title: "Building a WooCommerce shop",
          text: "Setting up the shop on WordPress, ready for the German market.",
          points: [
            "Setting up WordPress and WooCommerce",
            "Adding or importing products",
            "Payment, shipping and legal essentials, e.g. with Germanized",
          ],
        },
        {
          id: "theme",
          title: "Customising the WooCommerce theme",
          text: "Changes go into a child theme, so updates stay possible.",
          points: [
            "A design that fits the brand",
            "Product pages, categories and cart",
            "Built for phones and short loading times",
          ],
        },
      ],
      comparison: SHOP_COMPARISON.en,
      outcomesTitle: "What do you have afterwards?",
      outcomes: [
        "Your shop works again, with a clear cause",
        "Your customers get through checkout without obstacles",
        "The design survives the next update",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Legal texts come from a law firm or a legal text service, they are put in place here.",
        "You pay fees and premium plugins to the provider directly.",
        "Tracht Digital Solutions works independently and is not an official partner of WooCommerce or Automattic.",
      ],
      processTitle: "How does the work run?",
      process: [
        "You describe the problem briefly, a link helps",
        "A review of the shop with cause and effort",
        "Changes are tested on a copy, then they go live",
      ],
      costTitle: COST.en.title,
      costText: COST.en.text,
      referencesHeadline: REFERENCES.en.headline,
      referencesLabel: REFERENCES.en.label,
      faqTitle: "Common questions about WooCommerce",
      faq: [
        {
          q: "Who fixes errors in a WooCommerce shop?",
          a: "I find the cause (usually a plugin, an update or the theme) and fix it.",
        },
        {
          q: "What does a WooCommerce shop cost?",
          a: "That depends on products, payment methods and design. Work is billed by effort or at a fixed price. Costs only arise once we agree on an assignment.",
        },
        {
          q: "Do customisations survive theme updates?",
          a: "Yes, if they live in a child theme. That is how they are built.",
        },
        {
          q: "Who is WooCommerce the right shop system for?",
          a: "For businesses that already use WordPress. With a large catalogue it is worth comparing Shopware 6.",
        },
      ],
      ctaTitle: "Ask for help with your WooCommerce shop",
      ctaText: "Write briefly what is not working and include the link to the shop.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
