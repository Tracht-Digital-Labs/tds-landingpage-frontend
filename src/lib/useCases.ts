import type { Lang } from "./i18n";
import type { JournalSlug, PlatformFaqItem, PlatformId, PlatformOffer } from "./platforms";
import type { ServiceId } from "./services";
import { websiteTakeover } from "./useCases/website-takeover";
import { bilingualWebsite } from "./useCases/bilingual-website";
import { localShop } from "./useCases/local-shop";
import { customerPortal } from "./useCases/customer-portal";
import { digitalBookkeeping } from "./useCases/digital-bookkeeping";
import { automation } from "./useCases/automation";
import { regionalWebdesign } from "./useCases/regional-webdesign";
import { localSearch } from "./useCases/local-search";
import { regionalDigitalisation } from "./useCases/regional-digitalisation";

/**
 * Use cases ("Anwendungsfälle", 2026-12-22, asked for: subpages for cases to
 * stand better in search and AI answers) — code-owned, like `platforms.ts`.
 *
 * ### Why these pages exist
 *
 * The service pages describe a kind of work; people search with their
 * situation: "Website übernehmen", "Kundenportal statt Excel", "Onlineshop für
 * Ladengeschäft". Each page meets one such search, answers it first and leads
 * to the service behind it. One page per situation, never one per town or
 * industry: a page without its own substance competes with its siblings and
 * reads as filler (tds-ops quality standard). The regional pages (2026-12-30,
 * asked for: local findability) keep to that: one per SERVICE (web design,
 * local search, digitalisation), never the same text for another town.
 *
 * ### The rules this content keeps (tests: `useCases.test.ts`)
 *
 * - **Nothing the site does not already state.** Every page restates the scope
 *   of its parent service (`lib/services/*`) for one situation; no metrics, no
 *   invented clients, no promise of rankings or response times.
 * - **Named cases only**, by id from `references.ts`, never the anonymous one.
 * - **No amount**, no free or time-boxed first conversation; the cost sentence
 *   is the agreed one ("Kosten entstehen erst, wenn wir einen Auftrag
 *   vereinbaren."). "Sie", never "du".
 * - **Short**: three situations, three offers with three points, three
 *   outcomes, three steps, four questions.
 * - `updatedAt` moves only when the content changes.
 *
 * Served under `/leistungen/<slug>` and `/en/services/<slug>` after the
 * services and the platform pages; no slug is shared between the catalogues.
 *
 * **No runtime imports** beyond types and `useCases/`: the page, the sitemap,
 * the cache route table and llms.txt all read this file.
 */

export type UseCaseId =
  | "website-takeover"
  | "bilingual-website"
  | "local-shop"
  | "customer-portal"
  | "digital-bookkeeping"
  | "automation"
  | "regional-webdesign"
  | "local-search"
  | "regional-digitalisation";

export interface UseCaseContent {
  /** The H1. */
  title: string;
  /** The lead under the H1 AND the page's meta description (81–160 characters). */
  summary: string;
  /** The quotable statement: who, what, for whom, where. */
  answer: string;
  situationsTitle: string;
  situations: readonly string[];
  offersTitle: string;
  offers: readonly PlatformOffer[];
  outcomesTitle: string;
  outcomes: readonly string[];
  boundariesTitle: string;
  boundaries: readonly string[];
  processTitle: string;
  process: readonly string[];
  costTitle: string;
  costText: string;
  faqTitle: string;
  faq: readonly PlatformFaqItem[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
}

export interface UseCaseDefinition {
  id: UseCaseId;
  slug: Record<Lang, string>;
  /** The service this situation belongs to: back link, breadcrumb, hub. */
  service: ServiceId;
  /** The `<title>`: the situation first, the brand last. */
  seoTitle: Record<Lang, string>;
  /** ISO date of the last content change. */
  updatedAt: string;
  /** System pages that fit this situation. */
  platforms: readonly PlatformId[];
  /** Named cases from `references.ts`, by id. */
  references: readonly string[];
  articleSlugs: readonly JournalSlug[];
  content: Record<Lang, UseCaseContent>;
}

export const useCaseDefinitions: readonly UseCaseDefinition[] = [
  websiteTakeover,
  bilingualWebsite,
  localShop,
  customerPortal,
  digitalBookkeeping,
  automation,
  regionalWebdesign,
  localSearch,
  regionalDigitalisation,
];

/** `/leistungen/<slug>` or `/en/services/<slug>`. */
export function useCaseHref(useCase: UseCaseDefinition, lang: Lang): string {
  return lang === "de" ? `/leistungen/${useCase.slug.de}` : `/en/services/${useCase.slug.en}`;
}

/** The use case served under this slug in this tree, if any. */
export function getUseCaseBySlug(lang: Lang, slug: string | undefined): UseCaseDefinition | undefined {
  if (!slug) return undefined;
  return useCaseDefinitions.find((useCase) => useCase.slug[lang] === slug);
}

/** The use cases that belong to one service, for its page and the region page. */
export function useCasesForService(service: ServiceId): UseCaseDefinition[] {
  return useCaseDefinitions.filter((useCase) => useCase.service === service);
}
