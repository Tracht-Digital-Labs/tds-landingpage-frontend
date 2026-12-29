import { describe, expect, it } from "vitest";
import { getFaqContent } from "./faq";

describe("the FAQ answers", () => {
  it.each(["de", "en"] as const)("take at most two sentences and 200 characters (%s)", (lang) => {
    for (const { q, a } of getFaqContent(lang).items) {
      expect(a.split(/(?<=[.!?])\s+/).length, q).toBeLessThanOrEqual(2);
      expect(a.length, q).toBeLessThanOrEqual(200);
    }
  });

  it("keep the same questions in both languages", () => {
    const groups = (lang: "de" | "en") => getFaqContent(lang).items.map((item) => item.group);
    expect(groups("en")).toEqual(groups("de"));
  });
});
