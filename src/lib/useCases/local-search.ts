import type { UseCaseDefinition } from "../useCases";
import { COST } from "../platforms/shared";

/** Being found by customers nearby (`/leistungen/lokale-seo`). */
export const localSearch: UseCaseDefinition = {
  id: "local-search",
  slug: { de: "lokale-seo", en: "local-seo" },
  service: "web-presence",
  seoTitle: {
    de: "Lokale SEO & Google-Unternehmensprofil | Tracht Digital",
    en: "Local SEO & Google Business Profile | Tracht Digital",
  },
  updatedAt: "2026-12-30",
  platforms: ["wordpress"],
  references: [],
  articleSlugs: ["website-fuenf-dinge-die-fehlen"],
  content: {
    de: {
      title: "Lokale SEO für kleine Unternehmen",
      summary:
        "Lokale SEO für Betriebe: Google-Unternehmensprofil, Website und Verzeichnisse nennen dieselben Angaben, damit Kunden in der Nähe Sie finden.",
      answer:
        "Lokale SEO sorgt dafür, dass Kunden in der Nähe Ihren Betrieb bei Google, auf Karten und in KI-Antworten finden. Tracht Digital Solutions mit Sitz in Schwarzenbek pflegt dafür Unternehmensprofil, Website und Verzeichniseinträge so, dass überall dieselben Angaben stehen und Ihre Leistungen eindeutig benannt sind.",
      situationsTitle: "Wann lohnt sich lokale SEO?",
      situations: [
        "Bei der Suche nach Ihrer Leistung am Ort erscheinen nur andere Betriebe.",
        "Im Netz stehen alte Telefonnummern, Adressen oder Öffnungszeiten von Ihnen.",
        "Ihr Google-Unternehmensprofil ist leer, veraltet oder nie bestätigt worden.",
      ],
      offersTitle: "Was gehört zur lokalen SEO?",
      offers: [
        {
          id: "unternehmensprofil",
          title: "Google-Unternehmensprofil",
          text: "Das Profil entscheidet mit, ob Ihr Betrieb auf der Karte erscheint.",
          points: [
            "Passende Haupt- und Nebenkategorien wählen",
            "Leistungen, Einsatzgebiet und Fotos ergänzen",
            "Zeigen, wie Sie Bewertungen beantworten",
          ],
        },
        {
          id: "website-inhalte",
          title: "Website mit klaren Antworten",
          text: "Ihre Seite nennt Leistung, Ort und Einsatzgebiet so, wie Kunden danach suchen.",
          points: [
            "Eine eigene Seite für jede wichtige Leistung",
            "Häufige Kundenfragen direkt beantworten",
            "Betriebsdaten maschinenlesbar auszeichnen",
          ],
        },
        {
          id: "verzeichnisse",
          title: "Einheitliche Verzeichniseinträge",
          text: "Widersprüchliche Angaben verunsichern Kunden und Suchmaschinen.",
          points: [
            "Vorhandene Einträge finden und vergleichen",
            "Name, Adresse und Telefon angleichen",
            "Doppelte Einträge melden",
          ],
        },
      ],
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Ein bestätigtes Profil mit aktuellen Angaben",
        "Dieselben Kontaktdaten auf Website, Karte und in Verzeichnissen",
        "Leistungsseiten, die Kundenfragen beantworten",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Bestimmte Plätze bei Google oder in KI-Antworten lassen sich nicht zusagen.",
        "Bewertungen kommen von Ihren Kunden, gekaufte Bewertungen sind ausgeschlossen.",
        "Das Profil gehört Ihnen und läuft über Ihr eigenes Google-Konto.",
      ],
      processTitle: "Wie läuft es ab?",
      process: [
        "Prüfen, wie Ihr Betrieb heute gefunden wird",
        "Profil, Website und Verzeichnisse angleichen",
        "Ergebnis ansehen und die Pflege übergeben",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      faqTitle: "Häufige Fragen zur lokalen SEO",
      faq: [
        {
          q: "Was ist lokale SEO?",
          a: "Lokale SEO ist die Optimierung für Suchen mit Ortsbezug, etwa „Tischler in der Nähe“. Dazu gehören das Google-Unternehmensprofil, die eigene Website und einheitliche Einträge in Verzeichnissen.",
        },
        {
          q: "Warum erscheint mein Betrieb nicht auf Google Maps?",
          a: "Häufige Ursachen sind ein nicht bestätigtes Profil, eine unpassende Hauptkategorie oder widersprüchliche Angaben. Google nennt Relevanz, Entfernung und Bekanntheit als die Faktoren für lokale Ergebnisse.",
        },
        {
          q: "Reicht ein Google-Unternehmensprofil ohne Website?",
          a: "Für die Karte kann es reichen. Ausführliche Fragen zu Leistungen, Ablauf und Preisen beantwortet erst eine eigene Website, und auch KI-Antworten greifen auf solche Seiten zurück.",
        },
        {
          q: "Wie lange dauert es, bis lokale SEO wirkt?",
          a: "Korrigierte Angaben im Profil sind oft bald sichtbar. Bessere Platzierungen brauchen meist mehrere Monate und hängen auch von der Konkurrenz am Ort ab.",
        },
      ],
      ctaTitle: "Lokale Auffindbarkeit prüfen lassen",
      ctaText: "Nennen Sie Ihren Betrieb, Ihren Ort und die Leistung, für die Sie gefunden werden möchten.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      title: "Local SEO for small businesses",
      summary:
        "Local SEO for businesses: Google Business Profile, website and directories state the same details, so customers nearby can find you.",
      answer:
        "Local SEO helps customers nearby find your business on Google, on maps and in AI answers. Tracht Digital Solutions, based in Schwarzenbek, maintains the business profile, website and directory entries so that the same details appear everywhere and your services are named plainly.",
      situationsTitle: "When is local SEO worth it?",
      situations: [
        "A search for your service in your town only shows other businesses.",
        "Old phone numbers, addresses or opening hours of yours are still online.",
        "Your Google Business Profile is empty, outdated or was never verified.",
      ],
      offersTitle: "What does local SEO include?",
      offers: [
        {
          id: "business-profile",
          title: "Google Business Profile",
          text: "The profile has a say in whether your business appears on the map.",
          points: [
            "Choose fitting primary and additional categories",
            "Add services, service area and photos",
            "Show you how to answer reviews",
          ],
        },
        {
          id: "website-content",
          title: "A website with clear answers",
          text: "Your site names service, town and service area the way customers search for them.",
          points: [
            "A page of its own for every important service",
            "Answer common customer questions directly",
            "Mark up business details for machines",
          ],
        },
        {
          id: "directories",
          title: "Consistent directory entries",
          text: "Contradictory details unsettle customers and search engines.",
          points: [
            "Find and compare existing entries",
            "Align name, address and phone number",
            "Report duplicate entries",
          ],
        },
      ],
      outcomesTitle: "What do you have afterwards?",
      outcomes: [
        "A verified profile with current details",
        "The same contact details on website, map and directories",
        "Service pages that answer customer questions",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Specific positions on Google or in AI answers cannot be promised.",
        "Reviews come from your customers, bought reviews are ruled out.",
        "The profile belongs to you and runs on your own Google account.",
      ],
      processTitle: "How does it work?",
      process: [
        "Check how your business is found today",
        "Align profile, website and directories",
        "Review the result and hand over the upkeep",
      ],
      costTitle: COST.en.title,
      costText: COST.en.text,
      faqTitle: "Common questions about local SEO",
      faq: [
        {
          q: "What is local SEO?",
          a: "Local SEO is optimisation for searches tied to a place, such as “carpenter near me”. It covers the Google Business Profile, your own website and consistent entries in directories.",
        },
        {
          q: "Why does my business not appear on Google Maps?",
          a: "Common causes are an unverified profile, an unsuitable primary category or contradictory details. Google names relevance, distance and prominence as the factors for local results.",
        },
        {
          q: "Is a Google Business Profile enough without a website?",
          a: "For the map it can be. Detailed questions about services, process and prices are only answered by a website of your own, and AI answers draw on such pages too.",
        },
        {
          q: "How long does local SEO take to work?",
          a: "Corrected profile details are often visible soon. Better rankings usually take several months and also depend on the local competition.",
        },
      ],
      ctaTitle: "Have your local findability checked",
      ctaText: "Name your business, your town and the service you want to be found for.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
