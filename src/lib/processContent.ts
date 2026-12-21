import type { Lang } from "./i18n";

/**
 * The home page's process section ("Ablauf eines Projekts"), as committed
 * copy.
 *
 * Short on purpose (2026-12-21, asked for): a step shows its title; one
 * sentence and its result appear on hover. Every step says what happens in
 * plain sentences, without "und" or "and" (`processContent.test.ts`): a
 * sentence that needs the word is usually two things.
 *
 * `number` keys the step's icon and scene (`ui/ProcessIcon.astro`,
 * `ui/ProcessScene.astro`).
 */
export interface ProcessStepContent {
  number: string;
  title: string;
  summary: string;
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
        summary: "Wir besprechen Ihr Vorhaben per Telefon oder Video.",
        outcome: "Eine schriftliche Zusammenfassung Ihres Vorhabens.",
      },
      {
        number: "02",
        title: "Angebot",
        summary: "Umfang, Preis, Termin stehen schriftlich fest.",
        outcome: "Ein Angebot mit Festpreis oder Budgetgrenze.",
      },
      {
        number: "03",
        title: "Umsetzung",
        summary: "In kurzen Etappen, mit regelmäßigen Zwischenständen.",
        outcome: "Eine Testversion zum Ausprobieren.",
      },
      {
        number: "04",
        title: "Übergabe",
        summary: "Nach Ihrer Freigabe geht die Lösung live.",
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
        summary: "We discuss your project by phone or video.",
        outcome: "A written summary of your project.",
      },
      {
        number: "02",
        title: "Quote",
        summary: "Scope, price, date are set out in writing.",
        outcome: "A quote with a fixed price or a budget cap.",
      },
      {
        number: "03",
        title: "Build",
        summary: "In short stages, with regular interim versions.",
        outcome: "A test version to try out.",
      },
      {
        number: "04",
        title: "Handover",
        summary: "It goes live once you sign it off.",
        outcome: "Logins, code, documentation belong to you.",
      },
    ],
  },
};

export const getProcessContent = (lang: Lang): ProcessContent => content[lang];
