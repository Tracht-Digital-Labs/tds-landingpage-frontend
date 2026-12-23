/** The seasonal games' shared motion: a flight on an arc and a mark where it lands. */
import { lessMotion } from "~/lib/a11yPrefs";

/** Reduced motion or the site's motion switch: nothing flies, a hit just counts. */
export const calm = lessMotion;

export interface Point {
  x: number;
  y: number;
}

/** The centre of an element's first line box, so a sentence is hit on its own text. */
export function pointOf(el: Element): Point {
  const rect = el.getClientRects()[0] ?? el.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

export const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/** Flies `art` from `a` to `b` on an arc; resolves on arrival. */
export function fly(art: string, a: Point, b: Point, { duration = 520, spin = 440 } = {}): Promise<void> {
  const shot = document.createElement("span");
  shot.className = "season-shot";
  shot.setAttribute("aria-hidden", "true");
  shot.innerHTML = art;
  document.body.append(shot);
  if (typeof shot.animate !== "function") {
    shot.remove();
    return Promise.resolve();
  }
  const lift = Math.min(260, Math.abs(b.x - a.x) * 0.25 + 120);
  const peak = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - lift };
  const at = (p: Point, turn: number, scale: number) => ({
    transform: `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) rotate(${turn}deg) scale(${scale})`,
  });
  const flight = shot.animate([at(a, 0, 0.7), at(peak, spin / 2, 1.1), at(b, spin, 0.9)], {
    duration,
    easing: "cubic-bezier(0.3, 0.1, 0.6, 1)",
  });
  const done = () => shot.remove();
  return flight.finished.then(done, done);
}

/** A short mark at a point (`season-splat`, `season-burst`), gone after `ms`. */
export function markAt(className: string, p: Point, ms: number): void {
  const mark = document.createElement("span");
  mark.className = className;
  mark.setAttribute("aria-hidden", "true");
  mark.style.left = `${p.x}px`;
  mark.style.top = `${p.y}px`;
  document.body.append(mark);
  window.setTimeout(() => mark.remove(), ms);
}
