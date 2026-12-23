/**
 * What the season throws, flat colours on a 32 × 32 grid: the modal shows it
 * large, the throw flies it from the game chip to the wrong statement.
 */
import type { Season } from "@tracht-digital-labs/tds-shared/seasons";

const svg = (body: string) =>
  `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">${body}</svg>`;

export const PROJECTILES: Readonly<Record<Season, string>> = {
  christmas: svg(
    '<circle cx="16" cy="16" r="12" fill="#fff" stroke="#b9c9e2" stroke-width="1.5"/>' +
      '<path d="M8 19a9 9 0 0 0 13 4" stroke="#d7e2f2" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="12" cy="11" r="2" fill="#eef4fb"/>',
  ),
  newyear: svg(
    '<path d="M9 9h14l-2 14H11z" fill="#c9a227"/><path d="M11 23h10v3a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2z" fill="#a07a12"/>' +
      '<path d="M10 13h12M10.5 17h11" stroke="#f2d16b" stroke-width="1.4"/><path d="M14 4l2 4 2-4" stroke="#f2c230" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
  ),
  easter: svg(
    '<path d="M16 3c6 0 10 9 10 16a10 10 0 0 1-20 0C6 12 10 3 16 3z" fill="#f7a8c4"/>' +
      '<path d="M7 15q4.5 3 9 0t9 0" stroke="#fff" stroke-width="2" fill="none"/>' +
      '<path d="M6.4 22q4.8 3 9.6 0t9.6 0" stroke="#8fd0f5" stroke-width="2" fill="none"/>',
  ),
  halloween: svg(
    '<path d="M16 6q-1-4 3-4" stroke="#2e7d32" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="16" cy="18" rx="12" ry="10" fill="#f08a24"/><path d="M16 8v20M10 9q-3 9 0 18M22 9q3 9 0 18" stroke="#c96a12" stroke-width="1.4" fill="none"/>',
  ),
};
