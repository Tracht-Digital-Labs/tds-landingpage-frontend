/**
 * The seasonal games' words (2026-12-23, asked for: a game of its own per
 * season, the rules in a modal and a notification on a win). Sie, no amount: the discount is granted in the quote. What a
 * game hides (its sentences too) is in `games/*`, loaded only once a
 * visitor plays, never here: this is rendered into every page.
 */
import type { Season } from "@tracht-digital-labs/tds-shared/seasons";
import type { Lang } from "~/lib/i18n";
import type { HintLabels } from "./hints";
import { GAME_SIZE } from "./meta";

export interface SeasonGameCopy {
  /** The game's name, per season. */
  name: Record<Season, string>;
  /** The rules, in the modal, per season. */
  rules: Record<Season, string>;
  /** The modal's short steps, per season. */
  steps: Record<Season, readonly [string, string, string]>;
  /** Under the steps: where the win goes. */
  fine: string;
  start: string;
  later: string;
  close: string;
  /** The small tag on the Christmas picture's false sentence. */
  wrongTag: string;
  /** The count, "{found}" and "{total}" filled in by the game. */
  progress: string;
  /** The game chip's accessible name while it waits to be started. */
  open: string;
  /** The chip's hint button, and what a hint says; "{place}" is a section's heading. */
  hintButton: string;
  hint: HintLabels;
  /** The game chip once won, a link to the contact form. */
  wonChip: string;
  /** The win notification. */
  won: string;
  /** What the contact form adds to the subject. */
  mark: (season: Season, year: number) => string;
  /** The contact form's line that says the win goes along. */
  attached: (mark: string) => string;
}

const n = (season: Season) => GAME_SIZE[season].targets;
const all = (season: Season) => GAME_SIZE[season].targets + GAME_SIZE[season].decoys;

/** The hunts' last step: how the chip helps (`hints.ts`). */
const HELP_DE = "Das Symbol unten links leuchtet, wenn etwas in Sichtweite ist. Der Knopf „Tipp“ hilft weiter.";
const HELP_EN = "The icon at the bottom left lights up when something is in view. The “Hint” button helps you on.";

const DE: SeasonGameCopy = {
  name: {
    christmas: "Schneeballschlacht",
    newyear: "Feuerwerk",
    easter: "Ostereiersuche",
    halloween: "Süßes oder Saures",
  },
  rules: {
    christmas: `In die Texte dieser Seite haben sich ${n("christmas")} falsche Aussagen über Digitalisierung geschlichen. Treffen Sie alle mit einem Schneeball und gewinnen Sie einen Rabatt auf Ihr Angebot.`,
    newyear: `Schreiben Sie mit ${n("newyear")} Raketen das neue Jahr in den Himmel und gewinnen Sie einen Rabatt auf Ihr Angebot.`,
    easter: `Auf dieser Seite liegen ${n("easter")} bemalte Ostereier. Sammeln Sie alle ein und gewinnen Sie einen Rabatt auf Ihr Angebot.`,
    halloween: `Auf dieser Seite stehen ${all("halloween")} kleine Kürbisse, in ${n("halloween")} davon liegen Süßigkeiten. Finden Sie diese und gewinnen Sie einen Rabatt auf Ihr Angebot.`,
  },
  steps: {
    christmas: [
      "Lesen Sie genau, auch in zugeklappten Antworten.",
      "Ein Klick auf den falschen Satz wirft den Schneeball.",
      HELP_DE,
    ],
    newyear: [
      "Starten Sie die Rakete und zünden Sie sie, wenn sie im Ring ist.",
      "Jeder Treffer schreibt eine Ziffer der Jahreszahl.",
      "Daneben? Der Ring wird größer. Auf Wunsch spielen Sie ohne Zeitdruck.",
    ],
    easter: [
      "Schauen Sie in Ecken, hinter Texte und in zugeklappte Antworten.",
      "Ein Klick legt das Ei in den Korb.",
      HELP_DE,
    ],
    halloween: [
      "Schauen Sie in Ecken, hinter Texte und in zugeklappte Antworten.",
      "Ein Klick öffnet den Kürbis. Sitzt eine Spinne darin, bekommen Sie einen Tipp.",
      HELP_DE,
    ],
  },
  fine: "Der Gewinn geht mit Ihrer Anfrage über das Kontaktformular mit und wird im Angebot verrechnet.",
  start: "Mitspielen",
  later: "Nicht jetzt",
  close: "Schließen",
  wrongTag: "Falsch",
  progress: "{found} von {total}",
  open: "Minispiel öffnen",
  hintButton: "Tipp",
  hint: { section: "Suchen Sie im Abschnitt „{place}“.", spot: "Hier ist etwas versteckt." },
  wonChip: "Rabatt gewonnen: zur Anfrage",
  won: "Rabatt gewonnen. Er geht mit Ihrer Anfrage mit: zum Kontaktformular",
  mark: (season, year) =>
    `${{ christmas: "Weihnachts", newyear: "Neujahrs", easter: "Oster", halloween: "Halloween" }[season]}-Spiel ${year} gewonnen`,
  attached: (mark) => `Wird mitgeschickt: ${mark}`,
};

const EN: SeasonGameCopy = {
  name: {
    christmas: "Snowball fight",
    newyear: "Fireworks",
    easter: "Easter egg hunt",
    halloween: "Trick or treat",
  },
  rules: {
    christmas: `${n("christmas")} wrong statements about going digital have slipped into the texts on this page. Hit them all with a snowball and win a discount on your quote.`,
    newyear: `Write the new year in the sky with ${n("newyear")} rockets and win a discount on your quote.`,
    easter: `${n("easter")} painted Easter eggs lie on this page. Collect them all and win a discount on your quote.`,
    halloween: `${all("halloween")} small pumpkins stand on this page, ${n("halloween")} of them hold sweets. Find those and win a discount on your quote.`,
  },
  steps: {
    christmas: [
      "Read closely, in folded answers too.",
      "A click on the wrong sentence throws the snowball.",
      HELP_EN,
    ],
    newyear: [
      "Launch the rocket and light it while it is inside the ring.",
      "Each hit writes one digit of the year.",
      "Missed? The ring grows. You can also play without time pressure.",
    ],
    easter: [
      "Look in corners, after texts and in folded answers.",
      "A click puts the egg into the basket.",
      HELP_EN,
    ],
    halloween: [
      "Look in corners, after texts and in folded answers.",
      "A click opens the pumpkin. If a spider sits inside, you get a hint.",
      HELP_EN,
    ],
  },
  fine: "The win goes along with your request through the contact form and is taken off the quote.",
  start: "Play",
  later: "Not now",
  close: "Close",
  wrongTag: "Wrong",
  progress: "{found} of {total}",
  open: "Open the mini game",
  hintButton: "Hint",
  hint: { section: "Look in the section “{place}”.", spot: "Something is hidden here." },
  wonChip: "Discount won: to the request",
  won: "Discount won. It goes along with your request: to the contact form",
  mark: (season, year) =>
    `Won the ${{ christmas: "Christmas", newyear: "New Year", easter: "Easter", halloween: "Halloween" }[season]} game ${year}`,
  attached: (mark) => `Goes along: ${mark}`,
};

export const gameCopy = (lang: Lang): SeasonGameCopy => (lang === "en" ? EN : DE);
