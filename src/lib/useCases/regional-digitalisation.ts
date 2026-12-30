import type { UseCaseDefinition } from "../useCases";
import { COST } from "../platforms/shared";

/** Digitalisation advice on site (`/leistungen/digitalisierung-herzogtum-lauenburg`). */
export const regionalDigitalisation: UseCaseDefinition = {
  id: "regional-digitalisation",
  slug: { de: "digitalisierung-herzogtum-lauenburg", en: "digitalisation-herzogtum-lauenburg" },
  service: "consulting",
  seoTitle: {
    de: "Digitalisierung im Kreis Herzogtum Lauenburg | Tracht Digital",
    en: "Digitalisation in Herzogtum Lauenburg | Tracht Digital",
  },
  updatedAt: "2026-12-30",
  platforms: [],
  references: [],
  articleSlugs: ["konzept-vor-umsetzung", "produktpflege-per-handy"],
  content: {
    de: {
      title: "Digitalisierung für kleine Betriebe im Kreis Herzogtum Lauenburg",
      summary:
        "Digitalisierungsberatung im Betrieb: Abläufe vor Ort ansehen, einen davon zuerst verbessern. Für Handwerk und kleine Betriebe im Kreis Herzogtum Lauenburg.",
      answer:
        "Tracht Digital Solutions mit Sitz in Schwarzenbek berät Handwerk und kleine Betriebe im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg zur Digitalisierung. Die Bestandsaufnahme findet dort statt, wo gearbeitet wird: im Büro, in der Werkstatt oder im Lager. Danach steht fest, welcher Ablauf zuerst dran ist.",
      situationsTitle: "Woran merken Betriebe, dass es Zeit ist?",
      situations: [
        "Aufträge stehen auf Zetteln und werden abends im Büro noch einmal abgetippt.",
        "Nur eine Person weiß, wo welche Unterlagen liegen.",
        "Mehrere Programme sind im Einsatz, aber keines kennt die Daten des anderen.",
      ],
      offersTitle: "Was passiert bei der Beratung?",
      offers: [
        {
          id: "bestandsaufnahme-vor-ort",
          title: "Bestandsaufnahme vor Ort",
          text: "Ein Blick auf den Arbeitstag zeigt mehr als ein Fragebogen.",
          points: [
            "Den Weg eines Auftrags von der Anfrage bis zur Rechnung verfolgen",
            "Vorhandene Programme und Geräte erfassen",
            "Mit den Menschen sprechen, die damit arbeiten",
          ],
        },
        {
          id: "reihenfolge",
          title: "Eine klare Reihenfolge",
          text: "Sie erfahren, was sich lohnt, was es kostet und was warten kann.",
          points: [
            "Den Ablauf mit dem größten Zeitverlust bestimmen",
            "Vorhandene Werkzeuge vor neuen prüfen",
            "Fahrplan schriftlich festhalten",
          ],
        },
        {
          id: "einfuehrung",
          title: "Einführung im Betrieb",
          text: "Auf Wunsch folgt die Umsetzung, ein Ablauf nach dem anderen.",
          points: [
            "Werkzeug einrichten oder ein eigenes bauen",
            "Vorhandene Daten übernehmen",
            "Team am eigenen Arbeitsplatz einweisen",
          ],
        },
      ],
      outcomesTitle: "Was haben Sie danach?",
      outcomes: [
        "Ein Überblick über Abläufe, Programme und Zeitfresser",
        "Ein Fahrplan mit Reihenfolge und Kosten",
        "Ein erster Ablauf, der ohne Abtippen auskommt, sobald er umgesetzt ist",
      ],
      boundariesTitle: "Was ist nicht enthalten?",
      boundaries: [
        "Beratung ersetzt keinen Anwalt und keine Steuerberatung.",
        "Lizenzen für Programme zahlen Sie direkt an den Anbieter.",
        "Über Förderanträge entscheiden die jeweiligen Förderstellen.",
      ],
      processTitle: "Wie läuft es ab?",
      process: [
        "Kurz beschreiben, welcher Ablauf stört",
        "Termin im Betrieb und schriftlicher Fahrplan",
        "Ersten Ablauf umsetzen, danach den nächsten entscheiden",
      ],
      costTitle: COST.de.title,
      costText: COST.de.text,
      faqTitle: "Häufige Fragen zur Digitalisierung kleiner Betriebe",
      faq: [
        {
          q: "Womit fängt ein kleiner Betrieb bei der Digitalisierung an?",
          a: "Mit einem einzigen Ablauf, der oft vorkommt und viel Zeit kostet. Im Handwerk sind das häufig Auftragszettel, Stundenerfassung oder die Suche nach Unterlagen.",
        },
        {
          q: "Kommt für die Bestandsaufnahme jemand in den Betrieb?",
          a: "Ja, im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg nach Absprache. Außerhalb der Region läuft die Bestandsaufnahme per Telefon und Video.",
        },
        {
          q: "Brauchen wir dafür neue Software?",
          a: "Oft nicht. Zuerst wird geprüft, was Ihre vorhandenen Programme schon können. Eine neue Lösung wird nur mit Begründung vorgeschlagen.",
        },
        {
          q: "Gibt es in Schleswig-Holstein Förderung für Digitalisierung?",
          a: "Förderprogramme von Land und Bund ändern sich laufend. Aktuelle Auskunft geben die Investitionsbank Schleswig-Holstein und Ihre Kammer. Klären Sie das vor dem Auftrag, denn viele Programme fördern keine bereits begonnenen Vorhaben.",
        },
      ],
      ctaTitle: "Bestandsaufnahme in Ihrem Betrieb anfragen",
      ctaText: "Beschreiben Sie den Ablauf, der Sie am meisten Zeit kostet.",
      ctaButton: "Erstgespräch vereinbaren",
    },
    en: {
      title: "Digitalisation for small businesses in Kreis Herzogtum Lauenburg",
      summary:
        "Digitalisation advice at your business: look at workflows on site, improve one first. For trades and small firms in Kreis Herzogtum Lauenburg.",
      answer:
        "Tracht Digital Solutions, based in Schwarzenbek, advises trades and small businesses in Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area on digitalisation. The assessment takes place where the work happens: in the office, workshop or warehouse. Afterwards it is clear which workflow comes first.",
      situationsTitle: "How do businesses notice it is time?",
      situations: [
        "Jobs are noted on paper and typed up again in the office in the evening.",
        "Only one person knows where which documents are kept.",
        "Several programs are in use, but none knows the data of the others.",
      ],
      offersTitle: "What happens during the consultation?",
      offers: [
        {
          id: "assessment-on-site",
          title: "Assessment on site",
          text: "A look at the working day shows more than a questionnaire.",
          points: [
            "Follow a job from the enquiry to the invoice",
            "Record existing programs and devices",
            "Talk to the people who work with them",
          ],
        },
        {
          id: "order-of-steps",
          title: "A clear order",
          text: "You learn what pays off, what it costs and what can wait.",
          points: [
            "Identify the workflow that loses the most time",
            "Check existing tools before new ones",
            "Put the roadmap in writing",
          ],
        },
        {
          id: "introduction",
          title: "Introduction in the business",
          text: "On request the implementation follows, one workflow after another.",
          points: [
            "Set up a tool or build one",
            "Carry over existing data",
            "Introduce the team at their own workplace",
          ],
        },
      ],
      outcomesTitle: "What do you have afterwards?",
      outcomes: [
        "An overview of workflows, programs and time wasters",
        "A roadmap with order and costs",
        "A first workflow without retyping, once it has been implemented",
      ],
      boundariesTitle: "What is not included?",
      boundaries: [
        "Consulting does not replace a lawyer or a tax adviser.",
        "You pay software licences directly to the provider.",
        "Funding applications are decided by the respective funding bodies.",
      ],
      processTitle: "How does it work?",
      process: [
        "Describe briefly which workflow gets in the way",
        "A visit to the business and a written roadmap",
        "Implement the first workflow, then decide on the next",
      ],
      costTitle: COST.en.title,
      costText: COST.en.text,
      faqTitle: "Common questions about digitalisation in small businesses",
      faq: [
        {
          q: "Where does a small business start with digitalisation?",
          a: "With a single workflow that happens often and takes a lot of time. In the trades that is often job sheets, time tracking or the search for documents.",
        },
        {
          q: "Does someone come to the business for the assessment?",
          a: "Yes, in Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area by arrangement. Outside the region the assessment runs by phone and video.",
        },
        {
          q: "Do we need new software for this?",
          a: "Often not. First comes a check of what your existing programs can already do. A new solution is only suggested with a reason.",
        },
        {
          q: "Is there funding for digitalisation in Schleswig-Holstein?",
          a: "State and federal programmes change constantly. The Investitionsbank Schleswig-Holstein and your chamber give current information. Clarify this before placing an order, as many programmes do not fund projects that have already begun.",
        },
      ],
      ctaTitle: "Ask about an assessment at your business",
      ctaText: "Describe the workflow that costs you the most time.",
      ctaButton: "Arrange an initial consultation",
    },
  },
};
