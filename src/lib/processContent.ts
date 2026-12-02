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
        actions: ["Wir sprechen per Telefon oder Video über Ihre Aufgabe.", "Dabei klären wir offene Fragen, auch die Zugänge zu Ihren bestehenden Systemen."],
        outcome: "Sie erhalten eine schriftliche Zusammenfassung der Aufgabe.",
      },
      {
        number: "02",
        title: "Angebot",
        duration: "Schritt 2",
        actions: ["Umfang, Preis, Termin legen wir schriftlich fest.", "Was nicht im Angebot steht, berechne ich Ihnen nicht."],
        outcome: "Sie erhalten ein Angebot mit Festpreis oder Budgetgrenze.",
      },
      {
        number: "03",
        title: "Umsetzung",
        duration: "Schritt 3",
        actions: ["Die Umsetzung läuft in kurzen Etappen, Sie sehen regelmäßig Zwischenstände.", "Änderungen am Umfang stimmen wir ab, bevor ich daran arbeite."],
        outcome: "Sie erhalten eine Testversion zum Ausprobieren.",
      },
      {
        number: "04",
        title: "Übergabe",
        duration: "Schritt 4",
        actions: ["Sie prüfen die Testversion.", "Erst nach Ihrer Freigabe geht sie live."],
        outcome: "Zugänge, Code, Dokumentation gehören Ihnen.",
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
        actions: ["We talk about your task by phone or video.", "We clear up open questions, including access to your existing systems."],
        outcome: "You receive a written summary of the task.",
      },
      {
        number: "02",
        title: "Quote",
        duration: "Step 2",
        actions: ["We set scope, price, date in writing.", "You are not charged for anything outside the quote."],
        outcome: "You receive a quote with a fixed price or a budget cap.",
      },
      {
        number: "03",
        title: "Build",
        duration: "Step 3",
        actions: ["The work runs in short stages; you see interim versions regularly.", "We agree changes to the scope before I work on them."],
        outcome: "You receive a test version to try out.",
      },
      {
        number: "04",
        title: "Handover",
        duration: "Step 4",
        actions: ["You review the test version.", "It goes live only after your sign-off."],
        outcome: "Access, code, documentation belong to you.",
      },
    ],
  },
};

export const getProcessContent = (lang: Lang): ProcessContent => content[lang];
