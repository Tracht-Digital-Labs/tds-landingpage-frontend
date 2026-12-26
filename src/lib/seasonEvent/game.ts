/**
 * The seasonal games on the home page (2026-12-23, asked for: a game of its
 * own per season, the rules in a modal, a notification on a win). Only in a
 * season, only in the browser. This is the part every season shares; the
 * season's game (`games/*`) is loaded only once a visitor plays.
 *
 * - The modal opens only from the chip (2026-12-26, asked for), never by itself.
 * - A hunt draws its hiding places at random from the game's pool
 *   (`spots.ts`), keeps them for the tab session and puts the targets in.
 *   Nothing is in the page before: a crawler or a visitor who does not play
 *   never sees a target, nor the game's words. The chip helps (`hints.ts`).
 * - A stage (New Year) is played in the modal, in place of the rules.
 * - A hit counts once its motion is over; at the last one the win is stored
 *   (`state.ts`) and the chip links to the contact form, which sends the win
 *   along. After a hunt the shared toast says so; a stage says it itself.
 */
import { isSeason, type Season } from "@tracht-digital-labs/tds-shared/seasons";
import { toast } from "@tracht-digital-labs/tds-shared/toast";
import type { Lang } from "~/lib/i18n";
import { animatedDialog } from "~/lib/motion/dialog";
import { GAMES } from "./games";
import type { GameEnv, HuntGame, Pick, StageGame } from "./games/types";
import { hinter, watchNearby, type HintLabels } from "./hints";
import { settle } from "./fx";
import { GAME_SIZE } from "./meta";
import { releaseSpots, spotHost, spotOpen } from "./spots";
import { eventRun, storeWin, storedWin, type EventRun } from "./state";

/** The play in progress: a hunt's hiding places and what was found or hit, for the tab session. */
export const PLAY_KEY = "tds-season-game";

export interface GameLabels {
  /** "{found} von {total}" */
  progress: string;
  won: string;
  hint: HintLabels;
}

