// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { withEventMark } from "~/lib/contactSteps";
import { eventCopy } from "./copy";
import { EVENT_TOTAL, mountSeasonEvent } from "./mount";
import { EVENT_KEY, currentWin, eventRun, storeWin } from "./state";

const css = readFileSync("src/styles/season-event.css", "utf8");

describe("seasonal event", () => {
  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
    document.documentElement.dataset.season = "halloween";
  });
  afterEach(() => {
    delete document.documentElement.dataset.season;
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
    expect(withEventMark("Neue Website", "Oster-Event 2027 gewonnen")).toBe("Neue Website · Oster-Event 2027 gewonnen");
    expect(withEventMark(undefined, "Oster-Event 2027 gewonnen")).toBe("Oster-Event 2027 gewonnen");
    expect(withEventMark("Neue Website", null)).toBe("Neue Website");
    expect(withEventMark("x".repeat(220), "m")!.length).toBe(200);
  });

  it("promises no amount and speaks no 'du'", () => {
    for (const lang of ["de", "en"] as const) {
      const copy = eventCopy(lang);
      const words = [copy.claim, copy.replay, copy.heading, copy.attached(copy.mark("easter", 2027))].join(" ");
      expect(words).not.toMatch(/€|%|\bEUR\b|\bdu\b|\bdir\b|\bdein/i);
    }
  });

  it("shows the section only in a season, by display, never by opacity", () => {
    expect(css).toMatch(/\.season-event-wrap \{\s*display: none;/);
    expect(css).toMatch(/html\[data-season\] \.season-event-wrap \{\s*display: block;/);
    expect(css).not.toMatch(/opacity:\s*0[;\s]/);
    expect(css).not.toMatch(/gradient/);
  });

  it("wins when every sweet is found, stores the win and offers the way to the form", async () => {
    document.body.innerHTML = `
      <section data-season-event data-labels='{"target":{"halloween":"Kürbis öffnen"},"progress":"{found} von {total}"}'>
        <ol data-event-progress></ol><div data-event-stage></div>
        <a href="#contact" data-event-claim></a><button data-event-replay></button>
        <p data-event-status></p>
      </section>`;
    const section = document.querySelector<HTMLElement>("[data-season-event]")!;
    (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver = class {
      constructor(private readonly callback: IntersectionObserverCallback) {}
      observe() {
        this.callback([{ isIntersecting: true } as IntersectionObserverEntry], this as never);
      }
      disconnect() {}
    };
    window.matchMedia ??= (() => ({ matches: true })) as never;
    mountSeasonEvent(section);
    // The game loads on demand.
    await vi.waitFor(() => expect(section.querySelector(".event-pumpkin")).not.toBeNull(), { timeout: 5000 });
    const pumpkins = section.querySelectorAll<HTMLButtonElement>(".event-pumpkin");
    expect(pumpkins.length).toBe(EVENT_TOTAL.halloween * 3);
    expect(pumpkins[0]!.getAttribute("aria-label")).toBe("Kürbis öffnen");
    pumpkins.forEach((pumpkin) => pumpkin.click());
    expect(section.hasAttribute("data-won")).toBe(true);
    expect(section.querySelector("[data-event-status]")!.textContent).toBe("3 von 3");
    expect(currentWin()).toMatchObject({ season: "halloween" });
  });
});
