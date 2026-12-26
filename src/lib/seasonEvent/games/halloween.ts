/**
 * Halloween, trick or treat: small pumpkins in corners, after texts and in
 * closed answers. Opened with a click (or Enter), most hold sweets, which
 * fly to the chip; the others hold a spider, which only drops down and
 * does not count, but gives a hint in return (`../game.ts`). An opened
 * pumpkin crumbles away.
 */
import { CANDIES, PUMPKIN, SPIDER } from "../art";
import { bump, calm, fly, pointOf, scatter, shrinkAway, wait } from "../fx";
import { NOOK_SPOTS, placeInSpot } from "../spots";
import { smallTarget, type HuntGame } from "./types";

const LABEL = { de: "Kürbis öffnen", en: "Open the pumpkin" } as const;
const LID_MS = 280;
const SPIDER_MS = 1100;

const PEEL = ["#e9781c", "#c25f10", "#f2a92a"] as const;

/** The empty pumpkin goes in a puff of its own peel. */
function crumbleAway(pumpkin: HTMLElement): Promise<void> {
  scatter(pointOf(pumpkin), { count: 12, colours: PEEL, spread: 38, fall: 48, shape: "bit" });
  return shrinkAway(pumpkin);
}

function dropSpider(from: HTMLElement): Promise<void> {
  const spider = document.createElement("span");
  spider.className = "season-spider";
  spider.setAttribute("aria-hidden", "true");
  spider.innerHTML = SPIDER;
  from.append(spider);
  return wait(SPIDER_MS).then(() => spider.remove());
}

export const game: HuntGame = {
  kind: "hunt",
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
    if (pick.item < 0) {
      await dropSpider(pumpkin);
      return crumbleAway(pumpkin);
    }
    const flight = fly(CANDIES[pick.item] ?? CANDIES[0], pointOf(pumpkin), pointOf(chip), { duration: 640, spin: 540 });
    await Promise.all([flight, crumbleAway(pumpkin)]);
    bump(chip);
  },
};
