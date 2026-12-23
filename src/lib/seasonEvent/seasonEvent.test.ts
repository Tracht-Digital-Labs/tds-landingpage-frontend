// @vitest-environment jsdom
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { SEASONS, type Season } from "@tracht-digital-labs/tds-shared/seasons";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { withEventMark } from "~/lib/contactSteps";
import { DROPPED_BLOCKS } from "../../../scripts/postcss-drop-unused-shared.mjs";
import { gameCopy } from "./copy";
import { INTRO_KEY, PLAY_KEY, mountSeasonGame, type GameLabels } from "./game";
import { WORDS } from "./games/christmas";
import { GAME_SIZE } from "./meta";
import { NOOK_SPOTS, TEXT_SPOTS, type Spot } from "./spots";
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
const files = (dir: string, ext: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path, ext) : path.endsWith(ext) ? [path] : [];
  });
const components = files("src/components", ".astro").map((file) => readFileSync(file, "utf8")).join("\n");

const labels: GameLabels = { progress: "{found} von {total}", won: "Rabatt gewonnen" };
const ALL_SPOTS = [...TEXT_SPOTS, ...NOOK_SPOTS];
const parse = (spot: Spot) => {
  const [, section, cls] = /^#([\w-]+) \.([\w-]+)$/.exec(spot.selector) ?? [];
  return { section, cls };
};

/** The home page as far as the games need it: every spot's host, with some text. */
function page(): HTMLElement {
  const sections = new Map<string, Map<string, number>>();
  for (const spot of ALL_SPOTS) {
    const { section, cls } = parse(spot);
    const classes = sections.get(section) ?? new Map<string, number>();
    classes.set(cls, Math.max(classes.get(cls) ?? 0, (spot.nth ?? 0) + 1));
    sections.set(section, classes);
  }
  const html = [...sections]
    .map(
      ([id, classes]) =>
        `<section id="${id}">${[...classes].map(([cls, n]) => `<p class="${cls}">Echter Text.</p>`.repeat(n)).join("")}</section>`,
    )
    .join("");
  document.body.innerHTML = `${html}
    <div data-season-game-root hidden data-labels='${JSON.stringify(labels)}'>
      <dialog data-game-dialog><button data-game-start>Mitspielen</button><button data-game-close>Nicht jetzt</button></dialog>
      <div data-game-chip><button data-game-open></button><span data-game-count hidden></span><a data-game-claim hidden></a></div>
    </div>`;
  return document.querySelector<HTMLElement>("[data-season-game-root]")!;
}

/** Starts the game and waits until its module is in and the targets are placed. */
async function play(root: HTMLElement) {
  root.querySelector<HTMLButtonElement>("[data-game-start]")!.click();
  await vi.dynamicImportSettled();
  await vi.runAllTimersAsync();
  return [...document.querySelectorAll<HTMLElement>("[data-season-target]")];
}
const counter = (root: HTMLElement) => root.querySelector("[data-game-count]")!.textContent;
const stored = () => JSON.parse(sessionStorage.getItem(PLAY_KEY)!) as { picks: { spot: string; item: number }[]; done: string[] };

