/**
 * Help for the hunts (2026-12-26, asked for: better mechanics), so nobody
 * combs the page for a few pixels. The chip reacts while something hidden is
 * on screen, and a hint comes in two steps: the first names the section, the
 * next leads there and marks the spot.
 */
import { calm } from "./fx";
import { sectionName, visiblePart } from "./spots";

/** How long the marked spot stays marked. */
const MARK_MS = 2600;

export interface HintLabels {
  /** "{place}" is the section's heading. */
  section: string;
  spot: string;
}

/** Sets `data-near` on the chip while something still hidden is on screen. */
export function watchNearby(chip: HTMLElement, targets: () => HTMLElement[]): () => void {
  let frame = 0;
  const check = () => {
    frame = 0;
    const near = targets().some((target) => {
      const { top, bottom } = visiblePart(target).getBoundingClientRect();
      return bottom > 0 && top < window.innerHeight;
    });
    chip.toggleAttribute("data-near", near);
  };
  const queue = () => {
    frame ||= requestAnimationFrame(check);
  };
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  queue();
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
    chip.removeAttribute("data-near");
  };
}

/** Returns "give the next hint"; a hint stays with its target until that is found. */
export function hinter(labels: HintLabels, targets: () => HTMLElement[], say: (text: string) => void): () => void {
  let current: HTMLElement | null = null;
  return () => {
    const open = targets();
    const known = current !== null && open.includes(current);
    current = known ? current : (open[0] ?? null);
    if (!current) return;
    const place = sectionName(current);
    if (!known && place) return say(labels.section.replace("{place}", place));
    const part = visiblePart(current);
    part.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
    part.setAttribute("data-season-hint", "");
    window.setTimeout(() => part.removeAttribute("data-season-hint"), MARK_MS);
    say(labels.spot);
  };
}
