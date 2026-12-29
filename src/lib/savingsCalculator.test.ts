import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  SAVINGS_QUESTIONS,
  answerLabel,
  formatSavings,
  getSavingsCopy,
  savings,
  savingsDraft,
} from "./savingsCalculator";

describe("time-savings questionnaire", () => {
  it("asks three questions with fixed answers in both languages", () => {
    expect(SAVINGS_QUESTIONS).toHaveLength(3);
    for (const question of SAVINGS_QUESTIONS) {
      expect(question.answers.length).toBeGreaterThanOrEqual(3);
      for (const answer of question.answers) {
        expect(answer.label.de).not.toBe("");
        expect(answer.label.en).not.toBe("");
      }
    }
  });

  it("multiplies the answers' values over 46 working weeks", () => {
    const result = savings({ minutes: 10, perWeek: 20, share: 50 });
    expect(Math.round(result.year)).toBe(77);
    expect(formatSavings(result.days, "de")).toBe("9,6");
  });

  it("clamps impossible input instead of inventing a figure", () => {
    expect(savings({ minutes: -5, perWeek: 10, share: 50 }).year).toBe(0);
    expect(savings({ minutes: Number.NaN, perWeek: 10, share: 50 }).year).toBe(0);
  });

  it("puts the chosen answers, not raw numbers, into the contact draft", () => {
    const input = { minutes: 10, perWeek: 20, share: 50 };
    const draft = savingsDraft(getSavingsCopy("de").draft, input, "de");
    expect(draft).toContain(answerLabel("perWeek", 20, "de"));
    expect(draft).toContain("Mehrmals täglich");
    expect(draft).toContain("77 Stunden pro Jahr");
    expect(draft).not.toMatch(/\{\w+\}/);
  });

  it("ends the draft's facts with the estimate, before the visitor's own words", () => {
    const input = { minutes: 10, perWeek: 20, share: 50 };
    for (const lang of ["de", "en"] as const) {
      const draft = savingsDraft(getSavingsCopy(lang).draft, input, lang);
      expect(draft).toMatch(lang === "de" ? /Stunden pro Jahr\.\n\n/ : /hours per year\.\n\n/);
      expect(draft).not.toMatch(/Produkt|Product|\{\w+\}/);
    }
  });

  it("calls the result an estimate and makes no promise in both languages", () => {
    expect(getSavingsCopy("de").note).toMatch(/Schätzung.*keine Zusage/);
    expect(getSavingsCopy("en").note).toMatch(/estimate.*not a promise/);
  });

  it("counts down the missing answers and names the hand-off in both languages", () => {
    for (const lang of ["de", "en"] as const) {
      const copy = getSavingsCopy(lang);
      for (const text of [copy.pendingOne, copy.pendingTwo, copy.ctaReady, copy.handoff]) {
        expect(text).not.toBe("");
        expect(text).not.toMatch(/\d/);
      }
      expect(copy.ctaReady).not.toBe(copy.cta);
    }
    expect(getSavingsCopy("de").handoff).toMatch(/Kontaktformular/);
    expect(getSavingsCopy("en").handoff).toMatch(/contact form/);
  });

  // Since 2026-12-21 (asked for) one head, since 2026-12-29 (asked for) no card: the estimate takes
  // the questions' place once all three are answered, and a button brings
  // them back. Without the script both steps stand one under the other.
  it("shows the questions and the estimate as two steps of an open section", () => {
    const section = readFileSync(join(__dirname, "../components/sections/TimeSavings.astro"), "utf8");
    expect(section.match(/<h3 class="savings-head">/g)).toHaveLength(1);
    expect(section).not.toContain("savings-band");
    expect(section).toMatch(/savings-step--questions[\s\S]*savings-step--result/);
    const surface = readFileSync(join(__dirname, "../styles/savings/surface.css"), "utf8");
    expect(surface).not.toMatch(/--tds-shadow-hard/);
    const flow = readFileSync(join(__dirname, "../styles/savings/flow.css"), "utf8");
    expect(flow).toMatch(/\[data-flow\]\[data-state="ready"\] \.savings-step--questions/);
    expect(readFileSync(join(__dirname, "timeSavings.ts"), "utf8")).toMatch(/form\.reset\(\)/);
    for (const lang of ["de", "en"] as const) {
      expect(getSavingsCopy(lang).formTitle).not.toBe("");
      expect(getSavingsCopy(lang).resultTitle).not.toBe("");
      expect(getSavingsCopy(lang).again).not.toBe("");
    }
  });
});
