/**
 * New Year, a firework of timing instead of a hunt (2026-12-26, asked for):
 * one button launches a rocket and lights it. Lit inside its ring, it bursts
 * and its sparks write the next digit of the new year; four hits write the
 * year. A miss costs nothing: the next rocket has a larger ring.
 *
 * "Ohne Zeitdruck" (WCAG 2.2.1) swaps the flight for a slider that sets the
 * rocket's height; with less motion that is the only way it is played.
 */
import { GAME_SIZE } from "../../meta";
import { ROCKETS } from "../../art";
import { calm } from "../../fx";
import type { StageEnv, StageGame } from "../types";
import { flightMs, heightAt, judge, ringAt, ringReach, type Ring, type Verdict } from "./flight";
import { createSky } from "./sky";

const WORDS = {
  de: {
    title: (year: number) => `Schreiben Sie ${year} in den Himmel`,
    launch: "Rakete starten",
    ignite: "Zünden",
    untimed: "Ohne Zeitdruck",
    height: "Höhe der Rakete",
    ready: "Starten Sie die Rakete und zünden Sie sie im Ring.",
    readyUntimed: "Schieben Sie die Rakete in den Ring und zünden Sie sie.",
    centre: "Genau in der Mitte.",
    hit: "Getroffen.",
    low: "Zu tief. Der Ring ist jetzt größer.",
    high: "Zu hoch. Der Ring ist jetzt größer.",
    landed: "Nicht gezündet. Die Rakete steht wieder bereit.",
    where: { low: "unter dem Ring", high: "über dem Ring", hit: "im Ring", centre: "in der Mitte des Rings" },
    won: (year: number) => `${year} steht am Himmel. Ihr Rabatt ist gewonnen und geht mit Ihrer Anfrage mit.`,
    claim: "Zur Anfrage",
  },
  en: {
    title: (year: number) => `Write ${year} in the sky`,
    launch: "Launch the rocket",
    ignite: "Light it",
    untimed: "No time pressure",
    height: "Height of the rocket",
    ready: "Launch the rocket and light it inside the ring.",
    readyUntimed: "Move the rocket into the ring and light it.",
    centre: "Right in the middle.",
    hit: "Hit.",
    low: "Too low. The ring is larger now.",
    high: "Too high. The ring is larger now.",
    landed: "Not lit. The rocket is ready again.",
    where: { low: "below the ring", high: "above the ring", hit: "inside the ring", centre: "in the middle of the ring" },
    won: (year: number) => `${year} is up in the sky. Your discount is won and goes along with your request.`,
    claim: "To the request",
  },
} as const;

/** The flight area inside the sky: the ground and the top, as shares of its height. */
const GROUND = 0.9;
const CEILING = 0.4;
/** The finale's bursts are this far apart, well under three a second. */
const FINALE_STEP_MS = 450;
/** The link to the form waits this long after the last hit. */
const CLAIM_MS = 900;
const FINALE = [0.2, 0.75, 0.45, 0.85, 0.3, 0.6] as const;

const markup = (words: (typeof WORDS)["de" | "en"], year: number) => `
  <h2 class="season-game__title" id="season-stage-title">${words.title(year)}</h2>
  <div class="season-sky" data-sky>
    <canvas class="season-sky__canvas" aria-hidden="true"></canvas>
    <span class="season-sky__ring" aria-hidden="true"></span>
    <span class="season-sky__rocket" aria-hidden="true"></span>
  </div>
  <p class="season-stage__status" role="status"></p>
  <div class="season-stage__controls">
    <label class="season-stage__height" hidden>
      <span>${words.height}</span>
      <input type="range" min="0" max="100" step="2" value="0" />
    </label>
    <button type="button" class="btn btn-primary season-stage__fire"></button>
    <button type="button" class="season-stage__untimed" aria-pressed="false">${words.untimed}</button>
  </div>
  <a class="btn btn-primary season-stage__claim" href="#contact" data-game-close hidden>${words.claim}</a>`;

