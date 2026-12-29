import { describe, expect, it } from "vitest";
import { getProcessContent } from "./processContent";

describe("the process steps", () => {
  it.each(["de", "en"] as const)("say what happens without 'und' or 'and' (%s)", (lang) => {
    for (const step of getProcessContent(lang).steps) {
      const text = [step.title, step.summary, step.outcome].join(" ");
      expect(text).not.toMatch(/\b(und|and)\b|&/i);
    }
  });

  it("answer the headline's question in a lead that stands on its own", () => {
    for (const lang of ["de", "en"] as const) {
      const { headline, lead } = getProcessContent(lang);
      expect(headline).toMatch(/\?$/);
      expect(lead).toContain("Tracht Digital Solutions");
      expect(lead.split(/(?<=[.!?])\s+/)).toHaveLength(2);
    }
  });

  it("keep the same four steps in both languages", () => {
    const numbers = (lang: "de" | "en") => getProcessContent(lang).steps.map((step) => step.number);
    expect(numbers("en")).toEqual(numbers("de"));
    expect(numbers("de")).toHaveLength(4);
  });
});
