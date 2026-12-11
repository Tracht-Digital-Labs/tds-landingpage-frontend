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
 * - Each answered in two or three short sentences (2026-10-19: the one-liners
 *   were filled out to say how, not just whether).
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
export const FAQ_PAGE_UPDATED_AT = "2026-12-10";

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
          "Übernahme, Preise und Zusammenarbeit: die Fragen, die Tracht Digital Solutions am häufigsten gestellt werden.",
        // The answer-first paragraph: who answers, what about, for whom, where.
        // It is the first thing an answer engine reads after the headline, and
        // the first thing a reader needs in order to trust the rest.
        answer:
          "Die Fragen auf dieser Seite beantwortet Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg, tätig für Unternehmen in ganz Deutschland. Es geht um Websites und eigene Software, um Festpreise und Dauer, um den Umgang mit KI und um die Betreuung nach dem Start.",
        seoTitle: "Häufige Fragen zu Website, Preis und Ablauf | Tracht Digital",
        description:
          "Antworten zu Websites, eigener Software, Festpreisen, Dauer, KI und Betreuung, kurz beantwortet und ohne Fachsprache.",
        groups: {
          takeover: "Übernahme und Umsetzung",
          pricing: "Preise und Dauer",
          cooperation: "Zusammenarbeit",
        } satisfies Record<FaqGroup, string>,
        backLabel: "Zurück zur Startseite",
        ctaTitle: "Eine Frage ist offen geblieben?",
        ctaButton: "Nachricht schreiben",
      }
    : {
        title: "Common questions",
        headline: "Common",
        headlineAccent: "questions.",
        intro:
          "Takeovers, pricing and working together: the questions Tracht Digital Solutions is asked most often.",
        answer:
          "The questions on this page are answered by Tracht Digital Solutions based in Schwarzenbek near Hamburg, working with companies across Germany. They cover websites and custom software, fixed prices and timelines, the use of AI and support after launch.",
        seoTitle: "Common Questions on Websites and Pricing | Tracht Digital",
        description:
          "Answers on websites, custom software, fixed prices, timelines, AI and ongoing support, answered briefly and without jargon.",
        groups: {
          takeover: "Takeover and build",
          pricing: "Pricing and timelines",
          cooperation: "Working together",
        } satisfies Record<FaqGroup, string>,
        backLabel: "Back to the home page",
        ctaTitle: "A question still open?",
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
            a: "Ja, auch bei WordPress, WooCommerce, Shopware, TYPO3 oder STRATO. Tracht Digital Solutions verschafft sich zuerst einen Überblick über Ihre Technik und Zugänge, behebt dann die dringenden Fehler und übernimmt anschließend die laufende Pflege. Ihre Seite bleibt dabei die ganze Zeit nutzbar.",
            group: "takeover",
          },
          {
            q: "Muss die Seite dafür neu gebaut werden?",
            a: "Meistens nicht. Ihre Inhalte, Ihre Gestaltung und alles, was gut läuft, bleiben erhalten. Neu gebaut wird nur, was sich nicht mehr sinnvoll reparieren lässt, und das lesen Sie vorher im Angebot.",
            group: "takeover",
          },
          {
            q: "Was kostet eine Website oder ein Onlineshop?",
            a: "Das hängt vom Umfang ab. Jede Leistung steht mit ihrem Ab-Preis im Shop. Für Ihr Vorhaben erhalten Sie vor Arbeitsbeginn ein eigenes Angebot mit Festpreis oder Budgetobergrenze.",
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
            a: "Das hängt vom Umfang ab, eine pauschale Dauer gibt es deshalb nicht. Ihr Angebot nennt einen verbindlichen Termin, und zwar vor Ihrer Zusage. Größere Vorhaben laufen in Etappen, sodass Sie erste Teile früher nutzen können.",
            group: "pricing",
          },
          {
            q: "Wem gehören Daten und Zugänge?",
            a: "Ihnen. Bei der Übergabe erhalten Sie alle Zugänge, den Code und alles, was zum Projekt gehört. Wechseln Sie später zu einem anderen Anbieter, nehmen Sie alles mit.",
            group: "cooperation",
          },

          // --- Only on /fragen ------------------------------------------
          {
            q: "Was heißt „Abläufe digitalisieren“ für einen kleinen Betrieb?",
            a: "Arbeit, die bei Ihnen heute auf Papier, in Mails oder Tabellen läuft, wandert in ein passendes digitales Werkzeug. Den Anfang macht ein Ablauf, der Sie jede Woche Zeit kostet, etwa Angebote, Termine oder Belege. Manchmal lautet die Empfehlung auch, einen Ablauf so zu lassen, wie er ist.",
            group: "takeover",
          },
          {
            // Added 2026-10-02. The question people now arrive with, and the
            // answer is deliberately unexciting: it is the same work as always,
            // plus one technical freigabe. No promise of a placement — that is
            // the boundary the Webauftritt page draws for Google and this one
            // draws for the same reason.
            q: "Findet ChatGPT meine Seite, und kann man das beeinflussen?",
            a: "Ja, und Sie können es beeinflussen. KI-Suchen wie ChatGPT lesen Ihre Seite ähnlich wie Google, gewichten aber anders: eine klare Antwort im ersten Absatz, Fragen als Überschriften, prüfbare Angaben mit Quelle, Datum und Autor. Zudem dürfen die KI-Crawler nicht ausgesperrt sein. Diese Arbeit heißt GEO (Generative Engine Optimization); eine bestimmte Platzierung kann niemand versprechen.",
            group: "takeover",
          },
          {
            // Added 2026-10-19 with the SEO/GEO pass: the classic search
            // question next to the AI one, with the same boundary.
            q: "Wird die Website auch für Google optimiert?",
            a: "Ja, von Anfang an. Dazu gehören schnelle Ladezeiten, saubere Technik, aussagekräftige Titel und Beschreibungen sowie Inhalte, die die Fragen Ihrer Kunden beantworten. Eine bestimmte Platzierung kann niemand seriös versprechen.",
            group: "takeover",
          },
          {
            // Added 2026-10-12, with the Webauftritt page's new lead: the
            // question behind "nach Maß", answered without a slogan.
            q: "Baut Tracht Digital Solutions Websites aus Vorlagen?",
            a: "Nein. Gestaltung, Aufbau und Texte entstehen für Ihren Betrieb neu: passend zu Ihrem Firmenbild und zu dem, was Ihre Kunden suchen. Eine Vorlage mit ausgetauschtem Logo gibt es nicht.",
            group: "takeover",
          },
          {
            // Added 2026-10-12 with the "Individuelle Lösungen" lead.
            q: "Bietet Tracht Digital Solutions Auftragsprogrammierung an?",
            a: "Ja. Es entstehen Tools und Skripte für Arbeit, die Sie heute von Hand erledigen: Daten übertragen, Listen abgleichen, Berichte erstellen. Bestehende Excel-Tools werden modernisiert oder neu gebaut, und Daten werden ausgewertet. Bei festem Umfang gilt ein Festpreis pro Etappe, und der Code gehört danach Ihnen.",
            group: "takeover",
          },
          {
            // Added 2026-10-12 with the "Abläufe digitalisieren" lead.
            q: "Hilft Tracht Digital Solutions bei der Umstellung auf digitale Buchführung?",
            a: "Ja, bei der Technik. Tracht Digital Solutions bindet Ihr Buchhaltungsprogramm ein, richtet den Weg von Belegen und Rechnungen bis zu Ihrer Kanzlei ein und erklärt ihn Ihrem Team. Die Buchführung selbst und die Steuerberatung bleiben bei Ihrer Kanzlei.",
            group: "takeover",
          },
          {
            // Added 2026-10-19. The process copy already says it ("Datenschutz,
            // Barrierefreiheit und Suchmaschinenoptimierung gehören von Anfang
            // an dazu"); the boundary is the same one the bookkeeping answer
            // draws — technology yes, legal advice no.
            q: "Kümmert sich Tracht Digital Solutions um Datenschutz und Barrierefreiheit?",
            a: "Ja, bei der technischen Umsetzung, von Anfang an und nicht erst kurz vor dem Start. Dazu gehören ein datensparsamer Aufbau, eingebundene Pflichtseiten und eine Bedienung, die auch mit Tastatur und Screenreader funktioniert. Eine Rechtsberatung ersetzt das nicht.",
            group: "takeover",
          },
          {
            // Added 2026-10-19: the fixed-price package a takeover usually
            // starts with, described from its own `includes`.
            q: "Was prüft der Website-Check?",
            a: "Der Website-Check prüft Technik, Sicherheit und Ladezeit Ihrer bestehenden Seite. Sie erhalten einen schriftlichen Bericht mit klaren Prioritäten, den wir anschließend gemeinsam besprechen. Er hat einen Festpreis und steht bei den Preisen.",
            group: "pricing",
          },
          {
            // Added 2026-10-19, from the process step "Konzept & Angebot".
            q: "Gibt es einen Festpreis oder wird nach Aufwand abgerechnet?",
            a: "Vor dem Start erhalten Sie ein schriftliches Angebot mit Festpreis oder Budgetobergrenze. Es beschreibt, was gebaut wird, was ausdrücklich nicht dazugehört und bis wann es fertig ist. Laufende Betreuung lässt sich nach Bedarf oder als festes Monatsmodell vereinbaren.",
            group: "pricing",
          },
          {
            // Added 2026-10-12 at Julian's request: AI is a tool here, not the
            // one doing the job. Stated plainly, without claiming it is never
            // used — it is.
            q: "Wie nutzt Tracht Digital Solutions KI?",
            a: "Als Werkzeug, nicht als Ersatz für die Arbeit. KI hilft beim Recherchieren, Prüfen und bei Routineschritten. Entscheidungen, Gestaltung und Prüfung bleiben in Menschenhand. Ungeprüfte KI-Texte gehen nicht online.",
            group: "cooperation",
          },
          {
            // Added 2026-10-19, from the four process steps.
            q: "Wie läuft ein Projekt ab?",
            a: "In vier Schritten: Erstgespräch, Konzept und Angebot, Umsetzung, Übergabe und Betreuung. Nach jedem Schritt liegt etwas Greifbares vor. Die Umsetzung läuft in kurzen Etappen mit einer eigenen Vorschau, in der Sie jeden Zwischenstand testen können.",
            group: "cooperation",
          },
          {
            // Added 2026-10-19, from the about copy and the first step.
            q: "Arbeitet Tracht Digital Solutions nur im Raum Hamburg?",
            a: "Nein. Tracht Digital Solutions sitzt in Schwarzenbek bei Hamburg und arbeitet für Betriebe in ganz Deutschland. Gespräche laufen per Telefon oder Video, im Raum Hamburg auch vor Ort.",
            group: "cooperation",
          },
          {
            q: "Lassen sich Texte und Bilder selbst ändern?",
            a: "Ja. Zur Übergabe erhalten Sie einen eigenen Zugang, eine verständliche Dokumentation und eine Einweisung. Alternativ schicken Sie Ihre Änderung als kurze Nachricht; das ist Teil der Pflege und kostet nichts extra.",
            group: "cooperation",
          },
          {
            q: "Was ist, wenn die Seite ausfällt?",
            a: "Fällt Ihre Seite aus, kümmert sich Tracht Digital Solutions sofort darum, auch am Wochenende. Alle anderen Anfragen werden werktags beantwortet, in der Regel am selben Tag.",
            group: "cooperation",
          },
          {
            q: "Was wird für den Projektstart gebraucht?",
            a: "Erst einmal nur, was Sie schon haben: Texte, Bilder, Zugänge. Fehlt etwas, erhalten Sie eine klare Liste mit dem, was noch gebraucht wird. Texte schreibt Tracht Digital Solutions auf Wunsch auch selbst.",
            group: "cooperation",
          },
          {
            q: "Funktioniert die Zusammenarbeit mit bisherigen Anbietern weiter?",
            a: "Wenn es sinnvoll ist, ja. Was gut läuft, bleibt: Ihre Programme, Dienstleister und Verträge werden eingebunden statt ersetzt. Einen Wechsel empfiehlt Tracht Digital Solutions nur, wenn er Ihrem Betrieb einen spürbaren Vorteil bringt.",
            group: "cooperation",
          },
          {
            q: "Gibt es Betreuung nach dem Start?",
            a: "Ja, auf Wunsch nach Bedarf oder als festes Monatsmodell mit Wartung, Updates und Weiterentwicklung. Ihr Ansprechpartner bleibt dabei dieselbe Person, die das Projekt gebaut hat.",
            group: "cooperation",
          },
          {
            // Added 2026-10-19, from the last process step ("Ohne Bindung").
            q: "Gibt es eine Vertragsbindung?",
            a: "Nein. Betreuung ist ein Angebot, keine Pflicht, und lässt sich jederzeit beenden. Code, Daten und Zugänge bleiben in jedem Fall bei Ihnen.",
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
            a: "Yes, including WordPress, WooCommerce, Shopware, TYPO3 or STRATO. Tracht Digital Solutions first gets an overview of your technology and logins, then fixes the urgent errors and takes over ongoing maintenance. Your site stays usable throughout.",
            group: "takeover",
          },
          {
            q: "Does the site have to be rebuilt for that?",
            a: "Usually not. Your content, your design and everything that works are kept. Only what can no longer be sensibly repaired gets rebuilt, and you read that in the quote beforehand.",
            group: "takeover",
          },
          {
            q: "What does a website or an online shop cost?",
            a: "That depends on the scope. Every service is listed in the shop with its starting price. For your project you receive a quote of its own before work begins, with a fixed price or a budget cap.",
            group: "pricing",
          },
          {
            q: "What does the first conversation cost?",
            a: "Costs only arise once we agree on an assignment.",
            group: "pricing",
          },
          {
            q: "How long does a project take?",
            a: "That depends on the scope, so there is no standard duration. Your quote names a binding date, before you commit. Larger projects run in stages, so you can use the first parts sooner.",
            group: "pricing",
          },
          {
            q: "Who owns the data and the logins?",
            a: "You do. At handover you receive every login, the code and everything belonging to the project. If you later switch to another provider, you take all of it along.",
            group: "cooperation",
          },

          {
            q: "What does “digitalizing workflows” mean for a small business?",
            a: "Work that runs on paper, in emails or spreadsheets in your business today moves into a suitable digital tool. It starts with one routine that costs you time every week: quotes, appointments or receipts, for example. Sometimes the recommendation is to leave a routine as it is.",
            group: "takeover",
          },
          {
            q: "Does ChatGPT find my site, and can that be influenced?",
            a: "Yes, and you can influence it. AI search such as ChatGPT reads your page much like Google, but weighs different things: a clear answer in the first paragraph, questions as headings, checkable facts with sources, a date and an author. The AI crawlers must also not be shut out. This work is called GEO (generative engine optimization); nobody can promise a particular placement.",
            group: "takeover",
          },
          {
            q: "Is the website optimised for Google as well?",
            a: "Yes, from the start. That means fast loading, clean technology, meaningful titles and descriptions, and content that answers what your customers ask. Nobody can seriously promise a particular ranking.",
            group: "takeover",
          },
          {
            q: "Does Tracht Digital Solutions build websites from templates?",
            a: "No. Design, structure and copy are made for your business: true to your brand and to what your customers look for. There is no template with a swapped-in logo.",
            group: "takeover",
          },
          {
            q: "Does Tracht Digital Solutions offer contract programming?",
            a: "Yes. It builds tools and scripts for work you do by hand today: moving data, matching lists, building reports. Existing Excel tools are modernised or rebuilt, and data is analysed. A fixed scope gets a fixed price per stage, and the code belongs to you afterwards.",
            group: "takeover",
          },
          {
            q: "Does Tracht Digital Solutions help with the switch to digital bookkeeping?",
            a: "Yes, with the technology. Tracht Digital Solutions integrates your accounting software, sets up the path from receipts and invoices to your accountant and explains it to your team. The bookkeeping itself and tax advice stay with your accountant.",
            group: "takeover",
          },
          {
            q: "Does Tracht Digital Solutions take care of data protection and accessibility?",
            a: "Yes, in the technical implementation, from the start, not just before launch. That covers a data-sparing setup, the mandatory legal pages and controls that work with a keyboard and a screen reader. It does not replace legal advice.",
            group: "takeover",
          },
          {
            q: "What does the website check cover?",
            a: "The website check examines the technology, security and loading time of your existing site. You receive a written report with clear priorities, which we discuss together afterwards. It has a fixed price, listed under Pricing.",
            group: "pricing",
          },
          {
            q: "Is there a fixed price, or is work billed by effort?",
            a: "Before the start you receive a written quote with a fixed price or a budget cap. It describes what will be built, what is explicitly not included and when it will be done. Ongoing support can be agreed as needed or as a fixed monthly arrangement.",
            group: "pricing",
          },
          {
            q: "How does Tracht Digital Solutions use AI?",
            a: "As a tool, not as a substitute for the work. AI helps with research, checking and routine steps. Decisions, design and review stay with a person. Unchecked AI copy does not go online.",
            group: "cooperation",
          },
          {
            q: "How does a project run?",
            a: "In four steps: first conversation, concept and quote, build, handover and support. Each step ends with something tangible. The build runs in short stages with a preview of its own, where you can test every interim state.",
            group: "cooperation",
          },
          {
            q: "Does Tracht Digital Solutions only work in the Hamburg area?",
            a: "No. Tracht Digital Solutions is based in Schwarzenbek near Hamburg and works with businesses across Germany. Conversations take place by phone or video, and in person in the Hamburg area.",
            group: "cooperation",
          },
          {
            q: "Can text and images be changed in-house?",
            a: "Yes. At handover you receive a login, clear documentation and a walkthrough. Alternatively, send your change as a short message; that is part of maintenance at no extra cost.",
            group: "cooperation",
          },
          {
            q: "What happens if the site goes down?",
            a: "If your site is down, Tracht Digital Solutions deals with it straight away, at the weekend too. All other requests are answered on weekdays, usually the same day.",
            group: "cooperation",
          },
          {
            q: "What is needed to start a project?",
            a: "To begin with, only what you already have: text, images, logins. If something is missing, you receive a clear list of what is still needed. Tracht Digital Solutions can write the text as well.",
            group: "cooperation",
          },
          {
            q: "Does the work continue alongside current suppliers?",
            a: "Where it makes sense, yes. What works stays: your software, service providers and contracts are integrated rather than replaced. Tracht Digital Solutions only recommends a switch when it brings your business a noticeable benefit.",
            group: "cooperation",
          },
          {
            q: "Is there support after launch?",
            a: "Yes, on request: as needed or as a fixed monthly arrangement covering maintenance, updates and further development. Your contact remains the same person who built the project.",
            group: "cooperation",
          },
          {
            q: "Is there a minimum contract term?",
            a: "No. Support is an offer, not an obligation, and can be ended at any time. Code, data and logins stay with you in every case.",
            group: "cooperation",
          },
        ],
      };
}
