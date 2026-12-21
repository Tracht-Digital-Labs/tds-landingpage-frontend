/**
 * The hero's ground (2026-12-20, asked for): the key colour of the
 * screenshot in front of the carousel (`scripts/media-colours.mjs`), and the
 * type that stays readable on it.
 *
 * The type follows the ground (2026-12-21, asked for): the text is a deep
 * shade of the ground's own hue (a pale one on a dark ground) at 7:1, WCAG AAA,
 * where the ground allows it, else at 92 % of the contrast black or white
 * would give (never under 4.5:1), pure black or white only as the last
 * resort; the accent of the
 * H1's topic line is a stronger shade of the same hue at 4.5:1, else the text
 * colour. Which side the type takes is chosen, not themed: of black and white
 * the one with more contrast wins, at worst 4.58:1 (relative luminance ≈ 0.18).
 * The dark theme gets its own ground (`darkGround`) and its own pale type.
 *
 * No imports: the carousel's browser script uses it as the wheel turns, the
 * server for the first frame.
 */

/** The ground when a picture has no measured colour: light paper. */
export const HERO_GROUND_FALLBACK = "#fafaf7";

export type HeroInk = "dark" | "light";

export interface HeroTone {
  /** Which side the type takes: `dark` on a light ground, `light` on a dark one. */
  ink: HeroInk;
  ground: string;
  text: string;
  accent: string;
  /** The ground for the dark theme, always under light type: see {@link darkGround}. */
  groundDark: string;
  textDark: string;
  accentDark: string;
  /** The primary button: a full-bodied shade of the hue, and its label. */
  action: string;
  onAction: string;
  actionDark: string;
  onActionDark: string;
}

/** The copy's contrast goal (WCAG AAA body text) and the accent's (AA). */
const TEXT_RATIO = 7;
const ACCENT_RATIO = 4.5;
/** Where 7:1 is out of reach, the share of black's or white's contrast the text keeps. */
const NEAR_BEST = 0.92;
/** How far the primary button's fill stands from the ground, so it reads as a shape. */
const SET_APART = 2.2;

/** OKLab lightness of the dark-theme stage, and the most chroma it keeps. */
const DARK_L = 0.27;
const DARK_C = 0.06;

const HEX = /^#[0-9a-f]{6}$/i;

const channel = (hex: string, offset: number) => {
  const c = parseInt(hex.slice(offset, offset + 2), 16) / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};

/** WCAG relative luminance of `#rrggbb`. */
export function luminance(hex: string): number {
  return 0.2126 * channel(hex, 1) + 0.7152 * channel(hex, 3) + 0.0722 * channel(hex, 5);
}

/** WCAG contrast ratio of two `#rrggbb` colours, 1 to 21. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** OKLab a/b of `#rrggbb`. */
const hueOf = (hex: string): [number, number] => {
  const [r, g, b] = [1, 3, 5].map((offset) => channel(hex, offset)) as [number, number, number];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};

/**
 * `hex`'s hue at OKLab lightness `lightness`, its chroma capped at
 * `maxChroma`, as `#rrggbb` (clipped into sRGB). Computed here, not with CSS
 * relative colours: those give a near-grey a powerless hue, and `none` turned
 * blue-greys pink.
 */
export function shade(hex: string, lightness: number, maxChroma: number): string {
  const [A, B] = hueOf(hex);
  const chroma = Math.hypot(A, B);
  const scale = chroma > maxChroma ? maxChroma / chroma : 1;
  const [a, b] = [A * scale, B * scale];
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return `#${linear
    .map((c) => {
      const v = Math.min(1, Math.max(0, c));
      const e = v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055;
      return Math.round(e * 255).toString(16).padStart(2, "0");
    })
    .join("")}`;
}

/**
 * The same colour at night: its hue and (capped) chroma at a fixed dark
 * lightness. Screenshots are mostly light, and a light stage on the dark page
 * glared.
 */
export function darkGround(hex: string): string {
  return shade(hex, DARK_L, DARK_C);
}

/**
 * The first shade of `ground`'s hue, walking OKLab lightness from `from`
 * toward `to`, that reaches `ratio` against `ground`; `fallback` when none does.
 */