describe("seasonal games", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout"] });
    sessionStorage.clear();
    localStorage.clear();
    toastSpy.mockClear();
    document.documentElement.dataset.season = "christmas";
    document.documentElement.lang = "de";
    // Calm: nothing flies, a hit only shows and counts.
    document.documentElement.setAttribute("data-a11y-motion", "");
    window.matchMedia ??= (() => ({ matches: false })) as never;
  });
  afterEach(() => {
    vi.useRealTimers();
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

  it("promises no amount, speaks Sie, and has more false sentences than a play needs", () => {
    for (const lang of ["de", "en"] as const) {
      const copy = gameCopy(lang);
      expect(WORDS[lang].lies.length).toBeGreaterThanOrEqual(GAME_SIZE.christmas.targets);
      const words = [
        ...Object.values(copy.name),
        ...Object.values(copy.rules),
        ...Object.values(copy.steps).flat(),
        copy.fine,
        copy.won,
        copy.wonChip,
        ...WORDS[lang].lies,
      ].join(" ");
      expect(words).not.toMatch(/€|%|\bEUR\b|\bdu\b|\bdir\b|\bdein|\becht|wirklich|kostenlos|gratis/i);
      for (const sentence of words.split(/(?<=[.:])\s+/)) expect(sentence).not.toMatch(/^Ich\b/);
    }
  });

  it("hides only in places the home page renders, never in a link, a summary or a reference's text", () => {
    for (const spot of ALL_SPOTS) {
      const { section, cls } = parse(spot);
      expect(section, spot.selector).toBeTruthy();
      expect(components).toContain(`id="${section}"`);
      expect(components).toMatch(new RegExp(`class(?::list)?=[{"][^>]*\\b${cls}\\b`));
      expect(cls).not.toMatch(/^faq-summary$|^service-tile__|^project-row__text$/);
    }
    expect(new Set(TEXT_SPOTS.map((spot) => spot.id)).size).toBe(TEXT_SPOTS.length);
    expect(new Set(NOOK_SPOTS.map((spot) => spot.id)).size).toBe(NOOK_SPOTS.length);
  });

  it("has more hiding places than any game needs, so each play draws its own", () => {
    for (const season of SEASONS) {
      const { targets, decoys } = GAME_SIZE[season];
      const pool = season === "christmas" ? TEXT_SPOTS : NOOK_SPOTS;
      expect(pool.length, season).toBeGreaterThan(targets + decoys);
    }
  });

  it("puts nothing of a game into the page, nor its words into the HTML, before the visitor plays", () => {
    const root = page();
    mountSeasonGame(root);
    expect(root.hidden).toBe(false);
    expect(document.querySelectorAll("[data-season-target]")).toHaveLength(0);
    const rendered = readFileSync("src/components/SeasonGame.astro", "utf8") + readFileSync("src/lib/seasonEvent/copy.ts", "utf8");
    expect(rendered).not.toMatch(/seasonEvent\/games/);
    for (const lie of [...WORDS.de.lies, ...WORDS.en.lies]) expect(rendered).not.toContain(lie);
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

  it("hides the Christmas sentences after the running text, readable and reachable by keyboard", async () => {
    const root = page();
    mountSeasonGame(root);
    const lies = await play(root);
    expect(lies).toHaveLength(GAME_SIZE.christmas.targets);
    for (const lie of lies) {
      expect(lie.getAttribute("role")).toBe("button");
      expect(lie.tabIndex).toBe(0);
      expect(WORDS.de.lies).toContain(lie.textContent);
      expect(lie.parentElement!.firstChild!.textContent).toBe("Echter Text.");
    }
    lies[0]!.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    expect(lies[0]!.hasAttribute("data-hit")).toBe(true);
    await vi.runAllTimersAsync();
    expect(lies[0]!.isConnected).toBe(false);
    expect(counter(root)).toBe(`1 von ${GAME_SIZE.christmas.targets}`);
  });

  it.each(SEASONS)("plays %s to the win: random places, every target found once, one notification", async (season: Season) => {
    document.documentElement.dataset.season = season;
    const { targets, decoys } = GAME_SIZE[season];
    const root = page();
    mountSeasonGame(root);
    const placed = await play(root);
    expect(placed).toHaveLength(targets + decoys);
    expect(stored().picks).toHaveLength(targets + decoys);
    expect(stored().picks.filter((pick) => pick.item < 0)).toHaveLength(decoys);
    expect(counter(root)).toBe(`0 von ${targets}`);
    for (const target of placed) target.click();
    await vi.runAllTimersAsync();
    expect(currentWin()).toMatchObject({ season });
    expect(root.querySelector<HTMLElement>("[data-game-claim]")!.hidden).toBe(false);
    expect(toastSpy).toHaveBeenCalledTimes(1);
    expect(toastSpy).toHaveBeenCalledWith(labels.won, expect.objectContaining({ href: expect.stringMatching(/#contact$/) }));
    expect(document.querySelectorAll("[data-season-target]")).toHaveLength(0);
  });

  it("counts no sour pumpkin at Halloween", async () => {
    document.documentElement.dataset.season = "halloween";
    const root = page();
    mountSeasonGame(root);
    await play(root);
    const sour = stored().picks.find((pick) => pick.item < 0)!;
    document.querySelector<HTMLElement>(`[data-season-target="${sour.spot}"]`)!.click();
    await vi.runAllTimersAsync();
    expect(counter(root)).toBe(`0 von ${GAME_SIZE.halloween.targets}`);
    expect(stored().done).toEqual([sour.spot]);
  });

  it("clears away what is still hidden once the game is won", async () => {
    document.documentElement.dataset.season = "halloween";
    const root = page();
    mountSeasonGame(root);
    await play(root);
    for (const pick of stored().picks.filter((candidate) => candidate.item >= 0)) {
      document.querySelector<HTMLElement>(`[data-season-target="${pick.spot}"]`)!.click();
    }
    await vi.runAllTimersAsync();
    expect(currentWin()).toMatchObject({ season: "halloween" });
    expect(document.querySelectorAll("[data-season-target]")).toHaveLength(0);
  });

  it("resumes a play after a reload in the same places, without what was found", async () => {
    document.documentElement.dataset.season = "easter";
    let root = page();
    mountSeasonGame(root);
    const first = await play(root);
    first[0]!.click();
    await vi.runAllTimersAsync();
    const before = stored();
    root = page();
    mountSeasonGame(root);
    await vi.dynamicImportSettled();
    await vi.runAllTimersAsync();
    expect(stored().picks).toEqual(before.picks);
    expect(document.querySelectorAll("[data-season-target]")).toHaveLength(GAME_SIZE.easter.targets - 1);
    expect(counter(root)).toBe(`1 von ${GAME_SIZE.easter.targets}`);
  });

  it("drops a play stored in an older shape", () => {
    const run = eventRun("christmas", new Date());
    sessionStorage.setItem(PLAY_KEY, JSON.stringify({ ...run, hit: ["services"] }));
    const root = page();
    mountSeasonGame(root);
    expect(root.querySelector<HTMLElement>("[data-game-chip]")!.dataset.state).toBe("idle");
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
