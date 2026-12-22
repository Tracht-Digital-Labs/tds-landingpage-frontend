/**
 * The landing page's hiding places for the season's figures (tds-shared
 * `mountSeasonFinds`, 2026-12-22, asked for: figures hidden everywhere). Each
 * id marks exactly one element (`data-season-find`); finding all of them, on
 * every page, plays the flurry. Hosts are never links or buttons, never clip
 * (`overflow` visible, or the figure is cut), and the
 * marked edge has no text near it.
 */
export const LANDING_FIND_SPOTS = ["portrait", "process", "savings", "faq", "contact", "service-card"] as const;