function shadeAgainst(ground: string, from: number, to: number, maxChroma: number, ratio: number, fallback: string): string {
  const steps = Math.round(Math.abs(to - from) / 0.02);
  for (let i = 0; i <= steps; i++) {
    const colour = shade(ground, from + ((to - from) * i) / steps, maxChroma);
    if (contrast(colour, ground) >= ratio) return colour;
  }
  return fallback;
}

/** Text and accent for `ink` on `ground`, in the ground's hue. */
function typeOn(ground: string, ink: HeroInk): { text: string; accent: string } {
  const pure = ink === "dark" ? "#000000" : "#ffffff";
  // On a mid-tone ground no shade reaches 7:1; there the text keeps the hue
  // at nearly the most contrast black or white could give.
  const goal = Math.max(ACCENT_RATIO, Math.min(TEXT_RATIO, contrast(pure, ground) * NEAR_BEST));
  const text =
    ink === "dark"
      ? shadeAgainst(ground, 0.32, 0, 0.06, goal, pure)
      : shadeAgainst(ground, 0.94, 1, 0.03, goal, pure);
  const accent =
    ink === "dark"
      ? shadeAgainst(ground, 0.46, 0.15, 0.16, ACCENT_RATIO, text)
      : shadeAgainst(ground, 0.8, 1, 0.12, ACCENT_RATIO, text);
  return { text, accent };
}

/**
 * The primary button's fill and label (2026-12-21, asked for: in the
 * picture's colour, not plain black). On a light ground a full-bodied shade
 * of the hue under white, at the first lightness where white reads at 4.5:1
 * and the fill stands 2.2:1 apart from the ground;
 * on a dark one a pale shade under the ground's own colour.
 */
function actionOn(ground: string, ink: HeroInk): { fill: string; label: string } {
  if (ink === "dark") {
    for (let lightness = 0.52; lightness >= 0.2; lightness -= 0.02) {
      const fill = shade(ground, lightness, 0.16);
      if (contrast("#ffffff", fill) >= ACCENT_RATIO && contrast(fill, ground) >= SET_APART) return { fill, label: "#ffffff" };
    }
    return { fill: "#000000", label: "#ffffff" };
  }
  for (let lightness = 0.84; lightness <= 1; lightness += 0.02) {
    const fill = shade(ground, lightness, 0.1);
    if (contrast(fill, ground) >= ACCENT_RATIO) return { fill, label: ground };
  }
  return { fill: "#ffffff", label: ground };
}

/** The ground and its readable type; an unusable colour falls back to paper. */
export function heroTone(colour: string | undefined): HeroTone {
  const ground = colour && HEX.test(colour) ? colour.toLowerCase() : HERO_GROUND_FALLBACK;
  const ink: HeroInk = contrast(ground, "#000000") >= contrast(ground, "#ffffff") ? "dark" : "light";
  const { text, accent } = typeOn(ground, ink);
  const groundDark = darkGround(ground);
  const night = typeOn(groundDark, "light");
  const day = actionOn(ground, ink);
  const nightAction = actionOn(groundDark, "light");
  return {
    ink,
    ground,
    text,
    accent,
    groundDark,
    textDark: night.text,
    accentDark: night.accent,
    action: day.fill,
    onAction: day.label,
    actionDark: nightAction.fill,
    onActionDark: nightAction.label,
  };
}

const PROPERTIES = {
  "--hero-ground": "ground",
  "--hero-text": "text",
  "--hero-accent": "accent",
  "--hero-ground-dark": "groundDark",
  "--hero-text-dark": "textDark",
  "--hero-accent-dark": "accentDark",
  "--hero-action": "action",
  "--hero-on-action": "onAction",
  "--hero-action-dark": "actionDark",
  "--hero-on-action-dark": "onActionDark",
} as const satisfies Record<string, keyof HeroTone>;

/** The custom properties `Hero.astro` paints with, as an inline style. */
export function heroToneStyle(tone: HeroTone): string {
  return Object.entries(PROPERTIES)
    .map(([property, key]) => `${property}: ${tone[key]}`)
    .join("; ");
}

/** Repaints the hero for a new front card; CSS transitions the change. */
export function applyHeroTone(hero: HTMLElement, colour: string | undefined): void {
  const tone = heroTone(colour);
  if (hero.style.getPropertyValue("--hero-ground") === tone.ground) return;
  for (const [property, key] of Object.entries(PROPERTIES)) hero.style.setProperty(property, tone[key]);
  hero.dataset.heroInk = tone.ink;
}
