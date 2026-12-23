/**
 * New Year, fireworks: small rockets stuck in corners, after texts and in
 * closed answers. A click (or Enter) lights one; it climbs and bursts.
 */
import { ROCKETS } from "../art";
import { calm, markAt, pointOf } from "../fx";
import { NOOK_SPOTS, placeInSpot } from "../spots";
import { smallTarget, type SeasonGame } from "./types";

const LABEL = { de: "Rakete zünden", en: "Light the rocket" } as const;
const CLIMB_MS = 700;

export const game: SeasonGame = {
  pool: NOOK_SPOTS,
  variants: ROCKETS.length,
  build(host, spot, pick, { lang }) {
    const rocket = smallTarget(ROCKETS[pick.item] ?? ROCKETS[0], LABEL[lang], "rocket");
    placeInSpot(host, spot, rocket);
    return rocket;
  },
  async hit(rocket) {
    if (calm() || typeof rocket.animate !== "function") return;
    const start = pointOf(rocket);
    const climb = Math.min(window.innerHeight * 0.45, start.y - 24);
    await rocket
      .animate([{ transform: "translateY(0) rotate(0deg)" }, { transform: `translateY(${-climb}px) rotate(0deg)` }], {
        duration: CLIMB_MS,
        easing: "cubic-bezier(0.4, 0, 0.9, 0.6)",
        fill: "forwards",
      })
      .finished.catch(() => undefined);
    rocket.setAttribute("data-hit", "");
    markAt("season-burst", { x: start.x, y: start.y - climb }, 900);
  },
};
