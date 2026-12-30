import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("search snippets", () => {
  it("never offers the season game's rules as the home page's description (2026-12-30)", () => {
    // Google honours data-nosnippet on div, span and section only.
    const game = readFileSync("src/components/SeasonGame.astro", "utf8");
    expect(game).toMatch(/<div class="season-game" data-nosnippet /);
  });
});
