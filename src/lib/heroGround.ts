/**
 * The hero's ground (2026-12-20, asked for): the average colour of the
 * screenshot in front of the carousel (`scripts/media-colours.mjs`), and the
 * ink that stays readable on it.
 *
 * The ground is whatever the picture averages to, so the ink is chosen, not
 * themed: of black and white the one with more contrast wins. At the worst
 * ground (relative luminance ≈ 0.18) that still measures 4.58:1, so body text
 * passes WCAG 1.4.3 on every ground. The accent
 * colours only the large topic line of the H1 and falls back to the ink where
 * it would drop below the 3:1 for large text.
 *
 * No imports: the carousel's browser script uses it as the wheel turns, the
 * server for the first frame.
 */

/** The ground when a picture has no measured colour: light paper. */
export const HERO_GROUND_FALLBACK = "#fafaf7";

/**
 * Theme-independent on purpose: the ground does not follow the theme either.
 * Pure black and white, not the brand's #0b0a07 / #fafaf7: with those the
 * better of the two measures only 4.36:1 on the worst mid-tone ground, with
 * these 4.58:1. The accents are the light navy and the dark theme's pink.
 */
const INKS = {
  dark: { ink: "#000000", accent: "#050f68" },
  light: { ink: "#ffffff", accent: "#ffa6c0" },
} as const;

export type HeroInk = keyof typeof INKS;

export interface HeroTone {
  /** Which ink the copy takes: `dark` on a light ground, `light` on a dark one. */
  ink: HeroInk;
  ground: string;
  /** The ground for the dark theme, always under light ink: see {@link darkGround}. */
  groundDark: string;
  text: string;
  accent: string;
}

const HEX = /^#[0-9a-f]{6}$/i;

const channel = (hex: string, offset: number) => {
  const c = parseInt(hex.slice(offset, offset + 2), 16) / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

/** OKLab lightness of the dark-theme stage, and the most chroma it keeps. */
const DARK_L = 0.27;
const DARK_C = 0.06;

/**
 * The same colour at night: its OKLab hue and (capped) chroma at a fixed dark
 * lightness. Screenshots average to light tints, and a light stage on the dark
 * page glared. Light ink reads on it at 12:1 and more, the pink accent at 6:1
 * (`heroGround.test.ts`). Computed here, not with CSS relative colours: those
 * give a near-grey a powerless hue, and `none` turned blue-greys pink.
 */
export function darkGround(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((offset) => channel(hex, offset)) as [number, number, number];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const chroma = Math.hypot(A, B);
  const scale = chroma > DARK_C ? DARK_C / chroma : 1;
  const [a2, b2] = [A * scale, B * scale];
  const l2 = (DARK_L + 0.3963377774 * a2 + 0.2158037573 * b2) ** 3;
  const m2 = (DARK_L - 0.1055613458 * a2 - 0.0638541728 * b2) ** 3;
  const s2 = (DARK_L - 0.0894841775 * a2 - 1.291485548 * b2) ** 3;
  const linear = [
    4.0767416621 * l2 - 3.3077115913 * m2 + 0.2309699292 * s2,
    -1.2684380046 * l2 + 2.6097574011 * m2 - 0.3413193965 * s2,
    -0.0041960863 * l2 - 0.7034186147 * m2 + 1.707614701 * s2,
  ];
  return `#${linear
    .map((c) => {
      const v = Math.min(1, Math.max(0, c));
      const e = v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055;
      return Math.round(e * 255).toString(16).padStart(2, "0");
    })
    .join("")}`;
}

/** WCAG relative luminance of `#rrggbb`. */
export function luminance(hex: string): number {
  return 0.2126 * channel(hex, 1) + 0.7152 * channel(hex, 3) + 0.0722 * channel(hex, 5);
}

/** WCAG contrast ratio of two `#rrggbb` colours, 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** The ground and its readable ink; an unusable colour falls back to paper. */
export function heroTone(colour: string | undefined): HeroTone {
  const ground = colour && HEX.test(colour) ? colour.toLowerCase() : HERO_GROUND_FALLBACK;
  const ink: HeroInk = contrast(ground, INKS.dark.ink) >= contrast(ground, INKS.light.ink) ? "dark" : "light";
  const { ink: text, accent } = INKS[ink];
  return {
    ink,
    ground,
    groundDark: darkGround(ground),
    text,
    accent: contrast(ground, accent) >= 3 ? accent : text,
  };
}

/** The custom properties `Hero.astro` paints with, as an inline style. */
export function heroToneStyle(tone: HeroTone): string {
  return `--hero-ground: ${tone.ground}; --hero-ground-dark: ${tone.groundDark}; --hero-text: ${tone.text}; --hero-accent: ${tone.accent}`;
}

/** Repaints the hero for a new front card; CSS transitions the change. */
export function applyHeroTone(hero: HTMLElement, colour: string | undefined): void {
  const tone = heroTone(colour);
  if (hero.dataset.heroInk === tone.ink && hero.style.getPropertyValue("--hero-ground") === tone.ground) return;
  hero.style.setProperty("--hero-ground", tone.ground);
  hero.style.setProperty("--hero-ground-dark", tone.groundDark);
  hero.style.setProperty("--hero-text", tone.text);
  hero.style.setProperty("--hero-accent", tone.accent);
  hero.dataset.heroInk = tone.ink;
}
