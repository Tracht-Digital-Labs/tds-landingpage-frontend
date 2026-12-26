/**
 * The seasonal games' shared motion: a flight on an arc, particles where
 * something lands or vanishes, text that falls apart. Every effect asks
 * `calm()` itself and then does nothing, so a game only says what happens.
 */
import { lessMotion } from "~/lib/a11yPrefs";

/** Reduced motion or the site's motion switch: nothing flies, a hit just counts. */
export const calm = lessMotion;

export interface Point {
  x: number;
  y: number;
}

const still = () => calm() || typeof Element.prototype.animate !== "function";
const between = (min: number, max: number) => min + Math.random() * (max - min);
const over = (motion: Animation) => motion.finished.then(() => undefined, () => undefined);

/** The centre of an element's first line box, so a sentence is hit on its own text. */
export function pointOf(el: Element): Point {
  const rect = el.getClientRects()[0] ?? el.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

export const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/** A decorative element over the page, placed by its own transform. */
function overlay(className: string, html = ""): HTMLElement {
  const el = document.createElement("span");
  el.className = className;
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = html;
  document.body.append(el);
  return el;
}

const FLIGHT_STEPS = 14;

/** Flies `art` from `a` to `b` on an arc; resolves on arrival. */
export async function fly(art: string, a: Point, b: Point, { duration = 520, spin = 440 } = {}): Promise<void> {
  if (still()) return;
  const lift = Math.min(260, Math.abs(b.x - a.x) * 0.25 + 120);
  const bend = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - lift };
  const frames = Array.from({ length: FLIGHT_STEPS + 1 }, (_, i) => {
    const t = i / FLIGHT_STEPS;
    const on = (from: number, mid: number, to: number) => (1 - t) ** 2 * from + 2 * (1 - t) * t * mid + t ** 2 * to;
    const scale = 0.75 + Math.sin(t * Math.PI) * 0.4;
    return {
      transform: `translate(${on(a.x, bend.x, b.x)}px, ${on(a.y, bend.y, b.y)}px) translate(-50%, -50%) rotate(${spin * t}deg) scale(${scale})`,
    };
  });
  const shot = overlay("season-shot", art);
  await over(shot.animate(frames, { duration, easing: "cubic-bezier(0.35, 0.1, 0.65, 1)" }));
  shot.remove();
}

export interface Scatter {
  count: number;
  colours: readonly string[];
  /** How far the particles spread, in px. */
  spread: number;
  /** How far they fall on top, in px. */
  fall: number;
  /** `bit` is a square piece, `dot` is round, `petal` is a leaf shape. */
  shape: "bit" | "dot" | "petal";
  ms?: number;
}

/** Particles that burst from a point, sink and fade. */
export function scatter(p: Point, { count, colours, spread, fall, shape, ms = 900 }: Scatter): void {
  if (still()) return;
  for (let i = 0; i < count; i += 1) {
    const bit = overlay(`season-bit season-bit--${shape}`);
    bit.style.background = colours[i % colours.length];
    const turn = ((i + Math.random()) / count) * Math.PI * 2;
    const reach = between(0.45, 1) * spread;
    const x = p.x + Math.cos(turn) * reach;
    const y = p.y + Math.sin(turn) * reach;
    const spin = between(-300, 300);
    const at = (px: number, py: number, deg: number, scale: number) =>
      `translate(${px}px, ${py}px) translate(-50%, -50%) rotate(${deg}deg) scale(${scale})`;
    const motion = bit.animate(
      [
        { transform: at(p.x, p.y, 0, 0.4), opacity: 1, easing: "cubic-bezier(0.1, 0.8, 0.3, 1)" },
        { transform: at(x, y, spin * 0.5, 1), opacity: 1, offset: 0.4, easing: "cubic-bezier(0.5, 0, 0.9, 0.7)" },
        { transform: at(x + between(-14, 14), y + fall * between(0.6, 1.1), spin, 0.6), opacity: 0 },
      ],
      { duration: ms * between(0.75, 1.15) },
    );
    void over(motion).then(() => bit.remove());
  }
}

/** An element swells once and shrinks away. */
export async function shrinkAway(el: HTMLElement): Promise<void> {
  if (still()) return;
  await over(
    el.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(1.25, 1.1)", opacity: 1, offset: 0.35 },
        { transform: "scale(0.1)", opacity: 0 },
      ],
      { duration: 340, easing: "ease-in", fill: "forwards" },
    ),
  );
}

/** A find arrives: what catches it gives a little and springs back. */
export function bump(el: HTMLElement): void {
  if (still()) return;
  el.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.22, 0.82)", offset: 0.25 },
      { transform: "scale(0.92, 1.12)", offset: 0.55 },
      { transform: "scale(1)" },
    ],
    { duration: 420, easing: "ease-out" },
  );
}

/**
 * A sentence falls apart: letter by letter it tips, sinks and fades. Words
 * stay unbroken, so no line wraps anew, and a screen reader still reads the
 * sentence from its label.
 */
export async function crumble(el: HTMLElement): Promise<void> {
  if (still()) return;
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text);
  const letters: HTMLElement[] = [];
  const parts = text.split(/(\s+)/).map((part) => {
    if (!part.trim()) return document.createTextNode(part);
    const word = document.createElement("span");
    word.className = "season-word";
    word.setAttribute("aria-hidden", "true");
    for (const char of part) {
      const letter = document.createElement("span");
      letter.className = "season-letter";
      letter.textContent = char;
      letters.push(letter);
      word.append(letter);
    }
    return word;
  });
  el.replaceChildren(...parts);
  await Promise.all(
    letters.map((letter, i) =>
      over(
        letter.animate(
          [
            { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
            { transform: `translate(${between(-3, 3)}px, -5px) rotate(${between(-12, 12)}deg)`, opacity: 1, offset: 0.2 },
            { transform: `translate(${between(-22, 22)}px, ${between(38, 78)}px) rotate(${between(-140, 140)}deg)`, opacity: 0 },
          ],
          { duration: between(620, 900), delay: i * 11 + between(0, 90), easing: "cubic-bezier(0.4, 0, 0.8, 0.6)", fill: "both" },
        ),
      ),
    ),
  );
}

/** Takes `el` out of running text; the text below moves up instead of jumping. */
export function settle(el: HTMLElement): void {
  const host = el.parentElement;
  const before = host?.offsetHeight ?? 0;
  el.remove();
  if (!host || still()) return;
  const after = host.offsetHeight;
  if (before === after) return;
  host.animate(
    [
      { height: `${before}px`, overflow: "clip" },
      { height: `${after}px`, overflow: "clip" },
    ],
    { duration: 320, easing: "cubic-bezier(0.3, 0, 0.2, 1)" },
  );
}
