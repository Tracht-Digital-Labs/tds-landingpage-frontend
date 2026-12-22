import { describe, expect, it } from "vitest";
import { easterSunday, seasonBootScript, seasonGreetings, seasonOn, SEASONS, seasonWindows } from "./seasons";

describe("Easter", () => {
  it("falls on the dates the calendar gives", () => {
    expect(easterSunday(2025)).toEqual({ month: 4, day: 20 });
    expect(easterSunday(2026)).toEqual({ month: 4, day: 5 });
    expect(easterSunday(2027)).toEqual({ month: 3, day: 28 });
    expect(easterSunday(2038)).toEqual({ month: 4, day: 25 });
  });

  it("runs from Good Friday to Easter Monday, across a month's end", () => {
    const easter = seasonWindows(2027).find((w) => w.season === "easter")!;
    expect([easter.from, easter.to]).toEqual(["2027-03-26", "2027-03-29"]);
  });
});

describe("the season on a day", () => {
  const windows = [2026, 2027].flatMap(seasonWindows);

  it("starts and ends on the windows' first and last days", () => {
    expect(seasonOn("2026-11-30", windows)).toBeNull();
    expect(seasonOn("2026-12-01", windows)).toBe("christmas");
    expect(seasonOn("2026-12-26", windows)).toBe("christmas");
    expect(seasonOn("2026-12-27", windows)).toBe("newyear");
    expect(seasonOn("2027-01-06", windows)).toBe("newyear");
    expect(seasonOn("2027-01-07", windows)).toBeNull();
    expect(seasonOn("2026-10-24", windows)).toBe("halloween");
    expect(seasonOn("2026-11-01", windows)).toBeNull();
    expect(seasonOn("2026-04-03", windows)).toBe("easter");
    expect(seasonOn("2026-04-07", windows)).toBeNull();
  });

  it("never overlaps two seasons", () => {
    for (const year of [2025, 2026, 2027, 2028]) {
      const sorted = seasonWindows(year).sort((a, b) => a.from.localeCompare(b.from));
      for (let i = 1; i < sorted.length; i++) expect(sorted[i]!.from > sorted[i - 1]!.to).toBe(true);
    }
  });
});

describe("the boot script", () => {
  /** Runs the inline script against a fake clock and address; returns `data-season`. */
  const run = (today: string, search = "") => {
    const attributes: Record<string, string> = {};
    const RealDate = Date;
    const [y, m, d] = today.split("-").map(Number) as [number, number, number];
    class FakeDate extends RealDate {
      constructor() {
        super(y, m - 1, d, 12);
      }
    }
    new Function("document", "location", "Date", seasonBootScript(new RealDate(y, m - 1, d)))(
      { documentElement: { setAttribute: (k: string, v: string) => (attributes[k] = v) } },
      { search },
      FakeDate,
    );
    return attributes["data-season"] ?? null;
  };

  it("sets the season of the visitor's day", () => {
    expect(run("2026-12-22")).toBe("christmas");
    expect(run("2027-01-02")).toBe("newyear");
    expect(run("2026-10-31")).toBe("halloween");
    expect(run("2026-07-01")).toBeNull();
  });

  it("shows any theme for a preview, and none for ?season=aus", () => {
    expect(run("2026-07-01", "?season=ostern")).toBe("easter");
    expect(run("2026-07-01", "?season=Halloween")).toBe("halloween");
    expect(run("2026-12-22", "?season=aus")).toBeNull();
    expect(run("2026-12-22", "?season=nonsense")).toBe("christmas");
  });
});

describe("the greetings", () => {
  it("exist for every season in both languages, short and in Sie-form", () => {
    for (const lang of ["de", "en"] as const) {
      for (const season of SEASONS) {
        const text = seasonGreetings[lang][season];
        expect(text.length, `${lang} ${season}`).toBeLessThanOrEqual(48);
        expect(text).not.toMatch(/\b(du|dir|dein|euch)\b/i);
      }
    }
  });
});
