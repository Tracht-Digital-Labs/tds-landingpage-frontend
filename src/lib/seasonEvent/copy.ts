/**
 * The seasonal game's words (2026-12-23, asked for: the game lives in the
 * page itself, wrong statements are knocked off with the season's
 * projectile, the rules come up in a modal and a win brings a notification).
 * Sie, no amount: the discount is granted in the quote. The wrong statements
 * are digital myths, plainly wrong, and only ever shown once a visitor has
 * started the game.
 */
import type { Season } from "@tracht-digital-labs/tds-shared/seasons";
import type { Lang } from "~/lib/i18n";

export interface SeasonGameCopy {
  /** The game's name, per season. */
  name: Record<Season, string>;
  /** The projectile, per season, for the rules. */
  projectile: Record<Season, string>;
  /** The rules, in the modal. */
  rules: (season: Season, total: number) => string;
  /** The modal's short steps. */
  steps: readonly [string, string, string];
  /** Under the steps: where the win goes. */
  fine: string;
  start: string;
  later: string;
  close: string;
  /** The wrong statements, one per place. */
  myths: readonly string[];
  /** The small tag on every wrong statement. */
  mythTag: string;
  /** A wrong statement's accessible name. */
  hit: (myth: string) => string;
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

const DE: SeasonGameCopy = {
  name: {
    christmas: "Schneeballschlacht",
    newyear: "Korkenknallen",
    easter: "Eierwurf",
    halloween: "Kürbiswurf",
  },
  projectile: {
    christmas: "Schneebällen",
    newyear: "Sektkorken",
    easter: "Ostereiern",
    halloween: "kleinen Kürbissen",
  },
  rules: (season, total) =>
    `Auf dieser Seite haben sich ${total} falsche Aussagen über Digitalisierung versteckt. Werfen Sie alle mit ${DE.projectile[season]} ab und gewinnen Sie einen Rabatt auf Ihr Angebot.`,
  steps: [
    "Die falschen Aussagen kleben neben den Überschriften.",
    "Ein Klick oder die Eingabetaste wirft.",
    "Sind alle getroffen, ist der Rabatt gewonnen.",
  ],
  fine: "Der Gewinn geht mit Ihrer Anfrage über das Kontaktformular mit und wird im Angebot verrechnet.",
  start: "Mitspielen",
  later: "Nicht jetzt",
  close: "Schließen",
  myths: [
    "Ein Faxgerät ersetzt jede Website.",
    "Kunden suchen nur im Telefonbuch.",
    "Backups braucht nur, wer Pech hat.",
    "Das beste Passwort lautet 123456.",
    "Updates installiert man am besten nie.",
  ],
  mythTag: "Falsch",
  hit: (myth) => `Falsche Aussage abwerfen: ${myth}`,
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
    newyear: "Popping corks",
    easter: "Egg toss",
    halloween: "Pumpkin toss",
  },
  projectile: {
    christmas: "snowballs",
    newyear: "champagne corks",
    easter: "Easter eggs",
    halloween: "small pumpkins",
  },
  rules: (season, total) =>
    `${total} wrong statements about going digital are hidden on this page. Knock them all off with ${EN.projectile[season]} and win a discount on your quote.`,
  steps: [
    "The wrong statements stick beside the headings.",
    "A click or the Enter key throws.",
    "Once all are hit, the discount is won.",
  ],
  fine: "The win goes along with your request through the contact form and is taken off the quote.",
  start: "Play",
  later: "Not now",
  close: "Close",
  myths: [
    "A fax machine replaces any website.",
    "Customers only look in the phone book.",
    "Backups are only for the unlucky.",
    "The best password is 123456.",
    "Updates are best never installed.",
  ],
  mythTag: "Wrong",
  hit: (myth) => `Knock off the wrong statement: ${myth}`,
  progress: "{found} of {total}",
  open: "Open the rules",
  wonChip: "Discount won: to the request",
  won: "Discount won. It goes along with your request: to the contact form",
  mark: (season, year) =>
    `Won the ${{ christmas: "Christmas", newyear: "New Year", easter: "Easter", halloween: "Halloween" }[season]} game ${year}`,
  attached: (mark) => `Goes along: ${mark}`,
};

export const gameCopy = (lang: Lang): SeasonGameCopy => (lang === "en" ? EN : DE);
