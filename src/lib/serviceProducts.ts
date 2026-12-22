import { PROPERTY_ORIGINS } from "@tracht-digital-labs/tds-shared/nav";
import { contentApiBase } from "./connection";
import { memoisedOr } from "./contentCache";
import type { Lang } from "./i18n";
import { CATEGORY_IDS } from "./serviceFinder";
import { readContentJson } from "./siteKey";

/**
 * The Shop as seen from this site: its filtered catalogue of our own services
 * and the product pages the Leistungsfinder recommends. The home page shows
 * the services themselves (`sections/Services.astro`, 2026-12-22) and states
 * no amount; the Shop carries every price.
 */
const shopHome = (lang: Lang) => `${PROPERTY_ORIGINS.shop}${lang === "en" ? "/en/" : "/"}`;

/** The shop's catalogue, filtered in the browser to our own services. */
export const shopServicesHref = (lang: Lang) => `${shopHome(lang)}?art=own#katalog`;

/** One request per category: the list endpoint stops at 48 per page. */
async function fetchReleasedSlugs(lang: Lang): Promise<string[]> {
  const pages = await Promise.all(
    CATEGORY_IDS.map((category) =>
      readContentJson<{ products: { slug: string }[] }>(
        `${contentApiBase()}/shop?lang=${lang}&limit=48&category=${category}`,
      ),
    ),
  );
  return pages.flatMap((page) => page.products.map((product) => product.slug));
}

/** The Shop's released product slugs; empty while the Shop cannot be reached. */
export async function releasedSlugs(lang: Lang): Promise<Set<string>> {
  return new Set(
    await memoisedOr(`service-products:${lang}`, () => fetchReleasedSlugs(lang), [] as string[], "released products"),
  );
}

/** A product's page once the Shop has released it, otherwise the filtered list. */
export function shopProductHref(slug: string, lang: Lang, released: ReadonlySet<string>): string {
  if (!released.has(slug)) return shopServicesHref(lang);
  return `${PROPERTY_ORIGINS.shop}${lang === "en" ? "/en/product/" : "/produkt/"}${slug}`;
}
