/**
 * The New Year game's rules without a screen: how high a rocket is, where
 * its ring hangs and which dots a digit is made of. Heights run from 0 (the
 * ground) to 1 (the top of the flight area).
 */

/** The rocket climbs to here, stands still for a moment and falls back. */
const APEX = 0.94;

export interface Ring {
  /** Height of the ring's centre. */
  at: number;
  /** Half its height: the rocket's centre has to be this close. */
  reach: number;
}

export type Verdict = "centre" | "hit" | "low" | "high";

/** Each rocket flies a little faster than the one before. */
export const flightMs = (round: number) => 3600 - Math.min(round, 3) * 300;

/** Height after `ms`; the way down passes the ring a second time. */
export function heightAt(ms: number, round: number): number {
  const t = Math.min(Math.max(ms / flightMs(round), 0), 1);
  return 4 * APEX * t * (1 - t);
}

/** Where a ring hangs; `seed` in 0…1 varies it. */
export const ringAt = (seed: number) => 0.42 + seed * 0.34;

/** Half a ring's height: every miss makes it larger, up to a limit. */
export const ringReach = (round: number, misses: number) =>
  Math.min(0.13 - Math.min(round, 3) * 0.01 + misses * 0.03, 0.22);

export function judge(height: number, ring: Ring): Verdict {
  const off = height - ring.at;
  if (Math.abs(off) <= ring.reach / 3) return "centre";
  if (Math.abs(off) <= ring.reach) return "hit";
  return off < 0 ? "low" : "high";
}

/** Digits on a grid of 5 × 7, row by row. */
const DIGITS: Readonly<Record<string, readonly string[]>> = {
  0: [" ### ", "#   #", "#   #", "#   #", "#   #", "#   #", " ### "],
  1: ["  #  ", " ##  ", "  #  ", "  #  ", "  #  ", "  #  ", " ### "],
  2: [" ### ", "#   #", "    #", "   # ", "  #  ", " #   ", "#####"],
  3: [" ### ", "#   #", "    #", "  ## ", "    #", "#   #", " ### "],
  4: ["   # ", "  ## ", " # # ", "#  # ", "#####", "   # ", "   # "],
  5: ["#####", "#    ", "#### ", "    #", "    #", "#   #", " ### "],
  6: [" ### ", "#    ", "#    ", "#### ", "#   #", "#   #", " ### "],
  7: ["#####", "    #", "   # ", "  #  ", "  #  ", " #   ", " #   "],
  8: [" ### ", "#   #", "#   #", " ### ", "#   #", "#   #", " ### "],
  9: [" ### ", "#   #", "#   #", " ####", "    #", "    #", " ### "],
};

export const DIGIT_COLS = 5;
export const DIGIT_ROWS = 7;

/** The cells of a digit that shine. */
export function digitDots(digit: string): { col: number; row: number }[] {
  return (DIGITS[digit] ?? []).flatMap((line, row) =>
    [...line].flatMap((cell, col) => (cell === "#" ? [{ col, row }] : [])),
  );
}
