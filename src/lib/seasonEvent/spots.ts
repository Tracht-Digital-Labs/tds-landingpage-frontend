/**
 * Where the seasonal games may hide something: every spot is a section of
 * the home page and a class inside it (`#section .class`, the `nth` match).
 * Only what shows without input (the savings result and its chart do not) and what
 * exists (the process has four steps; its texts show only on hover). A game draws its spots at random from its pool when a visitor starts, so
 * no two plays hide things in the same places; a pool holds more spots than
 * any game needs, so a section that is missing (website demos render nothing
 * without a demo) never makes a game unwinnable.
 *
 * Never a spot: inside a link or a `<summary>` (a click there navigates or
 * toggles), a reference's text (a false claim under a real client's project
 * is a fabricated reference), a React island, prices or contact details.
 */

/**
 * A corner of the host (`tl` … `br`), or `end`: inline after the host's
 * text, for a host whose corners hold text.
 */
export type Edge = "tl" | "tr" | "bl" | "br" | "end";

export interface Spot {
  id: string;
  /** `#section .class` */
  selector: string;
  /** Which match of the selector, from 0. */
  nth?: number;
  edge?: Edge;
}

/** Running text a false sentence can be appended to (Christmas). */
export const TEXT_SPOTS: readonly Spot[] = [
  { id: "savings-lead", selector: "#savings .savings-lead" },
  { id: "savings-pending", selector: "#savings .savings-pending" },
  { id: "faq-1", selector: "#faq .faq-a", nth: 0 },
  { id: "faq-2", selector: "#faq .faq-a", nth: 1 },
  { id: "faq-3", selector: "#faq .faq-a", nth: 2 },
  { id: "faq-4", selector: "#faq .faq-a", nth: 3 },
  { id: "faq-5", selector: "#faq .faq-a", nth: 4 },
  { id: "about-intro", selector: "#about .about-intro" },
  { id: "about-ai", selector: "#about .about-ai__text" },
];

/** Nooks for something small (eggs, rockets, pumpkins). */
export const NOOK_SPOTS: readonly Spot[] = [
  { id: "services-finder", selector: "#services .service-finder", edge: "br" },
  { id: "cases-more", selector: "#cases .projects-more", edge: "tr" },
  { id: "cases-words", selector: "#cases .project-row__words", nth: 1, edge: "br" },
  { id: "savings-lead", selector: "#savings .savings-lead", edge: "end" },
  { id: "process-2", selector: "#process .process-step__stage", nth: 1, edge: "bl" },
  { id: "process-4", selector: "#process .process-step__stage", nth: 3, edge: "tr" },
  { id: "faq-3", selector: "#faq .faq-a", nth: 2, edge: "end" },
  { id: "faq-5", selector: "#faq .faq-a", nth: 4, edge: "end" },
  { id: "about-facts", selector: "#about .about-facts", edge: "br" },
  { id: "about-credentials", selector: "#about .credentials-teaser", edge: "tr" },
];

export function spotHost(spot: Spot): HTMLElement | null {
  return document.querySelectorAll<HTMLElement>(spot.selector)[spot.nth ?? 0] ?? null;
}

/**
 * Whether a spot can take something now: its host is on the page, not in a
 * link or summary, and shown, or folded away in a closed answer (which is
 * the point: it is found by opening it).
 */
export function spotOpen(spot: Spot): boolean {
  const host = spotHost(spot);
  if (!host || host.closest("a, summary, [data-season-target]")) return false;
  if (host.closest("details:not([open])")) return true;
  return typeof host.checkVisibility === "function" ? host.checkVisibility() : true;
}

/** What shows of a hidden thing before it is found: itself, or the closed answer it lies in. */
export function visiblePart(target: HTMLElement): HTMLElement {
  return target.closest("details:not([open])")?.querySelector<HTMLElement>("summary") ?? target;
}

/** The heading of the section a hidden thing lies in, for a hint. */
export function sectionName(target: HTMLElement): string {
  const heading = target.closest("section")?.querySelector("h2");
  return heading?.textContent?.replace(/\s+/g, " ").trim() ?? "";
}

/** Hosts whose position the games changed, to put back on cleanup. */
const positioned = new Set<HTMLElement>();

/** Puts a small target into its spot: in a corner, or after the text. */
export function placeInSpot(host: HTMLElement, spot: Spot, target: HTMLElement): void {
  const edge = spot.edge ?? "end";
  target.dataset.edge = edge;
  if (edge !== "end" && getComputedStyle(host).position === "static") {
    host.style.position = "relative";
    positioned.add(host);
  }
  host.append(target);
}

export function releaseSpots(): void {
  for (const host of positioned) host.style.removeProperty("position");
  positioned.clear();
}
