// @vitest-environment jsdom
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { withEventMark } from "~/lib/contactSteps";
import { gameCopy } from "./copy";
import { INTRO_KEY, PLAY_KEY, mountSeasonGame, type GameLabels } from "./game";
import { DROPPED_BLOCKS } from "../../../scripts/postcss-drop-unused-shared.mjs";
import { GAME_PLACES } from "./places";
import { EVENT_KEY, currentWin, eventRun, storeWin } from "./state";

const toastSpy = vi.hoisted(() => vi.fn());
vi.mock("@tracht-digital-labs/tds-shared/toast", () => ({ toast: { success: toastSpy } }));
vi.mock("~/lib/motion/dialog", () => ({
  animatedDialog: (dialog: HTMLDialogElement) => ({
    open: () => dialog.setAttribute("open", ""),
    close: () => dialog.removeAttribute("open"),
  }),
}));

const css = readFileSync("src/styles/season-game.css", "utf8");
const astroFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? astroFiles(path) : path.endsWith(".astro") ? [path] : [];
  });

const labels: GameLabels = {
  myths: GAME_PLACES.map((place) => `Mythos ${place}`),
  hits: GAME_PLACES.map((place) => `Abwerfen: ${place}`),
  mythTag: "Falsch",
  progress: "{found} von {total}",
  won: "Rabatt gewonnen",
};

/** The home page as far as the game needs it. */
function page(): HTMLElement {
  document.body.innerHTML = `
    ${GAME_PLACES.map((place) => `<div data-season-game="${place}"><h2>Überschrift</h2></div>`).join("")}
    <div data-season-game-root hidden data-labels='${JSON.stringify(labels)}'>
      <dialog data-game-dialog><button data-game-start>Mitspielen</button><button data-game-close>Nicht jetzt</button></dialog>
      <div data-game-chip><button data-game-open></button><span data-game-count hidden></span><a data-game-claim hidden></a></div>
    </div>`;
  return document.querySelector<HTMLElement>("[data-season-game-root]")!;
}

