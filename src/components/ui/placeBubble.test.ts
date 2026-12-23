import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync("src/components/ui/PlaceBubble.astro", "utf8");

describe("the place map", () => {
  it("keeps Leaflet's stacked panes inside the map, under the bookmarks", () => {
    expect(source).toMatch(/\.place__map \{[^}]*isolation: isolate;/);
  });
});
