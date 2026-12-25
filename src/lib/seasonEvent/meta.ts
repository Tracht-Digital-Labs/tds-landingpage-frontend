/**
 * How many targets each season's game hides, read by the rules (rendered)
 * and by the game (in the browser). Halloween also hides pumpkins with
 * something sour in them, which do not count.
 */
import type { Season } from "@tracht-digital-labs/tds-shared/seasons";

export const GAME_SIZE: Readonly<Record<Season, { targets: number; decoys: number }>> = {
  christmas: { targets: 5, decoys: 0 },
  newyear: { targets: 5, decoys: 0 },
  easter: { targets: 6, decoys: 0 },
  halloween: { targets: 5, decoys: 3 },
};
