import type { PlatformDefinition } from "../platforms";
import { COST, REFERENCES, SHOP_COMPARISON, SOURCE } from "./shared";

/** The Shopware 6 page (`/leistungen/shopware`). */
export const shopware: PlatformDefinition = {
  id: "shopware",
  name: "Shopware 6",
  kind: "shop",
  slug: "shopware",
  seoTitle: {
    de: "Shopware 6: Shop, Theme & Fehlerbehebung | Tracht Digital",
    en: "Shopware 6: Shops, Themes and Fixes | Tracht Digital",
  },
  updatedAt: "2026-12-26",
  wikipedia: {
    de: "https://de.wikipedia.org/wiki/Shopware",
    en: "https://en.wikipedia.org/wiki/Shopware",
  },
  keywords: {
    de: ["Fehler beheben", "Shop erstellen", "Theme anpassen", "Umstieg von Shopware 5"],
    en: ["Fixing errors", "Building shops", "Themes", "Moving from Shopware 5"],
  },
  articleSlugs: ["lohnt-sich-ein-webshop", "produktpflege-per-handy"],
  sources: [SOURCE.shopwareEol, SOURCE.shopwareMigration, SOURCE.shopwareGithub, SOURCE.wooGithub],
  content: {
    de: {
      label: "Webauftritt",
      title: "Shopware-6-Shop erstellen, reparieren und anpassen",
      summary:
        "Shopware-6-Shops richte ich ein, behebe Fehler nach Updates und baue Themes, auch beim Umstieg von Shopware 5.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek richte ich Shopware-6-Shops ein, behebe Fehler nach Updates und baue Themes auf Storefront. Shops auf Shopware 5 ziehen auf Version 6 um, denn für Version 5 gibt es *seit dem 31. Juli 2024 keine Sicherheitsupdates mehr*.",
      situationsTitle: "Wann brauchen Sie Hilfe bei Shopware?",
      situations: [
        "Nach einem Update lädt die Storefront oder die Administration nicht mehr richtig.",
        "Eine Ihrer Erweiterungen verträgt sich nicht mit der neuen Version.",
        "Ihr Shop läuft noch auf Shopware 5, ohne Sicherheitsupdates.",
      ],
      offersTitle: "Was übernehme ich bei Shopware?",
      offers: [
        {
          id: "fehler-beheben",
          title: "Shopware-6-Fehler beheben",
          text: "Fehler werden systematisch eingegrenzt und an der Ursache behoben.",
          points: [
            "Fehler nach Updates",
            "Konflikte zwischen Erweiterungen",
            "Probleme bei Checkout, Zahlung oder Versand",
          ],
        },
        {
          id: "shop-erstellen",
          title: "Shopware-6-Shop erstellen",
          text: "Einrichtung eines neuen Shops oder der Umzug von Shopware 5.",
          points: [
            "Einrichtung und Verkaufskanäle",
            "Produkte anlegen oder importieren",
            "Umstieg mit dem Migrationsassistenten",
          ],
        },
        {
          id: "theme",
          title: "Shopware-6-Theme anpassen",
          text: "Das Theme baut auf Storefront auf. So bleiben Updates möglich.",
          points: [
            "Eigenes Theme statt Änderungen am Kern",
            "Farben, Schriften und Layout nach der Marke",
            "Erlebniswelten für Startseite und Aktionen",
          ],
        },
      ],
      comparison: SHOP_COMPARISON.de,
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Ihr Shop läuft auf einer unterstützten Version",
        "Sie können Updates wieder planen",
        "Das Design passt zu Ihrer Marke und übersteht Updates",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Lizenzen für Shopware-Pläne und Erweiterungen zahlen Sie direkt an den Anbieter.",
        "Beim Umstieg von Shopware 5 ziehen die Daten um, Theme und Erweiterungen entstehen neu.",
        "Tracht Digital Solutions arbeitet unabhängig und ist kein offizieller Shopware-Partner.",
      ],
      processTitle: "Wie läuft die Arbeit ab?",
      process: [
        "Sie beschreiben kurz das Problem, mit Shop-Version, falls bekannt",
        "Prüfung des Shops mit Ursache und Aufwand",
        "Updates werden auf einer Kopie getestet, dann gehen sie live",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      referencesHeadline: REFERENCES.de.headline,
      referencesLabel: REFERENCES.de.label,
      faqTitle: "Häufige Fragen zu Shopware 6",
      faq: [
        {
          q: "Shopware 5 bekommt keine Sicherheitsupdates mehr, was jetzt?",
          a: "Die Sicherheitsupdates endeten am 31. Juli 2024. Sinnvoll ist der Umstieg auf Shopware 6: Die Daten ziehen mit dem Migrationsassistenten um, Theme und Erweiterungen entstehen neu.",
        },
        {
          q: "Wer behebt Fehler nach einem Shopware-Update?",
          a: "Ob Update, Erweiterung oder Theme den Fehler auslöst, finde ich heraus und behebe die Ursache.",
        },
        {
          q: "Was kostet ein Shopware-6-Shop?",
          a: "Das hängt von Sortiment, Design und Erweiterungen ab. Abgerechnet wird nach Aufwand oder zum Festpreis. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
        },
        {
          q: "Ist Shopware 6 besser als WooCommerce?",
          a: "Das hängt von Website und Sortiment ab. WooCommerce passt, wenn Ihre Website schon mit WordPress läuft. Shopware 6 ist ein eigenständiges Shopsystem und passt bei vielen Artikeln oder mehreren Verkaufskanälen.",
        },
      ],
      ctaTitle: "Hilfe für Ihren Shopware-Shop anfragen",
      ctaText: "Schreiben Sie kurz, was nicht läuft. Shop-Version und Link helfen bei der ersten Einschätzung.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      label: "Web presence",
      title: "Building, fixing and customising Shopware 6 shops",
      summary:
        "I set up Shopware 6 shops, fix errors after updates and build themes, including the move from Shopware 5.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek, I set up Shopware 6 shops, fix errors after updates and build themes on Storefront. Shops on Shopware 5 move to version 6, because version 5 has had *no security updates since 31 July 2024*.",
      situationsTitle: "When do you need help with Shopware?",
      situations: [
        "After an update the storefront or the administration no longer loads properly.",
        "One of your extensions does not work with the new version.",
        "Your shop still runs on Shopware 5, without security updates.",
      ],
      offersTitle: "What do I take on for Shopware?",
      offers: [
        {
          id: "fix-errors",
          title: "Fixing Shopware 6 errors",
          text: "Errors are narrowed down systematically and fixed at the cause.",
          points: [
            "Errors after updates",
            "Conflicts between extensions",
            "Problems with checkout, payment or shipping",
          ],
        },
        {
          id: "build-shop",
          title: "Building a Shopware 6 shop",
          text: "Setting up a new shop, or moving it over from Shopware 5.",
          points: [
            "Setup and sales channels",
            "Adding or importing products",
            "Moving with the migration assistant",
          ],
        },
        {
          id: "theme",
          title: "Customising the Shopware 6 theme",
          text: "The theme builds on Storefront. That keeps updates possible.",
          points: [
            "A dedicated theme instead of changes to the core",
            "Colours, fonts and layout to match the brand",
            "Shopping Experiences for the home page and promotions",
          ],
        },
      ],
      comparison: SHOP_COMPARISON.en,
      outcomesTitle: "What do you have afterwards?",
      outcomes: [
        "Your shop runs on a supported version",
        "You can plan updates again",
        "The design fits your brand and survives updates",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "You pay licences for Shopware plans and extensions to the provider directly.",
        "Moving from Shopware 5 carries the data across; theme and extensions are rebuilt.",
        "Tracht Digital Solutions works independently and is not an official Shopware partner.",
      ],
      processTitle: "How does the work run?",
      process: [
        "You describe the problem briefly, with the shop version if known",
        "A review of the shop with cause and effort",
        "Updates are tested on a copy, then they go live",
      ],
      costTitle: COST.en.title,
      costText: COST.en.text,
      referencesHeadline: REFERENCES.en.headline,
      referencesLabel: REFERENCES.en.label,
      faqTitle: "Common questions about Shopware 6",
      faq: [
        {
          q: "Shopware 5 no longer gets security updates, what now?",
          a: "Security updates ended on 31 July 2024. Moving to Shopware 6 makes sense: the data moves with the migration assistant, while theme and extensions are rebuilt.",
        },
        {
          q: "Who fixes errors after a Shopware update?",
          a: "I find out whether the update, an extension or the theme triggers the error and fix the cause.",
        },
        {
          q: "What does a Shopware 6 shop cost?",
          a: "That depends on catalogue, design and extensions. Work is billed by effort or at a fixed price. Costs only arise once we agree on an assignment.",
        },
        {
          q: "Is Shopware 6 better than WooCommerce?",
          a: "That depends on your website and your catalogue. WooCommerce fits when your website already runs on WordPress. Shopware 6 is a standalone shop system and fits when you have many products or several sales channels.",
        },
      ],
      ctaTitle: "Ask for help with your Shopware shop",
      ctaText: "Write briefly what is not working. The shop version and a link help with the first assessment.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
