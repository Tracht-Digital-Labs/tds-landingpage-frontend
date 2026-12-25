/**
 * The seasonal games' words (2026-12-23, asked for: a game of its own per
 * season, hidden in the page itself, the rules in a modal and a notification
 * on a win). Sie, no amount: the discount is granted in the quote. What a
 * game hides (its sentences too) is in `games/*`, loaded only once a
 * visitor plays, never here: this is rendered into every page.
 */
import type { Season } from "@tracht-digital-labs/tds-shared/seasons";
import type { Lang } from "~/lib/i18n";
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

const DE: SeasonGameCopy = {
  name: {
    christmas: "Schneeballschlacht",
    newyear: "Feuerwerk",
    easter: "Ostereiersuche",
    halloween: "Süßes oder Saures",
  },
  rules: {
    christmas: `In den Texten dieser Seite haben sich ${n("christmas")} falsche Aussagen über Digitalisierung versteckt. Jede liest sich wie ein ganz normaler Satz. Lesen Sie genau, werfen Sie jede mit einem Schneeball ab und gewinnen Sie einen Rabatt auf Ihr Angebot.`,
    newyear: `Auf dieser Seite stecken ${n("newyear")} kleine Raketen. Finden und zünden Sie alle und gewinnen Sie einen Rabatt auf Ihr Angebot.`,
    easter: `Auf dieser Seite sind ${n("easter")} bemalte Ostereier versteckt. Sammeln Sie alle ein und gewinnen Sie einen Rabatt auf Ihr Angebot.`,
    halloween: `Auf dieser Seite stehen ${all("halloween")} kleine Kürbisse. In ${n("halloween")} davon liegen Süßigkeiten, in den anderen etwas Saures. Finden Sie alle Süßigkeiten und gewinnen Sie einen Rabatt auf Ihr Angebot.`,
  },
  steps: {
    christmas: [
      "Die falschen Sätze stehen mitten im Text, auch in zugeklappten Antworten.",
      "Ein Klick auf den Satz oder die Eingabetaste wirft.",
      `Sind alle ${n("christmas")} getroffen, ist der Rabatt gewonnen.`,
    ],
    newyear: [
      "Die Raketen stecken in Ecken, hinter Texten und in zugeklappten Antworten.",
      "Ein Klick oder die Eingabetaste zündet.",
      `Sind alle ${n("newyear")} gestartet, ist der Rabatt gewonnen.`,
    ],
    easter: [
      "Die Eier liegen in Ecken, hinter Texten und in zugeklappten Antworten.",
      "Ein Klick oder die Eingabetaste legt ein Ei in den Korb unten links.",
      `Sind alle ${n("easter")} im Korb, ist der Rabatt gewonnen.`,
    ],
    halloween: [
      "Die Kürbisse stehen in Ecken, hinter Texten und in zugeklappten Antworten.",
      "Ein Klick oder die Eingabetaste öffnet den Deckel.",
      `Sind alle ${n("halloween")} Süßigkeiten gefunden, ist der Rabatt gewonnen.`,
    ],
  },
  fine: "Der Gewinn geht mit Ihrer Anfrage über das Kontaktformular mit und wird im Angebot verrechnet.",
  start: "Mitspielen",
  later: "Nicht jetzt",
  close: "Schließen",
  wrongTag: "Falsch",
  progress: "{found} von {total}",
  open: "Spielregeln öffnen",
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
    christmas: `${n("christmas")} wrong statements about going digital are hidden in the texts on this page. They look like any other sentence. Read closely, hit each one with a snowball and win a discount on your quote.`,
    newyear: `${n("newyear")} small rockets are tucked away on this page. Find and light them all and win a discount on your quote.`,
    easter: `${n("easter")} painted Easter eggs are hidden on this page. Collect them all and win a discount on your quote.`,
    halloween: `${all("halloween")} small pumpkins stand on this page. ${n("halloween")} of them hold sweets, the others a trick. Find all the sweets and win a discount on your quote.`,
  },
  steps: {
    christmas: [
      "The wrong sentences sit in the running text, in folded answers too.",
      "A click on the sentence or the Enter key throws.",
      `Once all ${n("christmas")} are hit, the discount is won.`,
    ],
    newyear: [
      "The rockets sit in corners, after texts and in folded answers.",
      "A click or the Enter key lights one.",
      `Once all ${n("newyear")} are up, the discount is won.`,
    ],
    easter: [
      "The eggs lie in corners, after texts and in folded answers.",
      "A click or the Enter key puts an egg into the basket at the bottom left.",
      `Once all ${n("easter")} are in the basket, the discount is won.`,
    ],
    halloween: [
      "The pumpkins stand in corners, after texts and in folded answers.",
      "A click or the Enter key lifts the lid.",
      `Once all ${n("halloween")} sweets are found, the discount is won.`,
    ],
  },
  fine: "The win goes along with your request through the contact form and is taken off the quote.",
  start: "Play",
  later: "Not now",
  close: "Close",
  wrongTag: "Wrong",
  progress: "{found} of {total}",
  open: "Open the rules",
  wonChip: "Discount won: to the request",
  won: "Discount won. It goes along with your request: to the contact form",
  mark: (season, year) =>
    `Won the ${{ christmas: "Christmas", newyear: "New Year", easter: "Easter", halloween: "Halloween" }[season]} game ${year}`,
  attached: (mark) => `Goes along: ${mark}`,
};

export const gameCopy = (lang: Lang): SeasonGameCopy => (lang === "en" ? EN : DE);
