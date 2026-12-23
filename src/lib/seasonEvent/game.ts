/**
 * The seasonal game on the home page (2026-12-23, asked for: in the page
 * itself, wrong text knocked off with snowballs, the rules in a modal, a
 * notification on a win). Only in a season, only in the browser:
 *
 * - The rules open once per tab session, when the visitor has scrolled past
 *   the hero and no cookie notice is open; the game chip opens them again.
 * - Nothing is put into the page before "Mitspielen": then a wrong statement
 *   sticks beside each section heading (`GAME_PLACES`). A crawler or a
 *   visitor who does not play never sees one.
 * - A click (or Enter) throws the season's projectile from the chip; the
 *   statement is knocked off. Only these buttons count: no other click is
 *   touched.
 * - All hit: the win is stored (`state.ts`), the chip links to the contact
 *   form, and the shared toast says so. The contact form sends the win along.
 * - Calm (reduced motion or the motion switch): nothing flies, a hit just
 *   counts.
 */
import { isSeason, type Season } from "@tracht-digital-labs/tds-shared/seasons";
import { toast } from "@tracht-digital-labs/tds-shared/toast";
import { lessMotion } from "~/lib/a11yPrefs";
import { animatedDialog } from "~/lib/motion/dialog";
import { GAME_PLACES } from "./places";
import { PROJECTILES } from "./projectiles";
import { eventRun, storeWin, storedWin, type EventRun } from "./state";

/** The run in play and the places already hit, for the tab session. */
export const PLAY_KEY = "tds-season-game";
/** Set once the rules have opened on their own in this tab. */
export const INTRO_KEY = "tds-season-game-intro";
/** How long a throw flies. */
export const FLIGHT_MS = 520;
/** How long the impact ring shows. */
export const SPLAT_MS = 420;
/** How long a hit statement takes to fall off. */
export const FALL_MS = 650;

export interface GameLabels {
  myths: string[];
  hits: string[];
  mythTag: string;
  /** "{found} von {total}" */
  progress: string;
  won: string;
}

interface Play {
  season: Season;
  year: number;
  hit: string[];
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

function readPlay(run: EventRun): Play | null {
  try {
    const play = JSON.parse(session.get(PLAY_KEY) ?? "null") as Play | null;
    return play && play.season === run.season && play.year === run.year && Array.isArray(play.hit) ? play : null;
  } catch {
    return null;
  }
}

/** Reduced motion or the site's motion switch: nothing flies. */
const calm = lessMotion;

const centre = (el: Element) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

/** The room a statement needs beside a heading: its width and a gap. */
const BESIDE_PX = 17 * 16 + 48;

/** Whether the host has room right of its heading's text for a statement. */
function roomBeside(host: HTMLElement): boolean {
  const heading = host.querySelector("h2") ?? host;
  const range = document.createRange();
  range.selectNodeContents(heading);
  // No layout to measure (a test DOM): under the heading.
  if (typeof range.getClientRects !== "function") return false;
  const textRight = Math.max(...[...range.getClientRects()].map((rect) => rect.right), 0);
  return host.getBoundingClientRect().right - textRight >= BESIDE_PX;
}

/** Flies the projectile from `from` to `to` on an arc; resolves on impact. */
function fly(season: Season, from: Element, to: Element): Promise<void> {
  const shot = document.createElement("span");
  shot.className = "season-shot";
  shot.setAttribute("aria-hidden", "true");
  shot.innerHTML = PROJECTILES[season];
  document.body.append(shot);
  const a = centre(from);
  const b = centre(to);
  const lift = Math.min(260, Math.abs(b.x - a.x) * 0.25 + 120);
  const peak = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - lift };
  const at = (p: { x: number; y: number }, turn: number, scale: number) => ({
    transform: `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) rotate(${turn}deg) scale(${scale})`,
  });
  const flight = shot.animate([at(a, 0, 0.6), at(peak, 220, 1.1), at(b, 440, 1)], {
    duration: FLIGHT_MS,
    easing: "cubic-bezier(0.3, 0.1, 0.6, 1)",
  });
  const land = () => {
    shot.remove();
    const splat = document.createElement("span");
    splat.className = "season-splat";
    splat.setAttribute("aria-hidden", "true");
    splat.style.left = `${b.x}px`;
    splat.style.top = `${b.y}px`;
    document.body.append(splat);
    window.setTimeout(() => splat.remove(), SPLAT_MS);
  };
  return flight.finished.then(land, land);
}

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
  const total = GAME_PLACES.length;
  const placed: HTMLButtonElement[] = [];
  const cleanups: Array<() => void> = [];
  let play = readPlay(run);
  /** Throws that have landed, counting the ones from before a reload. */
  let landed = play?.hit.length ?? 0;

  root.hidden = false;
  const show = (state: "idle" | "playing" | "won") => {
    chip.dataset.state = state;
    opener.hidden = state === "won";
    claim.hidden = state !== "won";
    count.hidden = state !== "playing";
  };
  const showCount = (found: number) => {
    count.textContent = labels.progress.replace("{found}", String(found)).replace("{total}", String(total));
  };

  let won = false;
  const win = () => {
    // Every throw lands on its own: only the last one to land wins.
    if (won) return;
    won = true;
    storeWin(run);
    session.remove(PLAY_KEY);
    show("won");
    toast.success(labels.won, { href: `${location.pathname}#contact`, duration: 0, key: "season-game-won" });
  };

  const hit = (button: HTMLButtonElement, place: string) => {
    if (!play || play.hit.includes(place)) return;
    play.hit.push(place);
    session.set(PLAY_KEY, JSON.stringify(play));
    button.disabled = true;
    const knock = () => {
      button.setAttribute("data-hit", "");
      landed += 1;
      showCount(Math.min(landed, total));
      window.setTimeout(() => button.remove(), calm() ? 0 : FALL_MS);
      if (landed >= total) win();
    };
    if (calm()) knock();
    else void fly(season, opener, button).then(knock);
  };

  const place = () => {
    GAME_PLACES.forEach((id, index) => {
      if (!play || play.hit.includes(id)) return;
      const host = document.querySelector<HTMLElement>(`[data-season-game="${id}"]`);
      if (!host) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "season-myth";
      button.style.setProperty("--tilt", `${index % 2 ? 3 : -3}deg`);
      button.setAttribute("aria-label", labels.hits[index] ?? "");
      const tag = document.createElement("span");
      tag.className = "season-myth__tag";
      tag.textContent = labels.mythTag;
      const text = document.createElement("span");
      text.className = "season-myth__text";
      text.textContent = labels.myths[index] ?? "";
      button.append(tag, text);
      if (roomBeside(host)) button.setAttribute("data-beside", "");
      button.addEventListener("click", () => hit(button, id));
      host.append(button);
      placed.push(button);
    });
  };

  const start = () => {
    session.set(INTRO_KEY, "1");
    stopIntro();
    play = play ?? { season, year: run.year, hit: [] };
    session.set(PLAY_KEY, JSON.stringify(play));
    show("playing");
    showCount(play.hit.length);
    if (!placed.length) place();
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
      start();
    }
  });

  if (storedWin(run)) {
    show("won");
  } else if (play) {
    start();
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
    for (const button of placed) button.remove();
    root.hidden = true;
  };
}
