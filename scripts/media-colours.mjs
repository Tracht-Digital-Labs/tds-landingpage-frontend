import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

/**
 * `virtual:media-colours` — the average colour of every picture the hero
 * carousel can put in front (2026-12-20, asked for): the hero takes the
 * colour of the screenshot it shows as its ground.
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
 * The mean is taken in LINEAR light and converted back to sRGB. Averaging the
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
      colours[`/${relative(publicDir, file).split(sep).join("/")}`] = averageColour(data, info.channels);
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
