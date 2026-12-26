/**
 * The seasonal games' pictures, flat colours on a 32 × 32 grid. The modal
 * shows a season's target large, so a visitor knows what to look for; the
 * landing page's hidden figures (`seasonFinds`) are other shapes on purpose
 * (snowman, clover, bunny, ghost), so nothing that does not count looks like
 * something that does.
 */
import type { Season } from "@tracht-digital-labs/tds-shared/seasons";

const svg = (body: string) => `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">${body}</svg>`;

const EGG = "M16 3c6 0 10 9 10 16a10 10 0 0 1-20 0C6 12 10 3 16 3z";

export const SNOWBALL = svg(
  '<circle cx="16" cy="16" r="12" fill="#fff" stroke="#b9c9e2" stroke-width="1.5"/>' +
    '<path d="M8 19a9 9 0 0 0 13 4" stroke="#d7e2f2" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '<circle cx="12" cy="11" r="2" fill="#eef4fb"/>',
);

/** The game's painted eggs: deeper colours than the hero ground's pastel ones. */
export const EGGS: readonly string[] = [
  svg(
    `<path d="${EGG}" fill="#2b4fb3"/><path d="M6.4 16l3.2-3 3.2 3 3.2-3 3.2 3 3.2-3 3.2 3" stroke="#f2c230" stroke-width="2" fill="none"/><circle cx="12" cy="23" r="1.4" fill="#f2c230"/><circle cx="20" cy="23" r="1.4" fill="#f2c230"/>`,
  ),
  svg(
    `<path d="${EGG}" fill="#2f8f57"/><path d="M7 14q4.5 3 9 0t9 0M6.2 21q4.9 3 9.8 0t9.8 0" stroke="#fff" stroke-width="2" fill="none"/>`,
  ),
  svg(
    `<path d="${EGG}" fill="#6d3fb0"/><path d="M6.4 18l3.2-3 3.2 3 3.2-3 3.2 3 3.2-3 3.2 3" stroke="#ff9ec4" stroke-width="2" fill="none"/><circle cx="16" cy="9" r="1.6" fill="#ff9ec4"/>`,
  ),
  svg(
    `<path d="${EGG}" fill="#e2701f"/><path d="M6.2 17h19.6" stroke="#1d3f8f" stroke-width="2.4"/><circle cx="11" cy="22" r="1.5" fill="#1d3f8f"/><circle cx="16" cy="24" r="1.5" fill="#1d3f8f"/><circle cx="21" cy="22" r="1.5" fill="#1d3f8f"/>`,
  ),
];

export const BASKET = svg(
  '<path d="M9 14a7 7 0 0 1 14 0" stroke="#8a5a2b" stroke-width="2.2" fill="none"/>' +
    `<path d="M13 4c3 0 5 4.5 5 8a5 5 0 0 1-10 0c0-3.5 2-8 5-8z" fill="#2b4fb3" transform="translate(3 2)"/>` +
    '<path d="M4 15h24l-3 12a2 2 0 0 1-2 1.5H9A2 2 0 0 1 7 27z" fill="#c98a4b"/>' +
    '<path d="M5.5 19h21M6.5 23h19" stroke="#8a5a2b" stroke-width="1.4"/>',
);

/** Small rockets in four colours: nose, body, fins and the stick. */
export const ROCKETS: readonly string[] = ["#c8102e", "#1d4fb8", "#c9a227", "#2f8f57"].map((body) =>
  svg(
    `<path d="M16 24v7" stroke="#8a5a2b" stroke-width="1.6" stroke-linecap="round"/>` +
      `<path d="M12 20l-4 5h4zM20 20l4 5h-4z" fill="${body}"/>` +
      `<rect x="12" y="9" width="8" height="15" rx="1" fill="${body}"/>` +
      `<path d="M16 2l4.5 7h-9z" fill="#f2c230"/><path d="M12 15h8" stroke="#fff" stroke-width="1.6"/>`,
  ),
);

export const BURST = svg(
  '<g stroke="#f2c230" stroke-width="2.2" stroke-linecap="round">' +
    [0, 45, 90, 135, 180, 225, 270, 315]
      .map((turn) => `<path d="M16 9V3" transform="rotate(${turn} 16 16)"/>`)
      .join("") +
    '</g><circle cx="16" cy="16" r="3" fill="#ff9ec4"/>',
);

/** A pumpkin whose lid lifts (`.season-pumpkin__lid`) when it is opened. */
export const PUMPKIN = svg(
  '<ellipse cx="16" cy="20" rx="12" ry="9" fill="#e9781c"/>' +
    '<path d="M16 11v18M10 12q-3 8 0 16M22 12q3 8 0 16" stroke="#c25f10" stroke-width="1.4" fill="none"/>' +
    '<g class="season-pumpkin__lid"><path d="M7 14.5q9-6.5 18 0q-9 2.5-18 0z" fill="#d1690f"/>' +
    '<path d="M16 10q-1-4 3-5" stroke="#2e7d32" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>',
);

/** Wrapped sweets in four colours. */
export const CANDIES: readonly string[] = ["#e0407a", "#2b8fd6", "#f2a92a", "#7a49c2"].map((wrap) =>
  svg(
    `<path d="M9 16L3 11v10zM23 16l6-5v10z" fill="${wrap}"/>` +
      `<ellipse cx="16" cy="16" rx="8" ry="6" fill="${wrap}"/><path d="M12 12.5q4 3.5 0 7M17 11q4 5 0 10" stroke="#fff" stroke-width="1.6" fill="none"/>`,
  ),
);

/** Drawn in the colour of the text around it, so it shows on the dark ground too. */
export const SPIDER = svg(
  '<g stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round">' +
    '<path d="M12 15l-6-4-2 3M12 18l-7 0-2 3M20 15l6-4 2 3M20 18l7 0 2 3M13 21l-4 4M19 21l4 4"/></g>' +
    '<ellipse cx="16" cy="18" rx="5" ry="6" fill="currentColor"/><circle cx="14" cy="16" r="1.3" fill="#e9781c"/><circle cx="18" cy="16" r="1.3" fill="#e9781c"/>',
);

/** What the chip at the bottom left shows per season. */
export const CHIP_ICONS: Readonly<Record<Season, string>> = {
  christmas: SNOWBALL,
  newyear: ROCKETS[0],
  easter: BASKET,
  halloween: CANDIES[0],
};

/** The modal's picture per season: what to look for, and where it goes. */
export const MODAL_ART: Readonly<Record<Exclude<Season, "christmas">, { target: string; goal: string }>> = {
  newyear: { target: ROCKETS[1], goal: BURST },
  easter: { target: EGGS[0], goal: BASKET },
  halloween: { target: PUMPKIN, goal: CANDIES[2] },
};
