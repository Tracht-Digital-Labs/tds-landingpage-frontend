import type { Lang } from "./i18n";

/**
 * The home page's process section ("Wie läuft ein Webprojekt ab?"), as
 * committed copy.
 *
 * Rewritten 2026-12-29 (asked for: SEO, GEO, AEO, attractive for customers):
 * the headline is the question people search for, `lead` answers it on its
 * own (what, who, which steps, what it means for you), and each step is named
 * by what the customer does. Every promise restates an answer in `faq.ts`
 * (price and date before the commitment, own preview, introduction, code and
 * logins); keep the two in step.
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
  /** The question's answer in two sentences, quotable without the steps. */
  lead: string;
  steps: ProcessStepContent[];
}

const content: Record<Lang, ProcessContent> = {
  de: {
    headline: "Wie läuft ein Webprojekt ab?",
    headlineAccent: "",
    lead: "Ihre Website, Ihr Onlineshop oder Ihre eigene Software entsteht bei Tracht Digital Solutions in vier Schritten: vom Erstgespräch über Angebot und Umsetzung bis zur Übergabe. Preis und Termin kennen Sie vor Ihrer Zusage, und Julian Tracht bleibt durchgehend Ihr Ansprechpartner.",
    steps: [
      {
        number: "01",
        title: "Vorhaben besprechen",
        summary: "Sie erzählen per Telefon oder Video, was Sie brauchen.",
        outcome: "Ihr Vorhaben, schriftlich zusammengefasst.",
      },
      {
        number: "02",
        title: "Angebot erhalten",
        summary: "Sie kennen Umfang, Preis, Termin vor Ihrer Zusage.",
        outcome: "Festpreis oder Budgetgrenze, schriftlich.",
      },
      {
        number: "03",
        title: "Vorschau testen",
        summary: "Sie probieren jeden Zwischenstand in Ihrer eigenen Vorschau aus.",
        outcome: "Eine fertige Lösung, die Sie schon kennen.",
      },
      {
        number: "04",
        title: "Live gehen",
        summary: "Nach Ihrer Freigabe geht alles online, mit Einweisung für Sie.",
        outcome: "Code, Daten, Zugänge gehören Ihnen.",
      },
    ],
  },
  en: {
    headline: "How does a web project work?",
    headlineAccent: "",
    lead: "Your website, online shop or custom software takes four steps at Tracht Digital Solutions: from the first conversation through quote and build to the handover. You know the price and the date before you commit, and Julian Tracht stays your contact throughout.",
    steps: [
      {
        number: "01",
        title: "Discuss your project",
        summary: "You tell me by phone or video what you need.",
        outcome: "Your project, summed up in writing.",
      },
      {
        number: "02",
        title: "Get your quote",
        summary: "You know scope, price, date before you commit.",
        outcome: "A fixed price or a budget cap, in writing.",
      },
      {
        number: "03",
        title: "Test the preview",
        summary: "You try out every interim version in your own preview.",
        outcome: "A finished solution you already know.",
      },
      {
        number: "04",
        title: "Go live",
        summary: "It goes online once you approve it, with an introduction for you.",
        outcome: "Code, data, logins belong to you.",
      },
    ],
  },
};

export const getProcessContent = (lang: Lang): ProcessContent => content[lang];
