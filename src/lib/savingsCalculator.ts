import type { Lang } from "./i18n";

/**
 * The home page's time-savings questionnaire (`sections/TimeSavings.astro`).
 *
 * Three questions with fixed answers instead of number fields. Each answer
 * stands for a mid value (minutes, times a week, share of routine); the result
 * multiplies them over 46 working weeks. It is an estimate from the visitor's
 * answers, labelled as such, never a measured figure or a promise
 * (docs/agents/content-cms.md).
 *
 * Kept free of runtime imports: the section's script bundles this file.
 */
export const WORK_WEEKS = 46;
export const WORKDAY_HOURS = 8;

export interface SavingsInput {
  minutes: number;
  perWeek: number;
  share: number;
}

export type QuestionId = keyof SavingsInput;

type Words = Record<Lang, string>;

export interface SavingsQuestion {
  id: QuestionId;
  question: Words;
  answers: readonly { value: number; label: Words }[];
}

export const SAVINGS_QUESTIONS: readonly SavingsQuestion[] = [
  {
    id: "minutes",
    question: { de: "Wie lange dauert der Vorgang?", en: "How long does the task take?" },
    answers: [
      { value: 3, label: { de: "Unter 5 Minuten", en: "Under 5 minutes" } },
      { value: 10, label: { de: "5 bis 15 Minuten", en: "5 to 15 minutes" } },
      { value: 25, label: { de: "15 bis 30 Minuten", en: "15 to 30 minutes" } },
      { value: 45, label: { de: "Länger", en: "Longer" } },
    ],
  },
  {
    id: "perWeek",
    question: { de: "Wie oft fällt er an?", en: "How often does it come up?" },
    answers: [
      { value: 3, label: { de: "Ein paarmal pro Woche", en: "A few times a week" } },
      { value: 5, label: { de: "Täglich", en: "Daily" } },
      { value: 20, label: { de: "Mehrmals täglich", en: "Several times a day" } },
      { value: 50, label: { de: "Ständig", en: "All the time" } },
    ],
  },
  {
    id: "share",
    question: { de: "Wie viel davon ist Routine?", en: "How much of it is routine?" },
    answers: [
      { value: 30, label: { de: "Ein kleiner Teil", en: "A small part" } },
      { value: 50, label: { de: "Etwa die Hälfte", en: "About half" } },
      { value: 80, label: { de: "Fast alles", en: "Almost all" } },
    ],
  },
];

const clamp = (value: number, max: number) => (Number.isFinite(value) ? Math.min(Math.max(value, 0), max) : 0);

/**
 * `year` is the routine share of the task's yearly time `total`, the part
 * software can take over; `days` the same in working days, `kept` what the
 * task still takes. The section's bar (ring on a phone) draws `share`, the
 * saved part of the task's year (2026-12-21: a slice of a whole working year
 * was a sliver for most answers).
 */
export function savings({ minutes, perWeek, share }: SavingsInput) {
  const totalWeekly = (clamp(minutes, 600) * clamp(perWeek, 5000)) / 60;
  const ratio = clamp(share, 100) / 100;
  const total = totalWeekly * WORK_WEEKS;
  const year = total * ratio;
  return { year, days: year / WORKDAY_HOURS, total, share: ratio, kept: total - year };
}

/** Whole hours, one decimal below 10: "8,5", "134", "1.235". */
export function formatSavings(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-GB", {
    maximumFractionDigits: value < 10 ? 1 : 0,
  }).format(value);
}

export interface SavingsCopy {
  headline: string;
  headlineAccent: string;
  /** The card's band (the task), and the heading the estimate takes in its place. */
  formTitle: string;
  /** Under the form's band: what counts as a recurring task, with examples. */
  formLead: string;
  resultTitle: string;
  pending: string;
  /** While answers are missing: one left, two left. Nothing is numbered. */
  pendingOne: string;
  pendingTwo: string;
  /** The three figures' labels and the hours' unit. */
  statYear: string;
  statDays: string;
  statShare: string;
  hours: string;
  days: string;
  /** The chart's two slices and its accessible summary; `{…}` filled in by the script. */
  sliceSaved: string;
  sliceRest: string;
  /** Under the number of days in the middle of the ring. */
  centre: string;
  chartLabel: string;
  /** Over the bar: what its whole length stands for. */
  barCaption: string;
  note: string;
  cta: string;
  /** The CTA once an estimate stands, and the line that says what it carries. */
  ctaReady: string;
  handoff: string;
  /** Clears the answers and brings the questions back. */
  again: string;
  /** The draft handed to the contact form; `{…}` are filled in by the script. */
  draft: string;
}

