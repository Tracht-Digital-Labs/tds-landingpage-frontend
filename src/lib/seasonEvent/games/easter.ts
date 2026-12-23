/**
 * Easter, an egg hunt: painted eggs, small and tilted, in corners, after
 * texts and in closed answers. A click (or Enter) puts an egg into the
 * basket at the bottom left.
 */
import { EGGS } from "../art";
import { calm, fly, pointOf } from "../fx";
import { NOOK_SPOTS, placeInSpot } from "../spots";
import { smallTarget, type SeasonGame } from "./types";

const LABEL = { de: "Osterei einsammeln", en: "Collect the Easter egg" } as const;

export const game: SeasonGame = {
  pool: NOOK_SPOTS,
  variants: EGGS.length,
  build(host, spot, pick, { lang }) {
    const egg = smallTarget(EGGS[pick.item] ?? EGGS[0], LABEL[lang], "egg");
    placeInSpot(host, spot, egg);
    return egg;
  },
  async hit(egg, pick, { chip }) {
    egg.setAttribute("data-hit", "");
    if (!calm()) await fly(EGGS[pick.item] ?? EGGS[0], pointOf(egg), pointOf(chip), { duration: 620, spin: 360 });
  },
};
