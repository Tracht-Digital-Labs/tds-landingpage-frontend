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

describe("the hero's type on a picture's colour", () => {
  const best = (ground: string) => Math.max(contrast("#000000", ground), contrast("#ffffff", ground));

  it("reaches 7:1 for the text where it can, else 92 % of black or white, never under 4.5:1", () => {
    for (const ground of grounds) {
      const { text } = heroTone(ground);
      expect(contrast(text, ground), ground).toBeGreaterThanOrEqual(Math.min(7, best(ground) * 0.92) - 0.01);
      expect(contrast(text, ground), ground).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps the accent at 4.5:1, falling back to the text colour", () => {
    for (const ground of grounds) {
      const { accent, text } = heroTone(ground);
      if (accent !== text) expect(contrast(accent, ground), ground).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("gives the dark theme a dark ground with pale type at 7:1 and an accent at 4.5:1", () => {
    for (const ground of grounds) {
      const tone = heroTone(ground);
      expect(tone.groundDark, ground).toMatch(/^#[0-9a-f]{6}$/);
      expect(contrast(tone.textDark, tone.groundDark), ground).toBeGreaterThanOrEqual(7);
      if (tone.accentDark !== tone.textDark) expect(contrast(tone.accentDark, tone.groundDark), ground).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("colours the type in the ground's hue: a blue ground gets blue ink, a warm one warm ink", () => {
    const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
    const [br, , bb] = rgb(heroTone("#9fb4e0").accent);
    const [wr, , wb] = rgb(heroTone("#e8c58a").accent);
    expect(bb).toBeGreaterThan(br);
    expect(wr).toBeGreaterThan(wb);
  });

  it("keeps a ground's hue at night: a blue-grey stays blue, a warm tint warm", () => {
    const blue = heroTone("#d3d6dc").groundDark;
    const warm = heroTone("#e6d8c8").groundDark;
    const [br, , bb] = [1, 3, 5].map((i) => parseInt(blue.slice(i, i + 2), 16)) as [number, number, number];
    const [wr, , wb] = [1, 3, 5].map((i) => parseInt(warm.slice(i, i + 2), 16)) as [number, number, number];
    expect(bb).toBeGreaterThan(br);
    expect(wr).toBeGreaterThan(wb);
  });

  it("takes dark type on a light ground and light type on a dark one", () => {
    expect(heroTone("#e9e7e6").ink).toBe("dark");
    expect(heroTone("#1d2e72").ink).toBe("light");
  });

  it("falls back to paper for a missing or malformed colour", () => {
    expect(heroTone(undefined).ground).toBe(HERO_GROUND_FALLBACK);
    expect(heroTone("red").ground).toBe(HERO_GROUND_FALLBACK);
  });

  it("fills the primary button with the ground's hue, its label at 4.5:1, never plain black (2026-12-21)", () => {
    for (const ground of grounds) {
      const tone = heroTone(ground);
      expect(contrast(tone.action, tone.onAction), ground).toBeGreaterThanOrEqual(4.5);
      expect(contrast(tone.actionDark, tone.onActionDark), ground).toBeGreaterThanOrEqual(4.5);
    }
    expect(heroTone("#818551").action).not.toBe("#000000");
  });

  it("writes the ten properties Hero.astro paints with", () => {
    const tone = heroTone("#e9e7e6");
    expect(heroToneStyle(tone)).toBe(
      `--hero-ground: #e9e7e6; --hero-text: ${tone.text}; --hero-accent: ${tone.accent}; --hero-ground-dark: ${tone.groundDark}; --hero-text-dark: ${tone.textDark}; --hero-accent-dark: ${tone.accentDark}; --hero-action: ${tone.action}; --hero-on-action: ${tone.onAction}; --hero-action-dark: ${tone.actionDark}; --hero-on-action-dark: ${tone.onActionDark}`,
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
