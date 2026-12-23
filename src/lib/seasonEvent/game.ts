/**
 * The seasonal games on the home page (2026-12-23, asked for: a game of its
 * own per season, hidden in the page itself, the rules in a modal, a
 * notification on a win). Only in a season, only in the browser. This is
 * the part every season shares; what is hidden and how a hit looks is the
 * season's game (`games/*`), loaded only once a visitor plays.
 *
 * - The rules open once per tab session, when the visitor has scrolled past
 *   the hero and no cookie notice is open; the chip opens them again.
 * - "Mitspielen" draws the hiding places at random from the game's pool
 *   (`spots.ts`), keeps them for the tab session and puts the targets in.
 *   Nothing is in the page before: a crawler or a visitor who does not play
 *   never sees a target, nor the game's words.
 * - A hit counts once its motion is over; all found: the win is stored
 *   (`state.ts`), the chip links to the contact form and the shared toast
 *   says so. The contact form sends the win along.
 */
import { isSeason, type Season } from "@tracht-digital-labs/tds-shared/seasons";
import { toast } from "@tracht-digital-labs/tds-shared/toast";
import type { Lang } from "~/lib/i18n";
import { animatedDialog } from "~/lib/motion/dialog";
import { GAMES } from "./games";
import type { GameEnv, Pick, SeasonGame } from "./games/types";
import { GAME_SIZE } from "./meta";
import { releaseSpots, spotHost, spotOpen } from "./spots";
import { eventRun, storeWin, storedWin, type EventRun } from "./state";

/** The play in progress: its hiding places and what was found, for the tab session. */
export const PLAY_KEY = "tds-season-game";
/** Set once the rules have been open in this tab. */
export const INTRO_KEY = "tds-season-game-intro";

export interface GameLabels {
  /** "{found} von {total}" */
  progress: string;
  won: string;
}

interface Play {
  season: Season;
  year: number;
  picks: Pick[];
  /** Spots already opened, decoys included. */
  done: string[];
}

const session = {
  get(key: string): string | null {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // Storage off: the game still runs on this page.
    }
  },
  remove(key: string): void {
    try {
      sessionStorage.removeItem(key);
    } catch {
      // Nothing stored.
    }
  },
};

/** The stored play of this run; anything else (an older shape too) is dropped. */
function readPlay(run: EventRun): Play | null {
  try {
    const play = JSON.parse(session.get(PLAY_KEY) ?? "null") as Play | null;
    const fits =
      play?.season === run.season && play.year === run.year && Array.isArray(play.picks) && Array.isArray(play.done);
    return fits ? play : null;
  } catch {
    return null;
  }
}

