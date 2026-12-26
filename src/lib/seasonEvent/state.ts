/**
 * The seasonal game's win (2026-12-22, asked for: a game on the home
 * page; a win goes along with the contact form and the discount is granted
 * in the quote). Stored like the splash: for the tab session, and across
 * visits only with "Komfort" consent (`functional`). Never sent anywhere on
 * its own; the contact form adds it to the subject it already sends.
 */
import { consentGranted } from "@tracht-digital-labs/tds-shared/consent";
import { isSeason, seasonWindows, type Season } from "@tracht-digital-labs/tds-shared/seasons";

export const EVENT_KEY = "tds-season-event";

/** One season's run: which season, and the year its marker names. */
export interface EventRun {
  season: Season;
  year: number;
}

const isoDay = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/**
 * The run a season belongs to on a day: the year its window ends in (the New
 * Year window of December 2026 is the 2027 event). A season previewed outside
 * its window belongs to its next one.
 */
export function eventRun(season: Season, now: Date): EventRun {
  const day = isoDay(now);
  const year = now.getFullYear();
  const window = [year - 1, year, year + 1]
    .flatMap(seasonWindows)
    .filter((w) => w.season === season && day <= w.to)
    .sort((a, b) => a.to.localeCompare(b.to))[0];
  return { season, year: window ? Number(window.to.slice(0, 4)) : year };
}

const sameRun = (a: EventRun, b: EventRun) => a.season === b.season && a.year === b.year;

function stores(): Storage[] {
  const found: Storage[] = [];
  try {
    found.push(window.sessionStorage);
  } catch {
    // Storage off: the win lasts as long as the page.
  }
  try {
    if (consentGranted("functional")) found.push(window.localStorage);
    else window.localStorage.removeItem(EVENT_KEY);
  } catch {
    // No local storage, or no consent record yet.
  }
  return found;
}

function parse(raw: string | null): EventRun | null {
  try {
    const value = JSON.parse(raw ?? "null") as Partial<EventRun> | null;
    if (value && isSeason(value.season) && Number.isInteger(value.year)) return { season: value.season, year: value.year! };
  } catch {
    // A stale or foreign value counts as none.
  }
  return null;
}

/** The stored win, if it belongs to `run`. */
export function storedWin(run: EventRun): EventRun | null {
  for (const store of stores()) {
    const won = parse(store.getItem(EVENT_KEY));
    if (won && sameRun(won, run)) return won;
  }
  return null;
}

/** The stored win for whatever season is on now, for the contact form. */
export function currentWin(now: Date = new Date()): EventRun | null {
  const season = document.documentElement.dataset.season;
  return isSeason(season) ? storedWin(eventRun(season, now)) : null;
}

export function storeWin(run: EventRun): void {
  for (const store of stores()) {
    try {
      store.setItem(EVENT_KEY, JSON.stringify(run));
    } catch {
      // Full or blocked: the win still shows on this page.
    }
  }
  window.dispatchEvent(new CustomEvent(WIN_EVENT, { detail: run }));
}

/** Fired on `window` when a game is won, so an open contact form can show it. */
export const WIN_EVENT = "tds:season-event-won";
