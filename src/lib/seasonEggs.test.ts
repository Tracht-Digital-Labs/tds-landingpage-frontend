import { describe, expect, it } from "vitest";
import { SEASONS } from "./seasons";
import { SEASON_WORDS, WORD_BUFFER, endsWithSeasonWord, isSeason, seasonConsoleNote } from "./seasonEggs";

describe("season easter eggs", () => {
  it("knows the seasons and nothing else", () => {
    expect(isSeason("christmas")).toBe(true);
    expect(isSeason("off")).toBe(false);
    expect(isSeason(undefined)).toBe(false);
  });

  it("matches a season's word only at the end of what was typed", () => {
    expect(endsWithSeasonWord("abcschnee", "christmas")).toBe(true);
    expect(endsWithSeasonWord("SNOW", "christmas")).toBe(true);
    expect(endsWithSeasonWord("schneex", "christmas")).toBe(false);
    expect(endsWithSeasonWord("schnee", "easter")).toBe(false);
  });

  it("keeps the buffer as long as the longest word", () => {
    for (const season of SEASONS) {
      for (const word of SEASON_WORDS[season]) {
        expect(word.length).toBeLessThanOrEqual(WORD_BUFFER);
        expect(word).toMatch(/^[a-z]+$/);
      }
    }
  });

  it("names in each note the word of the page's language, in the Sie form", () => {
    for (const season of SEASONS) {
      const [de, en] = SEASON_WORDS[season];
      expect(seasonConsoleNote("de", season)).toContain(`„${de}“`);
      expect(seasonConsoleNote("en", season)).toContain(`“${en}”`);
      expect(seasonConsoleNote("de", season)).not.toMatch(/\b(du|dir|dein|euch)\b/i);
    }
  });
});
