/**
 * Where the wrong statements stick: one per section masthead on the home page
 * (`SectionHeader`'s `gamePlace`). Each id marks exactly one masthead; the
 * statements take the places in this order.
 */
export const GAME_PLACES = ["services", "references", "savings", "process", "faq"] as const;
export type GamePlace = (typeof GAME_PLACES)[number];
