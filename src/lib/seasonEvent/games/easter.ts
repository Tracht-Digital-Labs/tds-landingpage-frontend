/**
 * Easter, an egg hunt: painted eggs, small and tilted, in corners, after
 * texts and in closed answers. A click (or Enter) puts an egg into the
 * basket at the bottom left; petals stay behind where it lay.
 */
import { EGGS } from "../art";
import { bump, fly, pointOf, scatter } from "../fx";
import { NOOK_SPOTS, placeInSpot } from "../spots";
import { smallTarget, type HuntGame } from "./types";

const LABEL = { de: "Osterei einsammeln", en: "Collect the Easter egg" } as const;

const PETALS = ["#f7a8c4", "#f2c230", "#8ccf9f"] as const;

export const game: HuntGame = {
  kind: "hunt",
  pool: NOOK_SPOTS,
  variants: EGGS.length,
  build(host, spot, pick, { lang }) {
    const egg = smallTarget(EGGS[pick.item] ?? EGGS[0], LABEL[lang], "egg");
    placeInSpot(host, spot, egg);
    return egg;
  },
  async hit(egg, pick, { chip }) {
    const from = pointOf(egg);
    egg.setAttribute("data-hit", "");
    scatter(from, { count: 12, colours: PETALS, spread: 44, fall: 40, shape: "petal", ms: 1100 });
    await fly(EGGS[pick.item] ?? EGGS[0], from, pointOf(chip), { duration: 680, spin: 360 });
    bump(chip);
  },
};