function mount(stage: HTMLElement, env: StageEnv): () => void {
  const words = WORDS[env.lang];
  const total = GAME_SIZE.newyear.targets;
  stage.innerHTML = markup(words, env.year);
  const find = <T extends HTMLElement>(selector: string) => stage.querySelector<T>(selector)!;
  const field = find("[data-sky]");
  const ringEl = find(".season-sky__ring");
  const rocketEl = find(".season-sky__rocket");
  const status = find(".season-stage__status");
  const controls = find(".season-stage__controls");
  const heightRow = find(".season-stage__height");
  const slider = find<HTMLInputElement>("input");
  const fire = find<HTMLButtonElement>(".season-stage__fire");
  const untimedSwitch = find<HTMLButtonElement>(".season-stage__untimed");
  const claim = find<HTMLAnchorElement>(".season-stage__claim");
  const sky = createSky(find<HTMLCanvasElement>("canvas"), env.year);
  const timers: number[] = [];

  let round = env.hits;
  let misses = 0;
  let ring: Ring;
  let height = 0;
  let untimed = calm();
  let flying = false;
  let frame = 0;

  const yOf = (h: number) => field.clientHeight * (GROUND - h * (GROUND - CEILING));
  const show = () => {
    const x = sky.columnOf(Math.min(round, total - 1));
    const size = yOf(ring.at - ring.reach) - yOf(ring.at + ring.reach);
    ringEl.style.width = ringEl.style.height = `${size}px`;
    ringEl.style.transform = `translate(${x}px, ${yOf(ring.at)}px) translate(-50%, -50%)`;
    rocketEl.style.transform = `translate(${x}px, ${yOf(height)}px) translate(-50%, -50%)`;
  };
  const describeHeight = () => slider.setAttribute("aria-valuetext", words.where[judge(height, ring)]);
  const setHeight = (next: number) => {
    height = next;
    show();
  };

  const land = () => {
    cancelAnimationFrame(frame);
    flying = false;
  };
  const ground = () => {
    land();
    rocketEl.toggleAttribute("data-lit", false);
    slider.value = "0";
    setHeight(0);
    describeHeight();
    fire.textContent = untimed ? words.ignite : words.launch;
  };
  /** The next rocket, its ring hanging at `at`. */
  const load = (at: number) => {
    ring = { at, reach: ringReach(round, misses) };
    rocketEl.innerHTML = ROCKETS[round % ROCKETS.length];
    ground();
  };

  const finish = () => {
    status.textContent = words.won(env.year);
    ringEl.hidden = rocketEl.hidden = true;
    controls.hidden = true;
    // Not at once: the finger that lit the last rocket is still where the link appears.
    timers.push(
      window.setTimeout(() => {
        claim.hidden = false;
        claim.focus({ preventScroll: true });
      }, CLAIM_MS),
    );
    if (calm()) return;
    FINALE.forEach((x, i) => {
      timers.push(
        window.setTimeout(() => {
          sky.burst(field.clientWidth * x, field.clientHeight * (0.5 + (i % 3) * 0.12), { size: 1.1 });
        }, 900 + i * FINALE_STEP_MS),
      );
    });
  };

  const hit = (verdict: Verdict) => {
    land();
    const digit = round;
    const x = sky.columnOf(digit);
    if (calm()) sky.light(digit);
    else sky.burst(x, yOf(height), { digit, size: verdict === "centre" ? 1.35 : 1 });
    round += 1;
    misses = 0;
    env.onHit();
    if (round >= total) return finish();
    status.textContent = `${words[verdict]} ${round}/${total}`;
    load(ringAt(Math.random()));
  };
  const miss = (text: string) => {
    misses += 1;
    status.textContent = text;
    // The same place, so a visitor can learn from the miss.
    load(ring.at);
  };

  const ignite = () => {
    const verdict = judge(height, ring);
    if (verdict === "centre" || verdict === "hit") return hit(verdict);
    if (!calm()) sky.burst(sky.columnOf(round), yOf(height), { size: 0.35 });
    miss(words[verdict]);
  };
  const launch = () => {
    flying = true;
    fire.textContent = words.ignite;
    rocketEl.toggleAttribute("data-lit", true);
    let flown = 0;
    let last = performance.now();
    const climb = (now: number) => {
      // A tab that slept goes on where it was.
      flown += Math.min(now - last, 50);
      last = now;
      if (flown >= flightMs(round)) return miss(words.landed);
      setHeight(heightAt(flown, round));
      frame = requestAnimationFrame(climb);
    };
    frame = requestAnimationFrame(climb);
  };
  const press = () => {
    if (round >= total) return;
    if (untimed || flying) ignite();
    else launch();
  };

  const setUntimed = (on: boolean) => {
    untimed = on;
    untimedSwitch.setAttribute("aria-pressed", String(on));
    heightRow.hidden = !on;
    status.textContent = on ? words.readyUntimed : words.ready;
    ground();
  };

  // A finger or the mouse counts when it goes down, not when it lifts: the
  // game is about the moment. The click that follows is dropped; a click
  // without one comes from a keyboard or a screen reader.
  let pressedAt = -Infinity;
  fire.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    pressedAt = event.timeStamp;
    press();
  });
  fire.addEventListener("click", (event) => {
    if (event.detail > 0 && event.timeStamp - pressedAt < 1500) return;
    press();
  });
  // A held Enter key must not launch and light in one go.
  fire.addEventListener("keydown", (event) => {
    if (event.repeat) event.preventDefault();
  });
  field.addEventListener("pointerdown", (event) => {
    if (!untimed && event.button === 0) press();
  });
  slider.addEventListener("input", () => {
    setHeight(Number(slider.value) / 100);
    describeHeight();
  });
  untimedSwitch.addEventListener("click", () => setUntimed(!untimed));

  for (let digit = 0; digit < round; digit += 1) sky.light(digit);
  untimedSwitch.hidden = calm();
  load(ringAt(Math.random()));
  setUntimed(untimed);
  const watcher = typeof ResizeObserver === "function" ? new ResizeObserver(show) : null;
  watcher?.observe(field);
  fire.focus({ preventScroll: true });

  return () => {
    land();
    for (const timer of timers) window.clearTimeout(timer);
    watcher?.disconnect();
    sky.destroy();
    stage.replaceChildren();
  };
}

export const game: StageGame = { kind: "stage", mount };
