/**
 * Christmas, a snowball fight: false sentences about going digital hide in
 * the page's running text, set exactly like it. Found by reading; a click
 * (or Enter) throws a snowball, the sentence is struck through, marked
 * "Falsch" and falls apart letter by letter. Loaded only once a visitor plays, so these
 * sentences are never in the page's HTML.
 */
import { SNOWBALL } from "../art";
import { calm, crumble, fly, pointOf, scatter, wait } from "../fx";
import { TEXT_SPOTS, placeInSpot } from "../spots";
import type { HuntGame } from "./types";

export const WORDS = {
  de: {
    tag: "Falsch",
    lies: [
      "Ein Faxgerät ersetzt jede Website.",
      "Kunden suchen ohnehin nur im Telefonbuch.",
      "Backups braucht nur, wer Pech hat.",
      "Das sicherste Passwort lautet 123456.",
      "Updates installiert man am besten nie.",
      "Eine Website fasst man nach dem Start nie wieder an.",
      "Auf dem Handy schaut sich niemand Websites an.",
      "Für den Datenschutz reicht ein Satz im Impressum.",
    ],
  },
  en: {
    tag: "Wrong",
    lies: [
      "A fax machine replaces any website.",
      "Customers only ever look in the phone book.",
      "Backups are only for the unlucky.",
      "The safest password is 123456.",
      "Updates are best never installed.",
      "A website never needs touching after launch.",
      "Nobody looks at websites on a phone.",
      "One sentence in the imprint covers data protection.",
    ],
  },
} as const;

/** How long the struck sentence stays before it goes; calm it only goes, so it stays longer. */
const STRUCK_MS = 750;
const STRUCK_CALM_MS = 1200;
/** Snow that shows on paper and on the dark ground alike. */
const SNOW = ["#ffffff", "#b9c9e2", "#8fb2e8"] as const;

export const game: HuntGame = {
  kind: "hunt",
  pool: TEXT_SPOTS,
  variants: WORDS.de.lies.length,
  build(host, spot, pick, { lang }) {
    // A span, not a button: it has to wrap like the sentence it sits in.
    const lie = document.createElement("span");
    lie.className = "season-lie";
    lie.setAttribute("role", "button");
    lie.tabIndex = 0;
    lie.dataset.tag = WORDS[lang].tag;
    lie.textContent = WORDS[lang].lies[pick.item] ?? "";
    placeInSpot(host, { ...spot, edge: "end" }, lie);
    return lie;
  },
  async hit(lie, _pick, { chip }) {
    const at = pointOf(lie);
    if (!calm()) await fly(SNOWBALL, pointOf(chip), at);
    scatter(at, { count: 16, colours: SNOW, spread: 54, fall: 46, shape: "dot" });
    lie.setAttribute("data-hit", "");
    await wait(calm() ? STRUCK_CALM_MS : STRUCK_MS);
    await crumble(lie);
  },
};
