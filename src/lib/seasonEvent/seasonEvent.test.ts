// @vitest-environment jsdom
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { SEASONS, type Season } from "@tracht-digital-labs/tds-shared/seasons";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { withEventMark } from "~/lib/contactSteps";
import { DROPPED_BLOCKS } from "../../../scripts/postcss-drop-unused-shared.mjs";
import { gameCopy } from "./copy";
import { PLAY_KEY, mountSeasonGame, type GameLabels } from "./game";
import { WORDS } from "./games/christmas";
import { digitDots, flightMs, heightAt, judge, ringAt, ringReach } from "./games/newyear/flight";
import { GAME_SIZE } from "./meta";
import { NOOK_SPOTS, TEXT_SPOTS, type Spot } from "./spots";
import { EVENT_KEY, currentWin, eventRun, storeWin } from "./state";

const toastSpy = vi.hoisted(() => vi.fn());
vi.mock("@tracht-digital-labs/tds-shared/toast", () => ({ toast: { success: toastSpy } }));
vi.mock("~/lib/motion/dialog", () => ({
  animatedDialog: (dialog: HTMLDialogElement) => ({
    open: () => dialog.setAttribute("open", ""),
    close: () => {
      dialog.removeAttribute("open");
      dialog.dispatchEvent(new Event("close"));
    },
  }),
}));

const css = readFileSync("src/styles/season-game.css", "utf8");
const files = (dir: string, ext: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path, ext) : path.endsWith(ext) ? [path] : [];
  });
const components = files("src/components", ".astro").map((file) => readFileSync(file, "utf8")).join("\n");

