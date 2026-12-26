/**
 * What kind of game each season plays and how much there is to find or hit,
 * read by the rules (rendered) and by the game (in the browser). A `hunt`
 * hides things in the page; a `stage` is played inside the modal. Halloween
 * also hides pumpkins with something sour in them, which do not count.
 */
import type { Season } from "@tracht-digital-labs/tds-shared/seasons";

export interface GameSize {
  kind: "hunt" | "stage";
  targets: number;
  decoys: number;
}

export const GAME_SIZE: Readonly<Record<Season, GameSize>> = {
  christmas: { kind: "hunt", targets: 5, decoys: 0 },
  // One rocket per digit of the year.
  newyear: { kind: "stage", targets: 4, decoys: 0 },
  easter: { kind: "hunt", targets: 6, decoys: 0 },
  halloween: { kind: "hunt", targets: 5, decoys: 3 },
};
