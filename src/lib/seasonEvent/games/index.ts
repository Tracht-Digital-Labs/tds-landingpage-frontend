/** Each season's game, loaded only once a visitor plays (or resumes a play). */
import type { Season } from "@tracht-digital-labs/tds-shared/seasons";
import type { SeasonGame } from "./types";

export const GAMES: Readonly<Record<Season, () => Promise<{ game: SeasonGame }>>> = {
  christmas: () => import("./christmas"),
  newyear: () => import("./newyear"),
  easter: () => import("./easter"),
  halloween: () => import("./halloween"),
};