describe("seasonal game", () => {
  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
    toastSpy.mockClear();
    document.documentElement.dataset.season = "christmas";
    // Calm: nothing flies, so a hit counts at once.
    document.documentElement.setAttribute("data-a11y-motion", "");
    window.matchMedia ??= (() => ({ matches: false })) as never;
  });
  afterEach(() => {
    delete document.documentElement.dataset.season;
    document.documentElement.removeAttribute("data-a11y-motion");
    document.body.innerHTML = "";
  });

  it("names the run by the year its season window ends in", () => {
    expect(eventRun("newyear", new Date(2026, 11, 29))).toEqual({ season: "newyear", year: 2027 });
    expect(eventRun("christmas", new Date(2026, 11, 22))).toEqual({ season: "christmas", year: 2026 });
  });

  it("keeps a win for the tab session only, without Komfort consent", () => {
    storeWin({ season: "halloween", year: 2026 });
    expect(sessionStorage.getItem(EVENT_KEY)).toContain("halloween");
    expect(localStorage.getItem(EVENT_KEY)).toBeNull();
  });

  it("puts the win behind the subject, never a new field, within the subject's 200 characters", () => {
    expect(withEventMark("Neue Website", "Oster-Spiel 2027 gewonnen")).toBe("Neue Website · Oster-Spiel 2027 gewonnen");
    expect(withEventMark(undefined, "Oster-Spiel 2027 gewonnen")).toBe("Oster-Spiel 2027 gewonnen");
    expect(withEventMark("Neue Website", null)).toBe("Neue Website");
    expect(withEventMark("x".repeat(220), "m")!.length).toBe(200);
  });

  it("promises no amount, speaks Sie, and has a wrong statement for every place", () => {
    for (const lang of ["de", "en"] as const) {
      const copy = gameCopy(lang);
      expect(copy.myths.length).toBeGreaterThanOrEqual(GAME_PLACES.length);
      const words = [
        ...Object.values(copy.name),
        copy.rules("christmas", GAME_PLACES.length),
        ...copy.steps,
        copy.fine,
        copy.won,
        copy.wonChip,
        ...copy.myths,
      ].join(" ");
      expect(words).not.toMatch(/€|%|\bEUR\b|\bdu\b|\bdir\b|\bdein|\becht|wirklich|kostenlos|gratis/i);
      for (const sentence of words.split(/(?<=[.:])\s+/)) expect(sentence).not.toMatch(/^Ich\b/);
    }
  });

  it("marks every place on exactly one section masthead", () => {
    const marks = astroFiles("src").flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(/gamePlace="([^"]+)"/g)].map(([, id]) => id),
    );
    expect(marks.sort()).toEqual([...GAME_PLACES].sort());
  });

  it("puts no wrong statement into the page before the visitor plays", () => {
    const root = page();
    mountSeasonGame(root);
    expect(root.hidden).toBe(false);
    expect(document.querySelectorAll(".season-myth")).toHaveLength(0);
  });

  it("does nothing outside a season", () => {
    delete document.documentElement.dataset.season;
    const root = page();
    mountSeasonGame(root);
    expect(root.hidden).toBe(true);
  });

  it("opens the rules once per tab, past the hero, and never over the cookie notice", () => {
    const root = page();
    document.body.insertAdjacentHTML("afterbegin", '<section id="hero"></section><aside class="cookie-notice"></aside>');
    const hero = document.getElementById("hero")!;
    let bottom = 600;
    hero.getBoundingClientRect = () => ({ bottom }) as DOMRect;
    mountSeasonGame(root);
    const dialog = root.querySelector("dialog")!;
    window.dispatchEvent(new Event("scroll"));
    expect(dialog.open).toBe(false);
    bottom = -10;
    window.dispatchEvent(new Event("scroll"));
    expect(dialog.open).toBe(false);
    document.querySelector(".cookie-notice")!.remove();
    window.dispatchEvent(new Event("scroll"));
    expect(dialog.open).toBe(true);
    expect(sessionStorage.getItem(INTRO_KEY)).toBe("1");
  });

  it("never pops the rules up again once the visitor opened or started the game", () => {
    const root = page();
    document.body.insertAdjacentHTML("afterbegin", '<section id="hero"></section>');
    document.getElementById("hero")!.getBoundingClientRect = () => ({ bottom: -10 }) as DOMRect;
    mountSeasonGame(root);
    const dialog = root.querySelector("dialog")!;
    root.querySelector<HTMLButtonElement>("[data-game-open]")!.click();
    root.querySelector<HTMLButtonElement>("[data-game-start]")!.click();
    expect(dialog.open).toBe(false);
    window.dispatchEvent(new Event("scroll"));
    expect(dialog.open).toBe(false);
  });

  it("knocks off every wrong statement, then stores the win and says so", () => {
    const root = page();
    mountSeasonGame(root);
    root.querySelector<HTMLButtonElement>("[data-game-start]")!.click();
    const myths = [...document.querySelectorAll<HTMLButtonElement>(".season-myth")];
    expect(myths).toHaveLength(GAME_PLACES.length);
    expect(myths[0]!.getAttribute("aria-label")).toBe(labels.hits[0]);
    myths[0]!.click();
    expect(JSON.parse(sessionStorage.getItem(PLAY_KEY)!).hit).toEqual([GAME_PLACES[0]]);
    expect(root.querySelector("[data-game-count]")!.textContent).toBe(`1 von ${GAME_PLACES.length}`);
    for (const myth of myths.slice(1)) myth.click();
    expect(currentWin()).toMatchObject({ season: "christmas" });
    expect(root.querySelector<HTMLElement>("[data-game-claim]")!.hidden).toBe(false);
    expect(toastSpy).toHaveBeenCalledTimes(1);
    expect(toastSpy).toHaveBeenCalledWith(labels.won, expect.objectContaining({ href: expect.stringMatching(/#contact$/) }));
  });

  it("keeps the shared toast's styles, which the win notification needs", () => {
    expect(readFileSync("src/components/SeasonGame.astro", "utf8")).toContain("<ToastHost");
    expect(DROPPED_BLOCKS).not.toContain("tds-toast-host");
    expect(DROPPED_BLOCKS).not.toContain("tds-toast-region");
  });

  it("never ships anything invisible and moves only with motion allowed", () => {
    expect(css).not.toMatch(/opacity:\s*0[;\s]/);
    expect(css).not.toMatch(/gradient/);
    const motion = css.slice(css.indexOf("@media (prefers-reduced-motion: no-preference)"));
    expect(css.slice(0, css.indexOf("@media (prefers-reduced-motion: no-preference)"))).not.toMatch(/animation:/);
    expect(motion).toMatch(/html:not\(\[data-a11y-motion\]\)/);
  });
});