interface Play {
  season: Season;
  year: number;
  /** A hunt's hiding places; a stage has none. */
  picks: Pick[];
  /** Spots already opened, decoys included; for a stage one entry per hit. */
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
    if (!fits) return null;
    const hunted = play.picks.length > 0;
    return hunted === (GAME_SIZE[run.season].kind === "hunt") ? play : null;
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
export function drawPlay(run: EventRun, game: HuntGame): Play {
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
  const rules = dialog.querySelector<HTMLElement>("[data-game-rules]")!;
  const stage = dialog.querySelector<HTMLElement>("[data-game-stage]")!;
  const chip = root.querySelector<HTMLElement>("[data-game-chip]")!;
  const opener = chip.querySelector<HTMLButtonElement>("[data-game-open]")!;
  const count = chip.querySelector<HTMLElement>("[data-game-count]")!;
  const hintButton = chip.querySelector<HTMLButtonElement>("[data-game-hint]")!;
  const hintText = chip.querySelector<HTMLElement>("[data-game-hint-text]")!;
  const claim = chip.querySelector<HTMLAnchorElement>("[data-game-claim]")!;
  const run = eventRun(season, new Date());
  const { kind } = GAME_SIZE[season];
  const lang: Lang = html.lang.startsWith("en") ? "en" : "de";
  const env: GameEnv = { lang, chip: opener };
  const placed: HTMLElement[] = [];
  let play = readPlay(run);
  let total: number = GAME_SIZE[season].targets;
  /** Finds whose motion is over, counting the ones from before a reload. */
  let found = 0;
  let started: Promise<void> | null = null;
  let won = false;
  let stopWatching = () => {};
  let leaveStage = () => {};

  root.hidden = false;
  const show = (state: "idle" | "playing" | "won") => {
    chip.dataset.state = state;
    opener.hidden = state === "won";
    claim.hidden = state !== "won";
    count.hidden = state !== "playing";
    hintButton.hidden = state !== "playing" || kind !== "hunt";
  };
  const showCount = () => {
    count.textContent = labels.progress.replace("{found}", String(found)).replace("{total}", String(total));
  };
  const save = () => {
    if (play) session.set(PLAY_KEY, JSON.stringify(play));
  };
  const sayHint = (text: string) => {
    hintText.textContent = text;
  };

  const win = () => {
    if (won) return;
    won = true;
    storeWin(run);
    session.remove(PLAY_KEY);
    stopWatching();
    sayHint("");
    show("won");
    // Won: what is still hidden (a sour pumpkin) has nothing more to give.
    for (const target of placed) if (!target.hasAttribute("aria-disabled")) target.remove();
  };

  /** What still counts and has not been touched. */
  const hidden = () => {
    const sweet = new Set(play?.picks.filter(counts).map((pick) => pick.spot));
    return placed.filter(
      (target) => target.isConnected && !target.hasAttribute("aria-disabled") && sweet.has(target.dataset.seasonTarget!),
    );
  };
  const giveHint = hinter(labels.hint, hidden, sayHint);
  hintButton.addEventListener("click", giveHint);

  const activate = (game: HuntGame, target: HTMLElement, pick: Pick) => {
    if (!play || play.done.includes(pick.spot)) return;
    play.done.push(pick.spot);
    save();
    target.setAttribute("aria-disabled", "true");
    sayHint("");
    void game.hit(target, pick, env).then(() => {
      if (target.dataset.edge === "end") settle(target);
      else target.remove();
      // Something sour gives a hint in return.
      if (!counts(pick)) return won ? undefined : giveHint();
      found += 1;
      showCount();
      if (found < total) return;
      win();
      toast.success(labels.won, { href: `${location.pathname}#contact`, duration: 0, key: "season-game-won" });
    });
  };

  const place = (game: HuntGame) => {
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
    // Hints go down the page, whatever order the spots were drawn in.
    placed.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  };

  const startHunt = (game: HuntGame) => {
    play ??= drawPlay(run, game);
    save();
    const live = play.picks.filter(counts);
    total = live.length;
    found = live.filter((pick) => play!.done.includes(pick.spot)).length;
    show("playing");
    showCount();
    place(game);
    stopWatching = watchNearby(chip, hidden);
  };

  const showStageProgress = () => {
    found = play?.done.length ?? 0;
    show("playing");
    showCount();
  };
  const enterStage = (game: StageGame) => {
    // Escape while the game was loading: it waits for the next click.
    if (!dialog.open || rules.hidden) return;
    play ??= { ...run, picks: [], done: [] };
    save();
    showStageProgress();
    rules.hidden = true;
    stage.hidden = false;
    dialog.setAttribute("aria-labelledby", "season-stage-title");
    const unmount = game.mount(stage, {
      lang,
      year: run.year,
      hits: found,
      onHit() {
        play!.done.push(String(play!.done.length));
        save();
        showStageProgress();
        if (found >= total) win();
      },
    });
    leaveStage = () => {
      leaveStage = () => {};
      unmount();
      stage.hidden = true;
      rules.hidden = false;
      dialog.setAttribute("aria-labelledby", "season-game-title");
    };
  };

  const start = () => {
    if (kind === "stage") return void GAMES[season]().then(({ game }) => game.kind === "stage" && enterStage(game));
    started ??= GAMES[season]().then(({ game }) => {
      if (game.kind === "hunt") startHunt(game);
    });
  };

  // The site's modal motion (bounce, Escape, scroll lock) comes with `animatedDialog`.
  const modal = animatedDialog(dialog);
  opener.addEventListener("click", () => {
    modal.open();
    // A firework in progress goes on where it was; its rules are known.
    if (kind === "stage" && play) start();
  });
  dialog.addEventListener("close", () => leaveStage());
  dialog.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    if (target === dialog || target.closest("[data-game-close]")) modal.close();
    if (target.closest("[data-game-start]")) {
      if (kind === "hunt") modal.close();
      start();
    }
  });

  if (storedWin(run)) show("won");
  else if (!play) show("idle");
  else if (kind === "stage") showStageProgress();
  else start();

  return () => {
    stopWatching();
    leaveStage();
    for (const target of placed) target.remove();
    releaseSpots();
    root.hidden = true;
  };
}