const labels: GameLabels = {
  progress: "{found} von {total}",
  won: "Rabatt gewonnen",
  hint: { section: "Im Abschnitt {place}", spot: "Hier" },
};
const HUNTS = SEASONS.filter((season) => GAME_SIZE[season].kind === "hunt");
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
        `<section id="${id}"><h2>${id}</h2>${[...classes].map(([cls, n]) => `<p class="${cls}">Echter Text.</p>`.repeat(n)).join("")}</section>`,
    )
    .join("");
  document.body.innerHTML = `${html}
    <div data-season-game-root hidden data-labels='${JSON.stringify(labels)}'>
      <dialog data-game-dialog>
        <div data-game-rules><button data-game-start>Mitspielen</button><button data-game-close>Nicht jetzt</button></div>
        <div data-game-stage hidden></div>
      </dialog>
      <div data-game-chip><button data-game-open></button><span data-game-count hidden></span><button data-game-hint hidden></button><span data-game-hint-text></span><a data-game-claim hidden></a></div>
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
    Element.prototype.scrollIntoView ??= () => {};
    // jsdom has no canvas; the sky then draws nothing and the game still counts.
    HTMLCanvasElement.prototype.getContext = (() => null) as never;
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
    // Previewed before its window: the next one, not the year that is ending.
    expect(eventRun("newyear", new Date(2026, 11, 20))).toEqual({ season: "newyear", year: 2027 });
    expect(eventRun("easter", new Date(2026, 11, 20))).toEqual({ season: "easter", year: 2027 });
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
    for (const season of HUNTS) {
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

  it("opens the modal only from the chip, never by itself", () => {
    const root = page();
    document.body.insertAdjacentHTML("afterbegin", '<section id="hero"></section>');
    document.getElementById("hero")!.getBoundingClientRect = () => ({ bottom: -10 }) as DOMRect;
    mountSeasonGame(root);
    const dialog = root.querySelector("dialog")!;
    window.dispatchEvent(new Event("scroll"));
    expect(dialog.open).toBe(false);
    root.querySelector<HTMLButtonElement>("[data-game-open]")!.click();
    expect(dialog.open).toBe(true);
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

  it.each(HUNTS)("plays %s to the win: random places, every target found once, one notification", async (season: Season) => {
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

  it("hints in two steps: first the section, then the spot", async () => {
    document.documentElement.dataset.season = "easter";
    const root = page();
    mountSeasonGame(root);
    const [first] = await play(root);
    const hint = root.querySelector<HTMLButtonElement>("[data-game-hint]")!;
    const said = () => root.querySelector("[data-game-hint-text]")!.textContent;
    expect(hint.hidden).toBe(false);
    hint.click();
    expect(said()).toBe(`Im Abschnitt ${first!.closest("section")!.id}`);
    hint.click();
    expect(said()).toBe("Hier");
    expect(first!.hasAttribute("data-season-hint")).toBe(true);
    first!.click();
    expect(said()).toBe("");
  });

  it("gives a hint for a sour pumpkin", async () => {
    document.documentElement.dataset.season = "halloween";
    const root = page();
    mountSeasonGame(root);
    await play(root);
    const sour = stored().picks.find((pick) => pick.item < 0)!;
    document.querySelector<HTMLElement>(`[data-season-target="${sour.spot}"]`)!.click();
    await vi.runAllTimersAsync();
    expect(root.querySelector("[data-game-hint-text]")!.textContent).toMatch(/^Im Abschnitt /);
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

  describe("the New Year firework", () => {
    beforeEach(() => {
      document.documentElement.dataset.season = "newyear";
    });
    const enter = async (root: HTMLElement) => {
      root.querySelector<HTMLButtonElement>("[data-game-open]")!.click();
      root.querySelector<HTMLButtonElement>("[data-game-start]")!.click();
      await vi.dynamicImportSettled();
      await vi.runAllTimersAsync();
    };
    /** Without time pressure: slide until the rocket is in the ring, then light it. */
    const lightInRing = (root: HTMLElement) => {
      const slider = root.querySelector<HTMLInputElement>("input[type=range]")!;
      for (let height = 0; height <= 100; height += 2) {
        slider.value = String(height);
        slider.dispatchEvent(new Event("input"));
        if (/^in/.test(slider.getAttribute("aria-valuetext")!)) break;
      }
      root.querySelector<HTMLButtonElement>(".season-stage__fire")!.click();
    };

    it("is played in the modal without time pressure when motion is off, and hides nothing in the page", async () => {
      const root = page();
      mountSeasonGame(root);
      await enter(root);
      expect(document.querySelectorAll("[data-season-target]")).toHaveLength(0);
      expect(root.querySelector<HTMLElement>("[data-game-hint]")!.hidden).toBe(true);
      const { targets } = GAME_SIZE.newyear;
      for (let hit = 1; hit <= targets; hit += 1) {
        lightInRing(root);
        expect(counter(root)).toBe(`${hit} von ${targets}`);
      }
      expect(currentWin()).toMatchObject({ season: "newyear" });
      await vi.runAllTimersAsync();
      expect(root.querySelector<HTMLElement>(".season-stage__claim")!.hidden).toBe(false);
      // The toast would lie behind the modal; the stage says it.
      expect(toastSpy).not.toHaveBeenCalled();
    });

    it("counts no miss and enlarges the ring", async () => {
      const root = page();
      mountSeasonGame(root);
      await enter(root);
      root.querySelector<HTMLButtonElement>(".season-stage__fire")!.click();
      expect(counter(root)).toBe(`0 von ${GAME_SIZE.newyear.targets}`);
      expect(ringReach(0, 1)).toBeGreaterThan(ringReach(0, 0));
      expect(ringReach(0, 50)).toBeLessThan(0.25);
    });

    it("keeps its hits when the modal closes, and never opens it on a reload", async () => {
      let root = page();
      mountSeasonGame(root);
      await enter(root);
      lightInRing(root);
      root.querySelector("dialog")!.dispatchEvent(new Event("close"));
      expect(root.querySelector("[data-game-stage]")!.childElementCount).toBe(0);
      root = page();
      mountSeasonGame(root);
      await vi.dynamicImportSettled();
      expect(root.querySelector("dialog")!.open).toBe(false);
      expect(counter(root)).toBe(`1 von ${GAME_SIZE.newyear.targets}`);
      root.querySelector<HTMLButtonElement>("[data-game-open]")!.click();
      await vi.dynamicImportSettled();
      expect(root.querySelector<HTMLElement>("[data-game-stage]")!.hidden).toBe(false);
    });

    it("drops a stored play from when New Year was a hunt", () => {
      const run = eventRun("newyear", new Date());
      sessionStorage.setItem(PLAY_KEY, JSON.stringify({ ...run, picks: [{ spot: "faq-3", item: 0 }], done: [] }));
      const root = page();
      mountSeasonGame(root);
      expect(root.querySelector<HTMLElement>("[data-game-chip]")!.dataset.state).toBe("idle");
    });

    it("lets every rocket pass its ring twice, long enough to react", () => {
      for (let round = 0; round < GAME_SIZE.newyear.targets; round += 1) {
        for (const seed of [0, 0.5, 1]) {
          const ring = { at: ringAt(seed), reach: ringReach(round, 0) };
          const passes: number[] = [];
          let inside = false;
          for (let ms = 0; ms <= flightMs(round); ms += 5) {
            const now = /centre|hit/.test(judge(heightAt(ms, round), ring));
            if (now && !inside) passes.push(0);
            if (now) passes[passes.length - 1]! += 5;
            inside = now;
          }
          expect(passes.length, `${round}/${seed}`).toBe(2);
          for (const pass of passes) expect(pass).toBeGreaterThan(180);
        }
      }
    });

    it("can write every year", () => {
      for (const digit of "0123456789") expect(digitDots(digit).length, digit).toBeGreaterThan(6);
    });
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
