/**
 * The logo band on the home page (2026-12-22, asked for): image logos of the
 * customers I have worked for, maintained in the Website-CMS (block
 * `client_logos`, images uploaded there) and shown above the services. No
 * links, no names as text: the name is the image's alternative text.
 *
 * Nothing here is baked in. A logo is a customer's mark and appears only once
 * it was uploaded with their approval, so without a block, or with no entry
 * whose image exists, the band is not rendered at all.
 *
 * The block is validated here rather than through `cmsFor()`: a list of logos
 * has no meaningful default to merge over, and one bad entry should drop only
 * that entry, not the band.
 */
import { contentApiBase } from "./connection";
import { memoisedOr } from "./contentCache";
import { fetchBlocks } from "./cms";
import type { Lang } from "./i18n";
import { readContentJson } from "./siteKey";

/** The image types the Website-CMS accepts; anything else is not served. */
export const LOGO_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
] as const;
export type LogoType = (typeof LOGO_TYPES)[number];

/** Media keys are 24 lowercase hex characters, minted by the CMS on upload. */
export const MEDIA_KEY = /^[a-f0-9]{24}$/;

export type MediaIndex = Record<string, { mime: LogoType }>;

export interface ClientLogo {
  key: string;
  /** The customer's name, read out as the image's alternative text. */
  name: string;
  /** Served by this site (`src/pages/media/[key].ts`), never by the API host. */
  src: string;
}

export interface LogoBand {
  label: string;
  logos: ClientLogo[];
}

export const logoBandCopy: Record<Lang, { label: string }> = {
  de: { label: "Kunden, für die ich gearbeitet habe" },
  en: { label: "Clients I have worked for" },
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isLogoType = (value: unknown): value is LogoType =>
  LOGO_TYPES.includes(value as LogoType);

/** Which images exist, with their sniffed type. `{}` on any failure or in demo mode. */
export async function fetchMediaIndex(): Promise<MediaIndex> {
  if (import.meta.env.PUBLIC_DEMO_MODE === "true") return {};
  return memoisedOr(
    "media:index",
    async () => {
      const raw = (
        await readContentJson<{ media?: unknown }>(`${contentApiBase()}/media`)
      ).media;
      const index: MediaIndex = {};
      for (const [key, entry] of Object.entries(isRecord(raw) ? raw : {})) {
        if (MEDIA_KEY.test(key) && isRecord(entry) && isLogoType(entry.mime))
          index[key] = { mime: entry.mime };
      }
      return index;
    },
    {},
    "media index",
  );
}

/**
 * The band a raw `client_logos` block describes: every entry with a name and
 * an image that exists, in the editor's order. A missing or empty label keeps
 * the local one.
 */
export function parseLogoBand(
  block: unknown,
  media: MediaIndex,
  lang: Lang,
): LogoBand {
  const value = isRecord(block) ? block : {};
  const label =
    typeof value.label === "string" && value.label.trim() !== ""
      ? value.label.trim()
      : logoBandCopy[lang].label;
  const items = Array.isArray(value.items) ? value.items : [];
  const logos = items.flatMap((item): ClientLogo[] => {
    if (
      !isRecord(item) ||
      typeof item.name !== "string" ||
      typeof item.image !== "string"
    )
      return [];
    const name = item.name.trim();
    if (name === "" || !MEDIA_KEY.test(item.image) || !(item.image in media))
      return [];
    return [{ key: item.image, name, src: `/media/${item.image}` }];
  });
  return { label, logos };
}

/**
 * The band for a language. The English block is an auto-translation of the
 * German one; until it exists the German logos stand, since a logo does not
 * change with the language.
 */
export async function logoBandFor(lang: Lang): Promise<LogoBand> {
  const [blocks, media] = await Promise.all([
    fetchBlocks(lang),
    fetchMediaIndex(),
  ]);
  const own = parseLogoBand(blocks.client_logos, media, lang);
  if (own.logos.length > 0 || lang === "de") return own;
  return {
    ...parseLogoBand((await fetchBlocks("de")).client_logos, media, lang),
    label: own.label,
  };
}

/**
 * How often the set repeats in each half of the loop, so a half is always
 * wider than the band: sixteen logos at 11rem is 176rem, wider than a
 * 2560px screen, since the band spans the container without a maximum. The
 * track holds two equal halves and moving it by exactly one half joins the
 * loop without a seam.
 */
export const BAND_MIN_PER_HALF = 16;

export function repeatsPerHalf(count: number): number {
  return count === 0 ? 0 : Math.ceil(BAND_MIN_PER_HALF / count);
}
