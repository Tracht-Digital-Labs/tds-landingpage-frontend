/**
 * Halloween, trick or treat: small pumpkins in corners, after texts and in
 * closed answers. Opened with a click (or Enter), most hold sweets, which
 * fly to the chip; the others hold a spider, which only drops down and
 * does not count.
 */
import { CANDIES, PUMPKIN, SPIDER } from "../art";
import { calm, fly, pointOf, wait } from "../fx";
import { NOOK_SPOTS, placeInSpot } from "../spots";
import { smallTarget, type SeasonGame } from "./types";

const LABEL = { de: "Kürbis öffnen", en: "Open the pumpkin" } as const;
const LID_MS = 280;
const SPIDER_MS = 1100;

function dropSpider(from: HTMLElement): Promise<void> {
  const spider = document.createElement("span");
  spider.className = "season-spider";
  spider.setAttribute("aria-hidden", "true");
  spider.innerHTML = SPIDER;
  from.append(spider);
  return wait(SPIDER_MS).then(() => spider.remove());
}

export const game: SeasonGame = {
  pool: NOOK_SPOTS,
  variants: CANDIES.length,
  build(host, spot, _pick, { lang }) {
    const pumpkin = smallTarget(PUMPKIN, LABEL[lang], "pumpkin");
    placeInSpot(host, spot, pumpkin);
    return pumpkin;
  },
  async hit(pumpkin, pick, { chip }) {
    pumpkin.setAttribute("data-open", "");
    if (!calm()) await wait(LID_MS);
    // The spider shows calm too (it only hangs there then): a sour pumpkin must not look like a sweet one.
    if (pick.item < 0) await dropSpider(pumpkin);
    else if (!calm()) await fly(CANDIES[pick.item] ?? CANDIES[0], pointOf(pumpkin), pointOf(chip), { duration: 600, spin: 540 });
  },
};
