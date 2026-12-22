/**
 * The event's words (2026-12-22). The section itself shows none (asked for:
 * no texts, no descriptions): these are accessible names, the hidden heading,
 * and the line the contact form shows and sends.
 */
import type { Season } from "@tracht-digital-labs/tds-shared/seasons";
import type { Lang } from "~/lib/i18n";

export interface EventCopy {
  heading: string;
  /** The playing field, per season. */
  game: Record<Season, string>;
  /** One target, per season. */
  target: Record<Season, string>;
  /** A pumpkin before it is opened. */
  closed: string;
  progress: (found: number, total: number) => string;
  /** The way to the contact form once won. */
  claim: string;
  replay: string;
  /** What the contact form adds to the subject. */
  mark: (season: Season, year: number) => string;
  /** The contact form's line that says the win goes along. */
  attached: (mark: string) => string;
}

const DE: EventCopy = {
  heading: "Saison-Event",
  game: {
    christmas: "Schneeballwerfen",
    newyear: "Raketen zünden",
    easter: "Ostereier suchen",
    halloween: "Süßes suchen",
  },
  target: { christmas: "Geschenk treffen", newyear: "Rakete zünden", easter: "Osterei", halloween: "Kürbis öffnen" },
  closed: "Kürbis öffnen",
  progress: (found, total) => `${found} von ${total}`,
  claim: "Gewonnen. Zum Kontaktformular, der Gewinn wird mitgeschickt",
  replay: "Noch einmal spielen",
  mark: (season, year) =>
    `${{ christmas: "Weihnachts", newyear: "Neujahrs", easter: "Oster", halloween: "Halloween" }[season]}-Event ${year} gewonnen`,
  attached: (mark) => `Wird mitgeschickt: ${mark}`,
};

const EN: EventCopy = {
  heading: "Seasonal event",
  game: {
    christmas: "Snowball throw",
    newyear: "Light the rockets",
    easter: "Easter egg hunt",
    halloween: "Find the sweets",
  },
  target: { christmas: "Hit the present", newyear: "Light the rocket", easter: "Easter egg", halloween: "Open the pumpkin" },
  closed: "Open the pumpkin",
  progress: (found, total) => `${found} of ${total}`,
  claim: "Won. To the contact form, the win goes along",
  replay: "Play again",
  mark: (season, year) =>
    `Won the ${{ christmas: "Christmas", newyear: "New Year", easter: "Easter", halloween: "Halloween" }[season]} event ${year}`,
  attached: (mark) => `Goes along: ${mark}`,
};

export const eventCopy = (lang: Lang): EventCopy => (lang === "en" ? EN : DE);
