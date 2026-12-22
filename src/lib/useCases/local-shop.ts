import type { UseCaseDefinition } from "../useCases";
import { COST } from "../platforms/shared";

/** An online shop next to a physical store (`/leistungen/onlineshop-fuer-ladengeschaeft`). */
export const localShop: UseCaseDefinition = {
  id: "local-shop",
  slug: { de: "onlineshop-fuer-ladengeschaeft", en: "online-shop-for-local-stores" },
  service: "web-presence",
  seoTitle: {
    de: "Onlineshop für Ihr Ladengeschäft | Tracht Digital",
    en: "Online Shop for a Local Store | Tracht Digital",
  },
  updatedAt: "2026-12-22",
  platforms: ["woocommerce", "shopware"],
  references: [],
  articleSlugs: ["lohnt-sich-ein-webshop", "produktpflege-per-handy"],
  content: {
    de: {
      title: "Onlineshop für Ihr Ladengeschäft",
      summary:
        "Für Geschäfte mit Laden baue ich Onlineshops mit WooCommerce oder Shopware 6, mit Abholung im Laden, Versand und einer Produktpflege für den Alltag.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek baue ich Onlineshops für Geschäfte, die einen Laden haben. Der Shop entsteht mit WooCommerce oder Shopware 6, bietet Abholung im Laden und Versand, und die Produktpflege bleibt neben dem Ladenalltag machbar.",
      situationsTitle: "Wann lohnt sich ein Shop neben dem Laden?",
      situations: [
        "Ihre Kunden fragen, ob sie Ware auch online bestellen können.",
        "Ihr Sortiment ist nur sichtbar, wer in den Laden kommt.",
        "Sie sind unsicher, ob sich ein Shop neben dem Laden trägt.",
      ],
      offersTitle: "Was gehört zum Shop für Ihren Laden?",
      offers: [
        {
          id: "entscheidung",
          title: "Entscheidung und Auswahl",
          text: "Zuerst wird geklärt, ob und in welchem Umfang ein Shop zu Ihrem Laden passt.",
          points: [
            "Sortiment, Versand und Zahlungsarten klären",
            "WooCommerce oder Shopware 6 wählen",
            "Aufwand für die laufende Pflege abschätzen",
          ],
        },
        {
          id: "aufbau",
          title: "Aufbau des Shops",
          text: "Der Shop übernimmt die Abläufe, die Ihr Laden schon hat.",
          points: [
            "Abholung im Laden und Versand",
            "Zahlungsarten über bekannte Anbieter",
            "Platz für Rechtstexte und Pflichtangaben",
          ],
        },
        {
          id: "produktpflege",
          title: "Produktpflege",
          text: "Produkte, Preise und Bestände pflegen Sie selbst.",
          points: ["Einweisung in die Produktpflege", "Pflege auch vom Handy aus", "Updates und Betreuung des Shops"],
        },
      ],
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Ihr Sortiment ist auch online erreichbar",
        "Bestellungen kommen geordnet an",
        "Sie pflegen Produkte selbst",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Texte, Fotos und Rechtstexte kommen von Ihnen.",
        "Gebühren für Zahlungsanbieter, Hosting und Erweiterungen zahlen Sie direkt an die Anbieter.",
      ],
      processTitle: "Wie entsteht der Shop?",
      process: [
        "Sortiment, Versand und Ziele besprechen",
        "Shopsystem wählen und Shop aufbauen",
        "Einweisen, starten und weiter betreuen",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      faqTitle: "Häufige Fragen zum Shop für ein Ladengeschäft",
      faq: [
        {
          q: "Lohnt sich ein Onlineshop für ein Ladengeschäft?",
          a: "Das hängt von Sortiment, Versand und der Zeit für die Pflege ab. Im Erstgespräch gehen wir diese Punkte für Ihren Laden durch.",
        },
        {
          q: "WooCommerce oder Shopware 6?",
          a: "WooCommerce erweitert WordPress und passt, wenn Ihre Website schon damit läuft. Shopware 6 ist ein eigenständiges Shopsystem und passt, wenn der Shop das Herzstück ist, mit vielen Artikeln oder Kanälen.",
        },
        {
          q: "Können Kunden online bestellen und im Laden abholen?",
          a: "Ja. Die Abholung im Laden wird als eigene Versandart eingerichtet, neben dem Versand per Paket.",
        },
        {
          q: "Was kostet ein Onlineshop für ein Ladengeschäft?",
          a: "Das hängt von Sortiment und Funktionen ab. Vor Beginn steht ein Festpreis oder ein eigenes Angebot. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
        },
      ],
      ctaTitle: "Shop für Ihren Laden anfragen",
      ctaText: "Beschreiben Sie kurz Ihr Sortiment und wie Kunden heute bei Ihnen kaufen.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      title: "An online shop for your local store",
      summary:
        "For businesses with a store I build online shops with WooCommerce or Shopware 6, with in-store pickup, shipping and product upkeep that fits the day.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek, I build online shops for businesses that have a store. The shop runs on WooCommerce or Shopware 6, offers in-store pickup and shipping, and the product upkeep stays manageable next to running the store.",
      situationsTitle: "When does a shop next to the store pay off?",
      situations: [
        "Your customers ask whether they can order goods online too.",
        "Your range is only visible to those who come into the store.",
        "You are unsure whether a shop next to the store will carry itself.",
      ],
      offersTitle: "What does the shop for your store include?",
      offers: [
        {
          id: "decision",
          title: "Decision and choice",
          text: "First it is clear whether, and to what extent, a shop suits your store.",
          points: [
            "Settle range, shipping and payment methods",
            "Choose WooCommerce or Shopware 6",
            "Estimate the effort of ongoing upkeep",
          ],
        },
        {
          id: "build",
          title: "Building the shop",
          text: "The shop takes on the routines your store already has.",
          points: ["In-store pickup and shipping", "Payment methods through known providers", "Room for legal texts and required details"],
        },
        {
          id: "product-upkeep",
          title: "Product upkeep",
          text: "You maintain products, prices and stock yourself.",
          points: ["An introduction to product upkeep", "Upkeep from a phone too", "Updates and care of the shop"],
        },
      ],
      outcomesTitle: "What do you have afterwards?",
      outcomes: ["Your range can be reached online too", "Orders arrive in order", "You maintain products yourself"],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Texts, photos and legal texts come from you.",
        "You pay fees for payment providers, hosting and extensions directly to the providers.",
      ],
      processTitle: "How is the shop built?",
      process: [
        "Discuss range, shipping and goals",
        "Choose the shop system and build the shop",
        "Introduce it, launch and keep looking after it",
      ],
      costTitle: COST.en.title,
      costText: COST.en.text,
      faqTitle: "Common questions about a shop for a local store",
      faq: [
        {
          q: "Is an online shop worth it for a local store?",
          a: "That depends on the range, shipping and the time for upkeep. In the initial consultation we go through these points for your store.",
        },
        {
          q: "WooCommerce or Shopware 6?",
          a: "WooCommerce extends WordPress and fits when your website already runs on it. Shopware 6 is a standalone shop system and fits when the shop is the core, with many products or channels.",
        },
        {
          q: "Can customers order online and pick up in the store?",
          a: "Yes. In-store pickup is set up as a shipping method of its own, next to parcel shipping.",
        },
        {
          q: "What does an online shop for a local store cost?",
          a: "That depends on the range and the features. Work starts only after a fixed price or a quote of its own. Costs only arise once we agree on an assignment.",
        },
      ],
      ctaTitle: "Ask about a shop for your store",
      ctaText: "Describe your range briefly and how customers buy from you today.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
