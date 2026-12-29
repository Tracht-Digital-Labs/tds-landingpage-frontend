/**
 * Source of truth for the FAQ content. Lives here so the visible `<details>`
 * accordions, the dedicated questions page and the FAQPage JSON-LD all read the
 * same items — structured data has to match the visible answer 1:1, so we
 * render from one place.
 *
 * Copy stays inline (not promoted to tds-shared) — FAQ answers drift faster
 * than the rest of the bundle.
 *
 * ### How the questions are written (2026-09-15, extended 2026-09-29)
 *
 * - As a visitor or a search asks them ("Was kostet eine Website?"), and
 *   answered in the first sentence — a question an answer engine lifts has to
 *   stand on its own.
 * - Each answered in at most two sentences and 200 characters (2026-12-29,
 *   asked for: shorter, clearer; `faq.test.ts`): the answer first, then the one
 *   thing worth knowing about it.
 * - Questions as a search asks them ("Übernimmt Tracht Digital …?"); the
 *   answers speak to the reader with "Sie" (since 2026-12-02). No free and
 *   no timed first conversation, no price range — the one
 *   sentence about the first conversation's cost is fixed
 *   (`homeContent.test.ts`).
 *
 * ### Six on the home page, all of them on `/fragen`
 *
 * The home page prints the first SIX (`HOME_FAQ_COUNT`), which is the site's
 * rule for how much a landing page may ask of a reader. The rest live on
 * `/fragen` (`/en/questions`), grouped by `FAQ_GROUPS`, and the home page links
 * there. The JSON-LD follows what is VISIBLE on each page: six on the home
 * page, all of them on the questions page. Marking up an answer a page does not
 * show is the one thing Google's FAQPage guidance forbids outright.
 *
 * So the ORDER of `items` is load-bearing: the first six are the six a visitor
 * is most likely to arrive with. Adding a question means deciding whether it
 * belongs in that six, not appending it.
 *
 * ### Facts in here that are Julian's, not mine
 *
 * `dauer`, `zugaenge`, `mitwirkung`, `digitalisierung`, `pflegen` and `ausfall`
 * were written from his answers on 2026-09-29. Two constraints came with them:
 * hosting is NOT mentioned anywhere (asked for explicitly), and `mitwirkung` is
 * the one answer he has not confirmed — it promises the least it can while
 * still being useful, and should be read before the next release.
 *
 * `intro` IS STILL PART OF THE SHAPE but is no longer rendered. It stays in the
 * type and therefore in the `faq_v2` block schema so text an admin already
 * saved keeps showing up in the editor. Do not delete it to "clean up".
 */

/**
 * The questions page's route, per language. Code-owned like every other slug on
 * this site: a CMS-controlled route key is a CMS-controlled 404.
 *
 * FULL paths, `/en` included — the same shape as `CREDENTIALS_SLUG` and
 * `BUSINESS_CARD_SLUG`, because `SITEMAP_ENTRIES` reads these directly and
 * `sitemap.test.ts` requires the English entry to start with `/en`. Do not run
 * these through `localizePath`: it would produce `/en/en/questions`.
 */
export const FAQ_PAGE_SLUG = { de: "/fragen", en: "/en/questions" } as const;

/**
 * ISO date of the last change to the committed FAQ copy. Rendered as "Stand"
 * on the questions page, published as its `dateModified`, and the entry's
 * `lastmod` in the sitemap — the same three uses `ServiceDefinition.updatedAt`
 * has. Raise it only when an answer changes; a panel override does not move it,
 * because the panel cannot say when the copy it replaced was written.
 */
export const FAQ_PAGE_UPDATED_AT = "2026-12-29";

/** The questions page, in one language. */
export function faqPageHref(lang: "de" | "en"): string {
  return FAQ_PAGE_SLUG[lang];
}

/** The three sections of the questions page, in the order they appear. */
export const FAQ_GROUPS = ["takeover", "pricing", "cooperation"] as const;
export type FaqGroup = (typeof FAQ_GROUPS)[number];

/** How many the home page shows. The rest are reachable from the link below them. */
export const HOME_FAQ_COUNT = 6;

export interface FaqItem {
  q: string;
  a: string;
  /** Which section of `/fragen` it appears under. */
  group: FaqGroup;
}

export interface FaqContent {
  label: string;
  headline: string;
  headlineAccent: string;
  /** Not rendered — see the note above before removing it. */
  intro: string;
  items: FaqItem[];
}

