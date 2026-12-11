import type { Lang } from "./i18n";

/**
 * The home page's process section ("So arbeiten wir zusammen"), as committed
 * copy.
 *
 * Every step says what happens, in plain sentences, without "und" or "and"
 * (`processContent.test.ts`): a sentence that needs the word is usually two
 * things, and each deserves its own line.
 *
 * `number` keys the step's icon (`ui/ProcessIcon.astro`).
 */
export interface ProcessStepContent {
  number: string;
  title: string;
  duration: string;
  actions: string[];
  outcome: string;
}

export interface ProcessContent {
  headline: string;
  headlineAccent: string;
  steps: ProcessStepContent[];
}

const content: Record<Lang, ProcessContent> = {
  de: {
    headline: "Ablauf eines Projekts",
    headlineAccent: "",
    steps: [
      {
        number: "01",
        title: "Erstgespräch",
        duration: "Schritt 1",
        actions: ["Wir besprechen Ihr Vorhaben per Telefon oder Video.", "Offene Fragen klären wir direkt, auch die Zugänge zu bestehenden Systemen."],
        outcome: "Sie erhalten eine schriftliche Zusammenfassung Ihres Vorhabens.",
      },
      {
        number: "02",
        title: "Angebot",
        duration: "Schritt 2",
        actions: ["Umfang, Preis, Termin: Alles steht schriftlich im Angebot.", "Was nicht im Angebot steht, stelle ich Ihnen nicht in Rechnung."],
        outcome: "Sie erhalten ein Angebot mit Festpreis oder Budgetgrenze.",
      },
      {
        number: "03",
        title: "Umsetzung",
        duration: "Schritt 3",
        actions: ["Die Umsetzung läuft in kurzen Etappen; Zwischenstände sehen Sie regelmäßig.", "Änderungen am Umfang stimmen wir vorher ab."],
        outcome: "Sie erhalten eine Testversion zum Ausprobieren.",
      },
      {
        number: "04",
        title: "Übergabe",
        duration: "Schritt 4",
        actions: ["Sie prüfen die Testversion.", "Erst nach Ihrer Freigabe geht sie live."],
        outcome: "Alle Zugänge, der Code, die Dokumentation gehören Ihnen.",
      },
    ],
  },
  en: {
    headline: "How a project runs",
    headlineAccent: "",
    steps: [
      {
        number: "01",
        title: "First conversation",
        duration: "Step 1",
        actions: ["We discuss your project by phone or video.", "Open questions are settled right away, including access to existing systems."],
        outcome: "You receive a written summary of your project.",
      },
      {
        number: "02",
        title: "Quote",
        duration: "Step 2",
        actions: ["Scope, price, date: everything is set out in the written quote.", "Nothing outside the quote appears on your invoice."],
        outcome: "You receive a quote with a fixed price or a budget cap.",
      },
      {
        number: "03",
        title: "Build",
        duration: "Step 3",
        actions: ["The work runs in short stages; you see interim versions regularly.", "Changes to the scope are agreed beforehand."],
        outcome: "You receive a test version to try out.",
      },
      {
        number: "04",
        title: "Handover",
        duration: "Step 4",
        actions: ["You review the test version.", "It goes live only after your sign-off."],
        outcome: "All logins, the code, the documentation belong to you.",
      },
    ],
  },
};

export const getProcessContent = (lang: Lang): ProcessContent => content[lang];
