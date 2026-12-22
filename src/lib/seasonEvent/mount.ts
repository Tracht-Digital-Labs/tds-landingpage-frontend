/**
 * The seasonal event on the home page (2026-12-22, asked for): one mini-game
 * per season, no words on it. The section is in every page (the page cache
 * serves one copy to everyone) and shows only while `html[data-season]` is
 * set; the game loads once the section comes into view.
 */
import { isSeason, type Season } from "@tracht-digital-labs/tds-shared/seasons";
import type { Game } from "./games/types";
import { eventRun, storeWin, storedWin } from "./state";

/** Hits or finds that win, per season. */
export const EVENT_TOTAL: Readonly<Record<Season, number>> = { christmas: 6, newyear: 6, easter: 6, halloween: 3 };

const GAMES: Record<Season, () => Promise<Game>> = {
  christmas: () => import("./games/christmas").then((m) => m.christmas),
  newyear: () => import("./games/newyear").then((m) => m.newyear),
  easter: () => import("./games/easter").then((m) => m.easter),
  halloween: () => import("./games/halloween").then((m) => m.halloween),
};

interface EventLabels {
  target: Record<Season, string>;
  progress: string;
}

const calmMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.hasAttribute("data-a11y-motion");

export function mountSeasonEvent(section: HTMLElement | null = document.querySelector("[data-season-event]")): void {
  const season = document.documentElement.dataset.season;
  if (!section || !isSeason(season)) return;
  const labels = JSON.parse(section.dataset.labels ?? "{}") as EventLabels;
  const stage = section.querySelector<HTMLElement>("[data-event-stage]")!;
  const progress = section.querySelector<HTMLElement>("[data-event-progress]")!;
  const status = section.querySelector<HTMLElement>("[data-event-status]")!;
  const replay = section.querySelector<HTMLButtonElement>("[data-event-replay]")!;
  const run = eventRun(season, new Date());
  const total = EVENT_TOTAL[season];
  let cleanup: (() => void) | null = null;

  const slots = Array.from({ length: total }, () => document.createElement("li"));
  progress.replaceChildren(...slots);

  const start = async () => {
    cleanup?.();
    section.removeAttribute("data-won");
    let found = 0;
    slots.forEach((slot) => slot.removeAttribute("data-filled"));
    status.textContent = "";
    const game = await GAMES[season]();
    cleanup = game({
      stage,
      calm: calmMotion(),
      target: labels.target[season],
      total,
      random: Math.random,
      hit() {
        if (found >= total) return;
        slots[found]!.setAttribute("data-filled", "");
        found += 1;
        status.textContent = labels.progress.replace("{found}", String(found)).replace("{total}", String(total));
        if (found === total) {
          storeWin(run);
          section.setAttribute("data-won", "");
          section.querySelector<HTMLElement>("[data-event-claim]")?.focus({ preventScroll: true });
        }
      },
    });
  };

  replay.addEventListener("click", () => void start());

  if (storedWin(run)) {
    slots.forEach((slot) => slot.setAttribute("data-filled", ""));
    section.setAttribute("data-won", "");
  }
  const seen = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      seen.disconnect();
      if (!section.hasAttribute("data-won")) void start();
    },
    { rootMargin: "200px 0px" },
  );
  seen.observe(section);
}
