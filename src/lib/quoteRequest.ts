/**
 * A quote request arriving from the Shop.
 *
 * The shop lives on another origin, so `lib/contactDraft.ts`'s sessionStorage
 * cannot reach it: the text comes in the query string. It is only ever a draft
 * in the message field, which the visitor reads before sending. The page cache
 * keys on the path, so the parameter never changes what the server renders.
 */
export const QUOTE_PARAM = "anfrage";
/**
 * Where a draft comes from, when that decides the reason (2026-12-03): the
 * freelance portfolio sends `anlass=freelance` with its project request.
 * Only known values pass; anything else is ignored.
 */
export const QUOTE_SOURCE_PARAM = "anlass";
const QUOTE_SOURCES = ["freelance"] as const;
export type QuoteSource = (typeof QUOTE_SOURCES)[number];
const MAX_LENGTH = 2000;

/** The draft text from a query string, or null. Control characters go, line breaks stay. */
/** The draft's origin from a query string, or null when absent or unknown. */
export function readQuoteSource(search: string): QuoteSource | null {
  const raw = new URLSearchParams(search).get(QUOTE_SOURCE_PARAM);
  return QUOTE_SOURCES.find((source) => source === raw) ?? null;
}

export function readQuoteRequest(search: string): string | null {
  const raw = new URLSearchParams(search).get(QUOTE_PARAM);
  if (!raw) return null;
  // eslint-disable-next-line no-control-regex
  const text = raw.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").trim().slice(0, MAX_LENGTH);
  return text === "" ? null : text;
}