/** The six the home page shows, in order. */
export function homeFaqItems(content: FaqContent): FaqItem[] {
  return content.items.slice(0, HOME_FAQ_COUNT);
}

/** Every question, bucketed for the questions page. Empty groups are dropped. */
export function groupedFaqItems(content: FaqContent): Array<{ group: FaqGroup; items: FaqItem[] }> {
  return FAQ_GROUPS.map((group) => ({
    group,
    items: content.items.filter((item) => item.group === group),
  })).filter((section) => section.items.length > 0);
}

/** Headings for the questions page's three sections, and the page's own copy. */
export function getFaqPageCopy(lang: "de" | "en") {
  return lang === "de"
    ? {
        title: "Häufige Fragen",
        // The search term itself (2026-11-11): "Alle Fragen" matched no query.
        headline: "Häufige",
        headlineAccent: "Fragen.",
        intro:
          "Übernahme, Preise und Zusammenarbeit: die Fragen, die mir am häufigsten gestellt werden.",
        // The answer-first paragraph: who answers, what about, for whom, where.
        // It is the first thing an answer engine reads after the headline, and
        // the first thing a reader needs in order to trust the rest.
        answer:
          "Die Fragen auf dieser Seite beantworte ich, Julian Tracht, selbstständiger Webentwickler mit Sitz nahe Hamburg und tätig für Unternehmen in ganz Deutschland. Es geht um Websites und eigene Software, um Festpreise und Dauer, um den Umgang mit KI und um die Betreuung nach dem Start.",
        seoTitle: "Häufige Fragen zu Website, Preis und Ablauf | Tracht Digital",
        description:
          "Antworten zu Websites, eigener Software, Festpreisen, Dauer, KI und Betreuung, kurz beantwortet und ohne Fachsprache.",
        groups: {
          takeover: "Übernahme und Umsetzung",
          pricing: "Preise und Dauer",
          cooperation: "Zusammenarbeit",
        } satisfies Record<FaqGroup, string>,
        backLabel: "Zurück zur Startseite",
        ctaTitle: "Stellen Sie mir Ihre Frage persönlich",
        ctaButton: "Nachricht schreiben",
      }
    : {
        title: "Common questions",
        headline: "Common",
        headlineAccent: "questions.",
        intro:
          "Takeovers, pricing and working together: the questions I am asked most often.",
        answer:
          "I answer the questions on this page: Julian Tracht, a self-employed web developer based near Hamburg, working with companies across Germany. They cover websites and custom software, fixed prices and timelines, the use of AI and support after launch.",
        seoTitle: "Common Questions on Websites and Pricing | Tracht Digital",
        description:
          "Answers on websites, custom software, fixed prices, timelines, AI and ongoing support, answered briefly and without jargon.",
        groups: {
          takeover: "Takeover and build",
          pricing: "Pricing and timelines",
          cooperation: "Working together",
        } satisfies Record<FaqGroup, string>,
        backLabel: "Back to the home page",
        ctaTitle: "Ask me your question personally",
        ctaButton: "Send a message",
      };
}

