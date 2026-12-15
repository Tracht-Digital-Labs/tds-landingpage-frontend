/**
 * The proof line under the hero's buttons (2026-12-15, tds-landingpage-frontend#8):
 * what a business can check in the first seconds. Every item comes from data
 * and appears only when that data exists, so nothing live is a placeholder:
 *
 * - Google reviews from `MIN_REVIEWS_SHOWN` reviews on (until then a rating
 *   says more about the sample than about the work),
 * - client names only once each client approved being named (tds-ops#76),
 * - the region served, from the region page's own areas.
 *
 * Both lists start empty on purpose: fill them when the reviews and approvals
 * exist, never with invented values.
 */
import type { Lang } from "./i18n";
import { siteConfig } from "./seo";
import { REGION_AREAS, regionHref } from "./region";

export const MIN_REVIEWS_SHOWN = 5;

/** The Google Business Profile's rating, copied by hand from the profile. */
export const GOOGLE_REVIEWS: { count: number; rating: number } = { count: 0, rating: 0 };

/** Clients who approved being named on the site, in the order to show them. */
export const APPROVED_CLIENT_NAMES: readonly string[] = [];

export interface ProofItem {
  id: "reviews" | "clients" | "region";
  /** "Vor Ort", "Kunden"; none for the rating, which names itself. */
  label?: string;
  /** Each one is set unbroken, so "Hamburg-Ost" never splits at its hyphen. */
  values: string[];
  href?: string;
}

/** The item as one line of text: its label, then its values. */
export function proofText(item: ProofItem): string {
  return (item.label ? `${item.label}: ` : "") + item.values.join(", ");
}

interface ProofData {
  reviews: { count: number; rating: number };
  clients: readonly string[];
}

export function heroProof(
  lang: Lang,
  data: ProofData = { reviews: GOOGLE_REVIEWS, clients: APPROVED_CLIENT_NAMES },
): ProofItem[] {
  const items: ProofItem[] = [];
  const { count, rating } = data.reviews;
  if (count >= MIN_REVIEWS_SHOWN && rating > 0) {
    const value = rating.toLocaleString(lang === "de" ? "de-DE" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    items.push({
      id: "reviews",
      values: [lang === "de" ? `★ ${value} aus ${count} Google-Bewertungen` : `★ ${value} from ${count} Google reviews`],
      href: siteConfig.socials.google,
    });
  }
  if (data.clients.length > 0) {
    items.push({ id: "clients", label: lang === "de" ? "Kunden" : "Clients", values: [...data.clients] });
  }
  items.push({
    id: "region",
    label: lang === "de" ? "Vor Ort" : "On site",
    values: [...REGION_AREAS[lang]],
    href: regionHref(lang),
  });
  return items;
}
