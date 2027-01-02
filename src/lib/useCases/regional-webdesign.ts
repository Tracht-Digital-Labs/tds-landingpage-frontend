import type { UseCaseDefinition } from "../useCases";
import { COST } from "../platforms/shared";

/** Web design for businesses near the office (`/leistungen/webdesign-schwarzenbek`). */
export const regionalWebdesign: UseCaseDefinition = {
  id: "regional-webdesign",
  slug: { de: "webdesign-schwarzenbek", en: "web-design-schwarzenbek" },
  service: "web-presence",
  seoTitle: {
    de: "Webdesign Schwarzenbek & Herzogtum Lauenburg | Tracht Digital",
    en: "Web Design in Schwarzenbek near Hamburg | Tracht Digital",
  },
  updatedAt: "2026-12-30",
  platforms: ["wordpress", "typo3"],
  references: [],
  articleSlugs: ["website-fuenf-dinge-die-fehlen", "konzept-vor-umsetzung"],
  content: {
    de: {
      title: "Webdesign in Schwarzenbek und im Kreis Herzogtum Lauenburg",
      summary:
        "Webdesign mit Sitz in Schwarzenbek: Websites für Betriebe im Kreis Herzogtum Lauenburg, mit Gespräch vor Ort und einer festen Ansprechperson.",
      answer:
        "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek entwirft und baut Julian Tracht Websites für Betriebe im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg. Das erste Gespräch findet auf Wunsch in Ihrem Betrieb statt. Planung, Umsetzung und spätere Betreuung bleiben in einer Hand.",
      situationsTitle: "Wann hilft Webdesign aus der Nähe?",
      situations: [
        "Sie möchten Ihren Betrieb zeigen, statt ihn am Telefon zu beschreiben.",
        "Ihre Kunden kommen aus der Umgebung und finden online zuerst andere Anbieter.",
        "Sie wünschen sich eine Person, die Ihre Website plant, baut und danach kennt.",
      ],
      offersTitle: "Was gehört zum Webdesign?",
      offers: [
        {
          id: "gespraech-vor-ort",
          title: "Gespräch in Ihrem Betrieb",
          text: "Vor dem Entwurf steht die Frage, wer Ihre Kunden sind und was sie auf der Seite suchen.",
          points: [
            "Betrieb, Angebot und Kunden kennenlernen",
            "Vorhandene Website, Texte und Fotos sichten",
            "Seiten und Umfang gemeinsam festlegen",
          ],
        },
        {
          id: "gestaltung",
          title: "Gestaltung und Umsetzung",
          text: "Die Website passt zu Ihrem Firmenbild und lässt sich auf Handy und Bildschirm gut bedienen.",
          points: [
            "Entwurf passend zum Firmenbild",
            "Aufbau und Texte aus Sicht Ihrer Kunden",
            "Umsetzung mit einem System, das Sie selbst pflegen können",
          ],
        },
        {
          id: "regional-auffindbar",
          title: "Auffindbar in der Region",
          text: "Aus der Seite geht klar hervor, was Sie anbieten und wo Sie arbeiten.",
          points: [
            "Leistungen und Einsatzgebiet eindeutig benennen",
            "Adresse und Kontakt für Suchmaschinen auszeichnen",
            "Website und Google-Unternehmensprofil aufeinander abstimmen",
          ],
        },
      ],
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Eine Website, die Ihren Betrieb und Ihr Einsatzgebiet zeigt",
        "Alle Zugänge liegen bei Ihnen",
        "Eine Ansprechperson, die Ihre Seite kennt",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Fotos und Rechtstexte kommen von Ihnen.",
        "Hosting und Domain laufen auf Ihren Namen und werden direkt beim Anbieter bezahlt.",
        "Plätze in den Suchergebnissen lassen sich nicht zusagen.",
      ],
      processTitle: "Wie entsteht Ihre Website?",
      process: [
        "Gespräch bei Ihnen vor Ort, per Telefon oder per Video",
        "Entwurf und Texte gemeinsam abstimmen",
        "Umsetzen, online stellen und Ihr Team einweisen",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      faqTitle: "Häufige Fragen zum Webdesign in der Region",
      faq: [
        {
          q: "Was kostet eine Website für einen kleinen Betrieb?",
          a: "Das hängt von der Zahl der Seiten, den Funktionen und den vorhandenen Inhalten ab. Die Ab-Preise stehen im Shop, vor Beginn bekommen Sie ein schriftliches Angebot.",
        },
        {
          q: "In welchen Orten finden Termine vor Ort statt?",
          a: "Im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg, zum Beispiel in Schwarzenbek, Geesthacht, Mölln, Reinbek oder Hamburg-Bergedorf. Termine werden vorher abgesprochen.",
        },
        {
          q: "Kann ich die Website danach selbst pflegen?",
          a: "Ja. Texte und Bilder ändern Sie selbst, eine Einweisung gehört dazu. Auf Wunsch übernimmt Tracht Digital Solutions Updates und Änderungen.",
        },
        {
          q: "Muss meine alte Website komplett neu gebaut werden?",
          a: "Nicht unbedingt. Eine bestehende Seite kann übernommen und modernisiert werden, ersetzt wird nur, was nicht mehr funktioniert.",
        },
      ],
      ctaTitle: "Website für Ihren Betrieb besprechen",
      ctaText: "Schreiben Sie kurz, was Ihr Betrieb macht und in welchem Ort Sie sitzen.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      title: "Web design in Schwarzenbek and Kreis Herzogtum Lauenburg",
      summary:
        "Web design based in Schwarzenbek: websites for businesses in Kreis Herzogtum Lauenburg, with a meeting at your premises and one fixed contact.",
      answer:
        "At Tracht Digital Solutions, based in Schwarzenbek, Julian Tracht designs and builds websites for businesses in Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area. The first meeting can take place at your premises. Planning, build and later care stay with one person.",
      situationsTitle: "When does web design from nearby help?",
      situations: [
        "You would rather show your business than describe it on the phone.",
        "Your customers live nearby and find other providers online first.",
        "You want one person who plans, builds and afterwards knows your website.",
      ],
      offersTitle: "What does the web design include?",
      offers: [
        {
          id: "meeting-on-site",
          title: "A meeting at your business",
          text: "Before any design comes the question of who your customers are and what they look for.",
          points: [
            "Get to know the business, the offer and the customers",
            "Review the existing website, copy and photos",
            "Agree on pages and scope together",
          ],
        },
        {
          id: "design",
          title: "Design and build",
          text: "The website matches your brand and is easy to use on phones and screens.",
          points: [
            "A design true to your brand",
            "Structure and copy from your customers' point of view",
            "Built on a system you can maintain yourself",
          ],
        },
        {
          id: "found-in-the-region",
          title: "Findable in the region",
          text: "The site states clearly what you offer and where you work.",
          points: [
            "Name services and service area plainly",
            "Mark up address and contact for search engines",
            "Align the website and the Google Business Profile",
          ],
        },
      ],
      outcomesTitle: "What do you have afterwards?",
      outcomes: [
        "A website that shows your business and your service area",
        "All access details are in your hands",
        "A contact who knows your site",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Photos and legal texts come from you.",
        "Hosting and domain run in your name and are paid directly to the provider.",
        "Positions in search results cannot be promised.",
      ],
      processTitle: "How is your website built?",
      process: [
        "A conversation at your premises, by phone or by video",
        "Agree on design and copy together",
        "Build, put online and introduce it to your team",
      ],
      costTitle: COST.en.title,
      costText: COST.en.text,
      faqTitle: "Common questions about web design in the region",
      faq: [
        {
          q: "What does a website for a small business cost?",
          a: "That depends on the number of pages, the features and the content you already have. Starting prices are listed in the shop, and you receive a written quote before work begins.",
        },
        {
          q: "In which towns do meetings take place on site?",
          a: "In Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area, for example in Schwarzenbek, Geesthacht, Mölln, Reinbek or Hamburg-Bergedorf. Meetings are arranged beforehand.",
        },
        {
          q: "Can I maintain the website myself afterwards?",
          a: "Yes. You change texts and images yourself, and an introduction is included. On request Tracht Digital Solutions takes care of updates and changes.",
        },
        {
          q: "Does my old website have to be rebuilt completely?",
          a: "Not necessarily. An existing site can be taken over and modernised, and only what no longer works is replaced.",
        },
      ],
      ctaTitle: "Discuss a website for your business",
      ctaText: "Write briefly what your business does and which town you are based in.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
