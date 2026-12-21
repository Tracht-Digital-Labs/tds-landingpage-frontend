import { describe, expect, it } from "vitest";
import { averageColour, keyColour } from "../../scripts/media-colours.mjs";
import { contrast, HERO_GROUND_FALLBACK, heroTone, heroToneStyle } from "./heroGround";
import { mediaColour } from "./mediaColour";

const hex = (r: number, g: number, b: number) =>
  `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;

/** Every 17th step of each channel: 16³ grounds, mid-tones included. */
const grounds = (() => {
  const steps = Array.from({ length: 16 }, (_, i) => i * 17);
  return steps.flatMap((r) => steps.flatMap((g) => steps.map((b) => hex(r, g, b))));
})();

describe("the hero's ink on a picture's average colour", () => {
  it("keeps body text at 4.5:1 on every ground", () => {
    for (const ground of grounds) {
      const tone = heroTone(ground);
      expect(contrast(tone.text, ground), ground).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps the large topic line at 3:1, falling back to the ink", () => {
    for (const ground of grounds) {
      expect(contrast(heroTone(ground).accent, ground), ground).toBeGreaterThanOrEqual(3);
    }
  });

  it("darkens every ground for the dark theme so white reads at 12:1 and the pink at 6:1", () => {
    for (const ground of grounds) {
      const dark = heroTone(ground).groundDark;
      expect(dark, ground).toMatch(/^#[0-9a-f]{6}$/);
      expect(contrast("#ffffff", dark), ground).toBeGreaterThanOrEqual(12);
      expect(contrast("#ffa6c0", dark), ground).toBeGreaterThanOrEqual(6);
    }
  });

  it("keeps a ground's hue at night: a blue-grey stays blue, a warm tint warm", () => {
    const blue = heroTone("#d3d6dc").groundDark;
    const warm = heroTone("#e6d8c8").groundDark;
    const [br, , bb] = [1, 3, 5].map((i) => parseInt(blue.slice(i, i + 2), 16)) as [number, number, number];
    const [wr, , wb] = [1, 3, 5].map((i) => parseInt(warm.slice(i, i + 2), 16)) as [number, number, number];
    expect(bb).toBeGreaterThan(br);
    expect(wr).toBeGreaterThan(wb);
  });

  it("takes dark ink on a light ground and light ink on a dark one", () => {
    expect(heroTone("#e9e7e6").ink).toBe("dark");
    expect(heroTone("#1d2e72").ink).toBe("light");
  });

  it("falls back to paper for a missing or malformed colour", () => {
    expect(heroTone(undefined).ground).toBe(HERO_GROUND_FALLBACK);
    expect(heroTone("red").ground).toBe(HERO_GROUND_FALLBACK);
  });

  it("writes the four properties Hero.astro paints with", () => {
    expect(heroToneStyle(heroTone("#e9e7e6"))).toBe(
      `--hero-ground: #e9e7e6; --hero-ground-dark: ${heroTone("#e9e7e6").groundDark}; --hero-text: #000000; --hero-accent: #050f68`,
    );
  });
});

describe("a picture's average colour", () => {
  it("is the mean in linear light, not of the encoded bytes", () => {
    // Black and white average to #bcbcbc in light; the bytes would give #808080.
    expect(averageColour(new Uint8Array([0, 0, 0, 255, 255, 255]))).toBe("#bcbcbc");
  });

  it("ignores a fourth channel", () => {
    expect(averageColour(new Uint8Array([10, 20, 30, 0, 10, 20, 30, 255]), 4)).toBe("#0a141e");
  });

  it("is measured at build time and found with or without the version query", () => {
    const colour = mediaColour("/images/business-card.webp");
    expect(colour).toMatch(/^#[0-9a-f]{6}$/);
    expect(mediaColour("/images/business-card.webp?v=0123456789")).toBe(colour);
    expect(mediaColour("/nowhere.webp")).toBeUndefined();
  });
});

describe("a picture's key colour", () => {
  const fill = (n: number, rgb: [number, number, number]) => Array.from({ length: n }, () => rgb).flat();

  it("takes the colour on a white page, not the grey the average gives", () => {
    // 90 % white page, 10 % strong green bar.
    const pixels = new Uint8Array([...fill(90, [255, 255, 255]), ...fill(10, [30, 140, 60])]);
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(keyColour(pixels).slice(i, i + 2), 16)) as [number, number, number];
    expect(g).toBeGreaterThan(r + 20);
    expect(g).toBeGreaterThan(b + 20);
  });

  it("keeps the average of a picture with almost no colour", () => {
    const pixels = new Uint8Array([...fill(200, [240, 240, 240]), ...fill(1, [255, 0, 0])]);
    expect(keyColour(pixels)).toBe(averageColour(pixels));
  });

  it("is light enough for dark ink on every picture the hero can show", () => {
    for (const rgb of [[20, 30, 120], [120, 10, 10], [10, 60, 10], [250, 220, 60]] as const) {
      const ground = keyColour(new Uint8Array(fill(4, [...rgb])));
      expect(heroTone(ground).ink, ground).toBe("dark");
    }
  });
});
