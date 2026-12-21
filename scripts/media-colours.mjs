import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

/**
 * `virtual:media-colours` — the hero ground for every picture the carousel can
 * put in front (2026-12-20, asked for): the hero takes the colour of the
 * screenshot it shows. Since 2026-12-21 that is the picture's key colour
 * ({@link keyColour}), not its plain average, which on a white page read grey.
 *
 * Computed here, from the same files the cards load, rather than in the
 * browser: the server paints the first card's colour with the first frame
 * (no jump from paper to colour), a phone without the carousel gets it too,
 * and no canvas has to read pixels. The screenshots are re-captured by the
 * sync scripts and committed, so every build sees the current bytes, exactly
 * like `virtual:media-versions`.
 *
 * Only the part a card shows counts: the card fits the picture to its width
 * and crops it to 16:10 from the top, so a tall full-page study is measured
 * by its first screen, not by its footer.
 *
 * Means are taken in LINEAR light and converted back to sRGB. Averaging the
 * gamma-encoded bytes darkens every mix (black and white average to #808080
 * instead of #bcbcbc) and turns a white page with a few strong colours muddy.
 *
 * Used by `astro.config.mjs` and `vitest.config.ts`; read through
 * `mediaColour()` in `src/lib/heroGround.ts`.
 */
const ROOTS = ["demos", "references", "designstudien", "projects", "images/business-card.webp"];
const PICTURE = /\.(webp|png|jpe?g|avif)$/i;
/** `name-480.webp`, `name-960.webp`: smaller copies of a measured picture. */
const VARIANT = /-\d{3,4}\.\w+$/;
/** The card's frame (`.hero-carousel__shot`). */
const FRAME = 16 / 10;
/** The frame's fill behind a transparent picture (light `--color-card`). */
const CARD = "#ffffff";

function walk(path) {
  if (!existsSync(path)) return [];
  if (statSync(path).isDirectory()) return readdirSync(path).flatMap((name) => walk(join(path, name)));
  return PICTURE.test(path) && !VARIANT.test(path) ? [path] : [];
}

const toLinear = (byte) => {
  const c = byte / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const toByte = (linear) => {
  const c = linear <= 0.0031308 ? linear * 12.92 : 1.055 * linear ** (1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, c)) * 255);
};
const LINEAR = Array.from({ length: 256 }, (_, byte) => toLinear(byte));

/**
 * The average of packed RGB pixels (`channels` bytes each, alpha ignored), in
 * linear light, as `#rrggbb`.
 *
 * @param {Uint8Array} pixels
 * @param {number} channels
 */
export function averageColour(pixels, channels = 3) {
  const sum = [0, 0, 0];
  const count = Math.floor(pixels.length / channels);
  if (!count) throw new Error("averageColour: no pixels");
  for (let i = 0; i < count * channels; i += channels) {
    sum[0] += LINEAR[pixels[i]];
    sum[1] += LINEAR[pixels[i + 1]];
    sum[2] += LINEAR[pixels[i + 2]];
  }
  return `#${sum.map((total) => toByte(total / count).toString(16).padStart(2, "0")).join("")}`;
}


/** Pixels count as colour above this OKLab chroma, inside this lightness. */
const KEY_CHROMA = 0.05;
const KEY_L = [0.25, 0.96];
/** Below this share of colour pixels the picture is neutral: its average stands. */
const KEY_SHARE = 0.01;
/** Hue sectors of 15°. */
const HUES = 24;
/** The ground keeps the key's hue inside these bounds, so ink stays legible. */
const GROUND_L = [0.6, 0.92];
const GROUND_C = 0.13;

const oklab = (r, g, b) => {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const fromOklab = (L, A, B) => {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const linear = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return `#${linear.map((c) => toByte(c).toString(16).padStart(2, "0")).join("")}`;
};

/**
 * The colour a picture is remembered by (2026-12-21, asked for: the average
 * of a screenshot is mostly its white page and read as grey beside it).
 *
 * Every pixel with colour (OKLab chroma ≥ {@link KEY_CHROMA}) votes for its
 * hue sector with its chroma, so a strong green bar outweighs a pale wash of
 * the same area. The winning sector and its two neighbours are averaged in
 * OKLab, then held to {@link GROUND_L} and {@link GROUND_C}: the picture's
 * own hue, never so dark, light or loud that it fights the copy on it. A
 * picture with almost no colour (under {@link KEY_SHARE}) keeps its linear
 * average, a neutral tint of its page.
 *
 * @param {Uint8Array} pixels
 * @param {number} channels
 */
export function keyColour(pixels, channels = 3) {
  const count = Math.floor(pixels.length / channels);
  if (!count) throw new Error("keyColour: no pixels");
  const sectors = Array.from({ length: HUES }, () => ({ weight: 0, L: 0, A: 0, B: 0 }));
  let coloured = 0;
  for (let i = 0; i < count * channels; i += channels) {
    const [L, A, B] = oklab(LINEAR[pixels[i]], LINEAR[pixels[i + 1]], LINEAR[pixels[i + 2]]);
    const chroma = Math.hypot(A, B);
    if (chroma < KEY_CHROMA || L < KEY_L[0] || L > KEY_L[1]) continue;
    coloured++;
    const hue = (Math.atan2(B, A) / (2 * Math.PI) + 1) % 1;
    const sector = sectors[Math.floor(hue * HUES) % HUES];
    sector.weight += chroma;
    sector.L += L * chroma;
    sector.A += A * chroma;
    sector.B += B * chroma;
  }
  if (coloured / count < KEY_SHARE) return averageColour(pixels, channels);
  const near = (i) => [HUES - 1, 0, 1].map((d) => sectors[(i + d) % HUES]);
  const score = (i) => near(i).reduce((sum, s) => sum + s.weight, 0);
  let best = 0;
  for (let i = 1; i < HUES; i++) if (score(i) > score(best)) best = i;
  const sum = near(best).reduce((t, s) => ({ weight: t.weight + s.weight, L: t.L + s.L, A: t.A + s.A, B: t.B + s.B }), { weight: 0, L: 0, A: 0, B: 0 });
  const L = Math.min(GROUND_L[1], Math.max(GROUND_L[0], sum.L / sum.weight));
  const [A, B] = [sum.A / sum.weight, sum.B / sum.weight];
  const chroma = Math.hypot(A, B);
  const scale = chroma > GROUND_C ? GROUND_C / chroma : 1;
  return fromOklab(L, A * scale, B * scale);
}
/** Public URL → `#rrggbb` for every picture under {@link ROOTS}. */
export async function mediaColours(publicDir) {
  const { default: sharp } = await import("sharp");
  const colours = {};
  for (const root of ROOTS) {
    for (const file of walk(join(publicDir, root))) {
      const image = sharp(file);
      const { width, height } = await image.metadata();
      if (!width || !height) continue;
      const visible = Math.min(height, Math.round(width / FRAME));
      const { data, info } = await image
        .extract({ left: 0, top: 0, width, height: visible })
        // A transparent mockup shows the card's white through it.
        .flatten({ background: CARD })
        .raw()
        .toBuffer({ resolveWithObject: true });
      colours[`/${relative(publicDir, file).split(sep).join("/")}`] = keyColour(data, info.channels);
    }
  }
  return colours;
}

export function mediaColoursPlugin(publicDir) {
  const id = "virtual:media-colours";
  const resolved = `\0${id}`;
  return {
    name: "tds-media-colours",
    resolveId(source) {
      return source === id ? resolved : null;
    },
    async load(source) {
      if (source !== resolved) return null;
      return `export default ${JSON.stringify(await mediaColours(publicDir))};`;
    },
  };
}