export function getFaqContent(lang: "de" | "en"): FaqContent {
  return lang === "de"
    ? {
        label: "FAQ",
        headline: "Häufige",
        headlineAccent: "Fragen.",
        intro:
          "Die wichtigsten Fragen zu Zusammenarbeit, Verantwortung und Kosten, kurz beantwortet.",
        items: [
          // --- The six the home page shows ------------------------------
          // Erste Position, seit die Seite auf die Übernahme bestehender
          // Auftritte zugespitzt ist: das ist die Frage, mit der die meisten
          // hier ankommen, und sie steht damit über der Preisfrage.
          {
            q: "Übernimmt Tracht Digital Solutions bestehende Websites und Shops?",
            a: "Ja, auch mit WordPress, WooCommerce, Shopware, TYPO3 oder STRATO. Dringende Fehler behebe ich zuerst, danach übernehme ich die Pflege, und Ihre Seite bleibt nutzbar.",
            group: "takeover",
          },
          {
            q: "Muss die Seite dafür neu gebaut werden?",
            a: "Meistens nicht, was gut läuft, bleibt erhalten. Neu gebaut wird nur, was sich nicht mehr sinnvoll reparieren lässt, und das steht vorher im Angebot.",
            group: "takeover",
          },
          {
            q: "Was kostet eine Website oder ein Onlineshop?",
            a: "Das hängt vom Umfang ab, die Ab-Preise stehen im Shop. Vor Arbeitsbeginn erhalten Sie ein Angebot mit Festpreis oder Budgetobergrenze.",
            group: "pricing",
          },
          {
            // The one sentence about cost the site makes (decided 2026-09-12).
            // No "kostenlos", no duration — `homeContent.test.ts` holds both out.
            q: "Was kostet das Erstgespräch?",
            a: "Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
            group: "pricing",
          },
          {
            q: "Wie lange dauert ein Projekt?",
            a: "Das hängt vom Umfang ab. Einen verbindlichen Termin nennt Ihr Angebot, noch vor Ihrer Zusage.",
            group: "pricing",
          },
          {
            q: "Wem gehören Daten und Zugänge?",
            a: "Ihnen. Bei der Übergabe erhalten Sie alle Zugänge, den Code und Ihre Daten, auch für einen späteren Anbieterwechsel.",
            group: "cooperation",
          },

          // --- Only on /fragen ------------------------------------------
          {
            q: "Was heißt „Abläufe digitalisieren“ für einen kleinen Betrieb?",
            a: "Arbeit auf Papier, in Mails oder Tabellen wandert in ein passendes digitales Werkzeug. Den Anfang macht ein Ablauf, der Sie jede Woche Zeit kostet, etwa Angebote oder Belege.",
            group: "takeover",
          },
          {
            // Added 2026-10-02. The question people now arrive with, and the
            // answer is deliberately unexciting: it is the same work as always,
            // plus one technical freigabe. No promise of a placement — that is
            // the boundary the Webauftritt page draws for Google and this one
            // draws for the same reason.
            q: "Findet ChatGPT meine Seite, und kann man das beeinflussen?",
            a: "Ja, mit klaren Antworten, prüfbaren Angaben und Zugang für KI-Crawler. Diese Arbeit heißt GEO (Generative Engine Optimization), eine bestimmte Platzierung kann niemand versprechen.",
            group: "takeover",
          },
          {
            // Added 2026-10-19 with the SEO/GEO pass: the classic search
            // question next to the AI one, with the same boundary.
            q: "Wird die Website auch für Google optimiert?",
            a: "Ja, von Anfang an: mit kurzen Ladezeiten, klaren Titeln und Inhalten, die Fragen Ihrer Kunden beantworten. Eine bestimmte Platzierung kann niemand seriös versprechen.",
            group: "takeover",
          },
          {
            // Added 2026-10-12, with the Webauftritt page's new lead: the
            // question behind "nach Maß", answered without a slogan.
            q: "Baut Tracht Digital Solutions Websites aus Vorlagen?",
            a: "Nein. Gestaltung, Aufbau und Texte entstehen für Ihren Betrieb neu.",
            group: "takeover",
          },
          {
            // Added 2026-10-12 with the "Individuelle Lösungen" lead.
            q: "Bietet Tracht Digital Solutions Auftragsprogrammierung an?",
            a: "Ja, etwa Tools, Skripte und Excel-Lösungen für Arbeit, die Sie heute von Hand erledigen. Bei festem Umfang gilt ein Festpreis pro Etappe, und der Code gehört Ihnen.",
            group: "takeover",
          },
          {
            // Added 2026-10-12 with the "Abläufe digitalisieren" lead.
            q: "Hilft Tracht Digital Solutions bei der Umstellung auf digitale Buchführung?",
            a: "Ja, bei der Technik: vom Buchhaltungsprogramm bis zum Weg der Belege in Ihre Kanzlei. Buchführung und Steuerberatung bleiben bei Ihrer Kanzlei.",
            group: "takeover",
          },
          {
            // Added 2026-10-19. The process copy already says it ("Datenschutz,
            // Barrierefreiheit und Suchmaschinenoptimierung gehören von Anfang
            // an dazu"); the boundary is the same one the bookkeeping answer
            // draws — technology yes, legal advice no.
            q: "Kümmert sich Tracht Digital Solutions um Datenschutz und Barrierefreiheit?",
            a: "Ja, bei der technischen Umsetzung: datensparsamer Aufbau, Pflichtseiten, Bedienung mit Tastatur und Screenreader. Eine Rechtsberatung ersetzt das nicht.",
            group: "takeover",
          },
          {
            // Added 2026-10-19: the fixed-price package a takeover usually
            // starts with, described from its own `includes`.
            q: "Was prüft der Website-Check?",
            a: "Technik, Sicherheit und Ladezeit Ihrer bestehenden Seite, zum Festpreis. Sie erhalten einen schriftlichen Bericht mit klaren Prioritäten, den wir gemeinsam besprechen.",
            group: "pricing",
          },
          {
            // Added 2026-10-19, from the process step "Konzept & Angebot".
            q: "Gibt es einen Festpreis oder wird nach Aufwand abgerechnet?",
            a: "Vor dem Start erhalten Sie ein schriftliches Angebot mit Festpreis oder Budgetobergrenze. Darin steht, was gebaut wird, was nicht dazugehört und bis wann es fertig ist.",
            group: "pricing",
          },
          {
            // Added 2026-10-12 at Julian's request: AI is a tool here, not the
            // one doing the job. Reworded 2026-12-16 with his workflow:
            // sensitive data stays local or is handled by hand, tests and PRs.
            q: "Wie nutzt Tracht Digital Solutions KI?",
            a: "Als Werkzeug beim Programmieren und in der Organisation, und jede Änderung wird geprüft. Sensible Daten gehen an keinen KI-Dienst im Internet.",
            group: "cooperation",
          },
          {
            // Added 2026-10-19, from the four process steps.
            q: "Wie läuft ein Projekt ab?",
            a: "In vier Schritten: Erstgespräch, Angebot, Umsetzung, Übergabe. Während der Umsetzung testen Sie jeden Zwischenstand in einer eigenen Vorschau.",
            group: "cooperation",
          },
          {
            // Added 2026-10-19, from the about copy and the first step.
            q: "Arbeitet Tracht Digital Solutions nur im Raum Hamburg?",
            a: "Nein, für Betriebe in ganz Deutschland. Gespräche laufen per Telefon oder Video, im Raum Hamburg auch vor Ort.",
            group: "cooperation",
          },
          {
            q: "Lassen sich Texte und Bilder selbst ändern?",
            a: "Ja, zur Übergabe erhalten Sie einen Zugang, eine Dokumentation und eine Einweisung. Bei laufender Pflege genügt auch eine kurze Nachricht, ohne Mehrkosten.",
            group: "cooperation",
          },
          {
            q: "Was ist, wenn die Seite ausfällt?",
            a: "Dann kümmere ich mich sofort darum, auch am Wochenende. Alle anderen Anfragen beantworte ich werktags, in der Regel am selben Tag.",
            group: "cooperation",
          },
          {
            q: "Was wird für den Projektstart gebraucht?",
            a: "Nur, was Sie schon haben: Texte, Bilder, Zugänge. Fehlt etwas, erhalten Sie eine klare Liste, und auf Wunsch schreibe ich die Texte.",
            group: "cooperation",
          },
          {
            q: "Funktioniert die Zusammenarbeit mit bisherigen Anbietern weiter?",
            a: "Ja, Programme, Dienstleister und Verträge, die gut laufen, bleiben. Einen Wechsel empfehle ich nur, wenn er Ihrem Betrieb Zeit oder Kosten spart.",
            group: "cooperation",
          },
          {
            q: "Gibt es Betreuung nach dem Start?",
            a: "Ja, nach Bedarf oder als festes Monatsmodell mit Wartung, Updates und Weiterentwicklung. Ihr Ansprechpartner bleibt derselbe.",
            group: "cooperation",
          },
          {
            // Added 2026-10-19, from the last process step ("Ohne Bindung").
            q: "Gibt es eine Vertragsbindung?",
            a: "Nein. Betreuung ist freiwillig und jederzeit kündbar, Code, Daten und Zugänge bleiben bei Ihnen.",
            group: "cooperation",
          },
        ],
      }
    : {
        label: "FAQ",
        headline: "Common",
        headlineAccent: "questions.",
        intro:
          "The key questions about working together, ownership and pricing, answered briefly.",
        items: [
          {
            q: "Does Tracht Digital Solutions take over existing websites and shops?",
            a: "Yes, including WordPress, WooCommerce, Shopware, TYPO3 or STRATO. I fix urgent errors first, then take over maintenance, and your site stays usable.",
            group: "takeover",
          },
          {
            q: "Does the site have to be rebuilt for that?",
            a: "Usually not, what works is kept. Only what can no longer be sensibly repaired gets rebuilt, and the quote says so beforehand.",
            group: "takeover",
          },
          {
            q: "What does a website or an online shop cost?",
            a: "That depends on the scope; starting prices are listed in the shop. Before work begins you receive a quote with a fixed price or a budget cap.",
            group: "pricing",
          },
          {
            q: "What does the first conversation cost?",
            a: "Costs only arise once we agree on an assignment.",
            group: "pricing",
          },
          {
            q: "How long does a project take?",
            a: "That depends on the scope. Your quote names a binding date, before you commit.",
            group: "pricing",
          },
          {
            q: "Who owns the data and the logins?",
            a: "You do. At handover you receive every login, the code and your data, also for a later change of provider.",
            group: "cooperation",
          },

          {
            q: "What does “digitalizing workflows” mean for a small business?",
            a: "Work on paper, in emails or spreadsheets moves into a suitable digital tool. It starts with one routine that costs you time every week, such as quotes or receipts.",
            group: "takeover",
          },
          {
            q: "Does ChatGPT find my site, and can that be influenced?",
            a: "Yes, with clear answers, checkable facts and access for AI crawlers. This work is called GEO (generative engine optimization); nobody can promise a particular placement.",
            group: "takeover",
          },
          {
            q: "Is the website optimised for Google as well?",
            a: "Yes, from the start: with fast loading, clear titles and content that answers what your customers ask. Nobody can seriously promise a particular ranking.",
            group: "takeover",
          },
          {
            q: "Does Tracht Digital Solutions build websites from templates?",
            a: "No. Design, structure and copy are made new for your business.",
            group: "takeover",
          },
          {
            q: "Does Tracht Digital Solutions offer contract programming?",
            a: "Yes, such as tools, scripts and Excel solutions for work you do by hand today. A fixed scope gets a fixed price per stage, and the code belongs to you.",
            group: "takeover",
          },
          {
            q: "Does Tracht Digital Solutions help with the switch to digital bookkeeping?",
            a: "Yes, with the technology: from the accounting software to the path of receipts to your accountant. Bookkeeping and tax advice stay with your accountant.",
            group: "takeover",
          },
          {
            q: "Does Tracht Digital Solutions take care of data protection and accessibility?",
            a: "Yes, in the technical implementation: a data-sparing setup, mandatory legal pages, use by keyboard and screen reader. It does not replace legal advice.",
            group: "takeover",
          },
          {
            q: "What does the website check cover?",
            a: "The technology, security and loading time of your existing site, at a fixed price. You receive a written report with clear priorities, which we discuss together.",
            group: "pricing",
          },
          {
            q: "Is there a fixed price, or is work billed by effort?",
            a: "Before the start you receive a written quote with a fixed price or a budget cap. It says what will be built, what is not included and when it will be done.",
            group: "pricing",
          },
          {
            q: "How does Tracht Digital Solutions use AI?",
            a: "As a tool for programming and organisation, and every change is checked. Sensitive data never goes to an AI service on the internet.",
            group: "cooperation",
          },
          {
            q: "How does a project run?",
            a: "In four steps: first conversation, quote, build, handover. During the build you test every interim version in a preview of your own.",
            group: "cooperation",
          },
          {
            q: "Does Tracht Digital Solutions only work in the Hamburg area?",
            a: "No, for businesses across Germany. Conversations take place by phone or video, and in person in the Hamburg area.",
            group: "cooperation",
          },
          {
            q: "Can text and images be changed in-house?",
            a: "Yes, at handover you receive a login, documentation and a walkthrough. With ongoing maintenance a short message is enough too, at no extra cost.",
            group: "cooperation",
          },
          {
            q: "What happens if the site goes down?",
            a: "Then I deal with it straight away, at the weekend too. I answer all other requests on weekdays, usually the same day.",
            group: "cooperation",
          },
          {
            q: "What is needed to start a project?",
            a: "Only what you already have: text, images, logins. If something is missing, you receive a clear list, and I can write the text on request.",
            group: "cooperation",
          },
          {
            q: "Does the work continue alongside current suppliers?",
            a: "Yes, software, service providers and contracts that work well stay. I only recommend a switch when it saves your business time or money.",
            group: "cooperation",
          },
          {
            q: "Is there support after launch?",
            a: "Yes, as needed or as a fixed monthly arrangement with maintenance, updates and further development. Your contact stays the same.",
            group: "cooperation",
          },
          {
            q: "Is there a minimum contract term?",
            a: "No. Support is optional and can be ended at any time; code, data and logins stay with you.",
            group: "cooperation",
          },
        ],
      };
}
