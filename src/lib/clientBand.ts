/**
 * The client band on the home page (2026-12-21, asked for): a running loop of
 * the customers I have worked for, each as a wordmark of their name with
 * their site's address. No screenshots: the project grid right under it
 * already shows them, and the band would repeat the same pictures.
 *
 * Built from `referenceCases` and nothing else, so it can only ever show a
 * customer who approved being named (`disclosure: "named"`); a new approval in
 * the catalog joins the band on the next render.
 */
import type { Lang } from "./i18n";
import { referenceCases, type ReferenceCase } from "./references";

export interface ClientBanner {
  id: string;
  name: string;
  /** The customer's own site, always external. */
  href: string;
  /** The address as it reads, without scheme, `www.` or trailing slash. */
  host: string;
}

/** Every named customer, in catalog order. Anonymous cases never appear. */
export function clientBanners(cases: readonly ReferenceCase[] = referenceCases): ClientBanner[] {
  return cases.flatMap((entry) =>
    entry.disclosure === "named" && entry.name && entry.siteUrl
      ? [
          {
            id: entry.id,
            name: entry.name,
            href: entry.siteUrl,
            host: new URL(entry.siteUrl).host.replace(/^www\./, ""),
          },
        ]
      : [],
  );
}

/**
 * How often one set of banners repeats in each half of the loop, so a half is
 * always wider than the widest container (eight banners at 14rem is 112rem,
 * against a container of at most 80rem). The track then holds two equal halves
 * and moving it by exactly one half joins the loop without a seam.
 */
export const BAND_MIN_PER_HALF = 8;

export function repeatsPerHalf(count: number): number {
  return count === 0 ? 0 : Math.ceil(BAND_MIN_PER_HALF / count);
}

export const clientBandCopy: Record<Lang, { label: string; newTab: string }> = {
  de: { label: "Kunden, für die ich gearbeitet habe", newTab: "öffnet in neuem Tab" },
  en: { label: "Clients I have worked for", newTab: "opens in a new tab" },
};