const copy: Record<Lang, SavingsCopy> = {
  de: {
    headline: "Was Digitalisierung",
    headlineAccent: "an Zeit spart.",
    formTitle: "Ihr wiederkehrender Arbeitsschritt",
    formLead:
      "Denken Sie an eine Aufgabe, die in Ihrem Betrieb immer wieder gleich abläuft: Rechnungen abtippen, Termine bestätigen, Bestellungen von Hand übertragen. Drei Antworten genügen für eine Schätzung.",
    resultTitle: "Geschätzte Ersparnis",
    pending: "Nach drei Antworten erscheint die Schätzung.",
    pendingOne: "Noch eine Antwort bis zur Schätzung.",
    pendingTwo: "Noch zwei Antworten bis zur Schätzung.",
    statYear: "Pro Jahr gespart",
    statDays: "Entspricht",
    statShare: "Anteil am Arbeitsschritt",
    hours: "Stunden",
    days: "Arbeitstage",
    sliceSaved: "Gesparte Zeit",
    sliceRest: "Bleibt für den Arbeitsschritt",
    centre: "gespart",
    chartLabel: "Etwa {year} Stunden oder {days} Arbeitstage gespart, von {total} Stunden, die dieser Arbeitsschritt im Jahr braucht.",
    barCaption: "Ihr Arbeitsschritt über ein Jahr",
    note: "Eine grobe Schätzung aus Ihren Antworten, keine Zusage.",
    cta: "Erstgespräch vereinbaren",
    ctaReady: "Diesen Ablauf besprechen",
    handoff: "Ihre Antworten gehen als Entwurf ins Kontaktformular.",
    again: "Nochmal ausfüllen",
    draft:
      "Aus dem Zeitersparnis-Fragebogen: Dauer {minutes}, Häufigkeit {perWeek}, Routine {share}. Geschätzt etwa {year} Stunden pro Jahr.\n\nUm diesen Ablauf geht es: ",
  },
  en: {
    headline: "How much time",
    headlineAccent: "digitalization saves.",
    formTitle: "Your recurring task",
    formLead:
      "Think of a task in your business that runs the same way again and again: typing up invoices, confirming appointments, copying orders by hand. Three answers are enough for an estimate.",
    resultTitle: "Estimated saving",
    pending: "The estimate appears after three answers.",
    pendingOne: "One more answer to the estimate.",
    pendingTwo: "Two more answers to the estimate.",
    statYear: "Saved per year",
    statDays: "Equals",
    statShare: "Share of the task",
    hours: "hours",
    days: "working days",
    sliceSaved: "Time saved",
    sliceRest: "Left for the task",
    centre: "saved",
    chartLabel: "About {year} hours or {days} working days saved, out of the {total} hours this task takes a year.",
    barCaption: "Your task over one year",
    note: "A rough estimate from your answers, not a promise.",
    cta: "Book a first conversation",
    ctaReady: "Talk this task through",
    handoff: "Your answers go into the contact form as a draft.",
    again: "Fill in again",
    draft:
      "From the time-savings questionnaire: duration {minutes}, frequency {perWeek}, routine {share}. Estimated at about {year} hours per year.\n\nThe task in question: ",
  },
};

export function getSavingsCopy(lang: Lang): SavingsCopy {
  return copy[lang];
}

/** The answer label behind a value, for the contact draft. */
export function answerLabel(id: QuestionId, value: number, lang: Lang): string {
  const question = SAVINGS_QUESTIONS.find((item) => item.id === id);
  return question?.answers.find((answer) => answer.value === value)?.label[lang] ?? String(value);
}

/** `product` is the chosen product's title; without one the draft names none. */
export function savingsDraft(template: string, input: SavingsInput, lang: Lang): string {
  const values: Record<string, string> = {
    minutes: answerLabel("minutes", input.minutes, lang),
    perWeek: answerLabel("perWeek", input.perWeek, lang),
    share: answerLabel("share", input.share, lang),
    year: formatSavings(savings(input).year, lang),
  };
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
