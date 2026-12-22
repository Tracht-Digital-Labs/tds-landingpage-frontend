/**
 * Small seasonal easter eggs that need a line of script (2026-12-22, asked
 * for: more small easter eggs). Everything else seasonal is CSS keyed to
 * `html[data-season]` (`lib/seasons.ts`, `styles/seasons.css`).
 *
 * - A magic word: typing the season's word anywhere on the page (never in a
 *   form field) sets `html[data-season-flurry]` for a few seconds; the
 *   particles grow and the figures hop.
 * - A note in the browser console for whoever reads it, with the word.
 *
 * Both run only in the browser and only in a season, so a cached page stays
 * the same for everyone.
 */
import type { Lang } from "./i18n";
import { SEASONS, type Season } from "./seasons";

/** The words, German and English on both sites; lower case, letters only. */
export const SEASON_WORDS: Record<Season, readonly string[]> = {
  christmas: ["schnee", "snow"],
  newyear: ["prost", "cheers"],
  easter: ["hase", "bunny"],
  halloween: ["buh", "boo"],
};

/** How long the flurry lasts. */
export const FLURRY_MS = 6000;

/** The longest word, so the typed buffer never grows past it. */
export const WORD_BUFFER = Math.max(...Object.values(SEASON_WORDS).flat().map((w) => w.length));

export function isSeason(value: string | null | undefined): value is Season {
  return SEASONS.includes(value as Season);
}

/** Whether the last letters typed spell one of the season's words. */
export function endsWithSeasonWord(typed: string, season: Season): boolean {
  const text = typed.toLowerCase();
  return SEASON_WORDS[season].some((word) => text.endsWith(word));
}

const NOTES: Record<Lang, Record<Season, string>> = {
  de: {
    christmas: "Frohe Weihnachten! Ein kleiner Tipp: Tippen Sie auf der Seite „schnee“.",
    newyear: "Einen guten Start ins neue Jahr! Ein kleiner Tipp: Tippen Sie auf der Seite „prost“.",
    easter: "Frohe Ostern! Ein kleiner Tipp: Tippen Sie auf der Seite „hase“.",
    halloween: "Happy Halloween! Ein kleiner Tipp: Tippen Sie auf der Seite „buh“.",
  },
  en: {
    christmas: "Merry Christmas! A small tip: type “snow” anywhere on the page.",
    newyear: "A happy new year! A small tip: type “cheers” anywhere on the page.",
    easter: "Happy Easter! A small tip: type “bunny” anywhere on the page.",
    halloween: "Happy Halloween! A small tip: type “boo” anywhere on the page.",
  },
};

/** The console note, naming the word of the page's own language. */
export function seasonConsoleNote(lang: Lang, season: Season): string {
  return NOTES[lang][season];
}