function shuffle<T>(list: readonly T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Draws a play: random open spots, the targets first, then the decoys. */
export function drawPlay(run: EventRun, game: SeasonGame): Play {
  const { targets, decoys } = GAME_SIZE[run.season];
  const spots = shuffle(game.pool.filter(spotOpen)).slice(0, targets + decoys);
  const variants = shuffle(Array.from({ length: game.variants }, (_, i) => i));
  const picks = spots.map((spot, i) => ({ spot: spot.id, item: i < targets ? variants[i % variants.length] : -1 }));
  return { season: run.season, year: run.year, picks, done: [] };
}

const counts = (pick: Pick) => pick.item >= 0;

/** Mounts the game on the home page. Returns the cleanup. */
export function mountSeasonGame(root: HTMLElement): () => void {
  const html = document.documentElement;
  const season = html.dataset.season;
  if (!isSeason(season)) return () => {};
  const labels = JSON.parse(root.dataset.labels ?? "{}") as GameLabels;
  const dialog = root.querySelector<HTMLDialogElement>("[data-game-dialog]")!;
  const chip = root.querySelector<HTMLElement>("[data-game-chip]")!;
  const opener = chip.querySelector<HTMLButtonElement>("[data-game-open]")!;
  const count = chip.querySelector<HTMLElement>("[data-game-count]")!;
  const claim = chip.querySelector<HTMLAnchorElement>("[data-game-claim]")!;
  const run = eventRun(season, new Date());
  const lang: Lang = html.lang.startsWith("en") ? "en" : "de";
  const env: GameEnv = { lang, chip: opener };
  const placed: HTMLElement[] = [];
  const cleanups: Array<() => void> = [];
  let play = readPlay(run);
  let total = 0;
  /** Finds whose motion is over, counting the ones from before a reload. */
  let found = 0;
  let started: Promise<void> | null = null;
  let won = false;

  root.hidden = false;
  const show = (state: "idle" | "playing" | "won") => {
    chip.dataset.state = state;
    opener.hidden = state === "won";
    claim.hidden = state !== "won";
    count.hidden = state !== "playing";
  };
  const showCount = () => {
    count.textContent = labels.progress.replace("{found}", String(found)).replace("{total}", String(total));
  };
  const save = () => {
    if (play) session.set(PLAY_KEY, JSON.stringify(play));
  };

  const win = () => {
    if (won) return;
    won = true;
    storeWin(run);
    session.remove(PLAY_KEY);
    show("won");
    // Won: what is still hidden (a sour pumpkin) has nothing more to give.
    for (const target of placed) if (!target.hasAttribute("aria-disabled")) target.remove();
    toast.success(labels.won, { href: `${location.pathname}#contact`, duration: 0, key: "season-game-won" });
  };

  const activate = (game: SeasonGame, target: HTMLElement, pick: Pick) => {
    if (!play || play.done.includes(pick.spot)) return;
    play.done.push(pick.spot);
    save();
    target.setAttribute("aria-disabled", "true");
    void game.hit(target, pick, env).then(() => {
      target.remove();
      if (!counts(pick)) return;
      found += 1;
      showCount();
      if (found >= total) win();
    });
  };

  const place = (game: SeasonGame) => {
    for (const pick of play?.picks ?? []) {
      if (play?.done.includes(pick.spot)) continue;
      const spot = game.pool.find((candidate) => candidate.id === pick.spot);
      const host = spot && spotHost(spot);
      if (!spot || !host) continue;
      const target = game.build(host, spot, pick, env);
      target.dataset.seasonTarget = pick.spot;
      target.addEventListener("click", () => activate(game, target, pick));
      if (target.tagName !== "BUTTON") {
        target.addEventListener("keydown", (event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          activate(game, target, pick);
        });
      }
      placed.push(target);
    }
  };

  const start = () => {
    session.set(INTRO_KEY, "1");
    stopIntro();
    started ??= GAMES[season]().then(({ game }) => {
      play ??= drawPlay(run, game);
      save();
      const live = play.picks.filter(counts);
      total = live.length;
      found = live.filter((pick) => play!.done.includes(pick.spot)).length;
      show("playing");
      showCount();
      place(game);
    });
    return started;
  };

  // The rules: opened by the chip, or once per tab past the hero. The site's
  // modal motion (bounce, Escape, scroll lock) comes with `animatedDialog`.
  const modal = animatedDialog(dialog);
  /** Ends the automatic opening: once the rules were open, they never pop up again. */
  let stopIntro = () => {};
  const open = () => {
    session.set(INTRO_KEY, "1");
    stopIntro();
    modal.open();
  };
  opener.addEventListener("click", open);
  dialog.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    if (target === dialog || target.closest("[data-game-close]")) modal.close();
    if (target.closest("[data-game-start]")) {
      modal.close();
      void start();
    }
  });

  if (storedWin(run)) {
    show("won");
  } else if (play) {
    void start();
  } else {
    show("idle");
    const hero = document.getElementById("hero");
    const onScroll = () => {
      if (session.get(INTRO_KEY)) return stopIntro();
      const past = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > window.innerHeight;
      const notice = document.querySelector(".cookie-notice");
      if (!past || notice || document.querySelector("dialog[open]")) return;
      open();
    };
    stopIntro = () => window.removeEventListener("scroll", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => stopIntro());
  }

  return () => {
    for (const cleanup of cleanups) cleanup();
    for (const target of placed) target.remove();
    releaseSpots();
    root.hidden = true;
  };
}
