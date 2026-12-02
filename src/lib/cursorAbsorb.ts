/**
 * The rules of the drawn cursor that need no DOM (2026-12-02).
 *
 * The cursor is an arrow since 2026-12-02 (`lib/customCursor.ts`): a dot with
 * a trailing ring did not read as a mouse pointer. Over something clickable a
 * frame hugs the element, and a small control leans a few pixels towards the
 * pointer. Over a text field the arrow becomes a text bar.
 *
 * The native pointer is hidden on the whole page while the drawn cursor runs
 * (`html[data-cursor-absorb]` in `styles/global/cursor.css`); the attribute
 * keeps its name because the CSS and the docs key on it.
 */

/** The attribute on <html> while the drawn cursor is the only cursor. */
export const CURSOR_ABSORB_ATTR = "data-cursor-absorb";

/** Everything that reacts to a click: the frame hugs it. */
export const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button:not(:disabled)",
  "[role='button']",
  "[role='tab']",
  "summary",
  "label",
  "select",
  "input[type='checkbox']",
  "input[type='radio']",
  "input[type='submit']:not(:disabled)",
  "input[type='button']:not(:disabled)",
  ".process-step-item",
].join(", ");

/** Where the arrow becomes a text bar. */
export const TEXT_SELECTOR = [
  "textarea",
  "[contenteditable='true']",
  "input:not([type])",
  ...["text", "email", "tel", "search", "url", "number", "password"].map((t) => `input[type='${t}']`),
].join(", ");

/** Up to this size the frame hugs the element; a whole card gets a halo at
 *  the pointer instead, so a large link does not light up edge to edge. */
export const HUG_MAX = { width: 560, height: 240 } as const;

/** Up to this size a control leans towards the pointer (buttons, pills, icons). */
export const MAGNET_MAX = { width: 360, height: 96 } as const;

/** The furthest a control leans, in pixels. */
export const MAGNET_REACH = 5;

/** The share of the pointer's distance from the centre a control follows. */
const MAGNET_PULL = 0.18;

const fits = (width: number, height: number, max: { width: number; height: number }) =>
  width > 0 && height > 0 && width <= max.width && height <= max.height;

/** Whether the frame hugs a box of this size. */
export const hugs = (width: number, height: number): boolean => fits(width, height, HUG_MAX);

/** Whether a box of this size leans towards the pointer. */
export const magnetic = (width: number, height: number): boolean => fits(width, height, MAGNET_MAX);

/**
 * How far a control leans, given the pointer's offset from its centre:
 * a fraction of that offset, never more than `MAGNET_REACH` on either axis.
 */
export function magnetOffset(dx: number, dy: number): [x: number, y: number] {
  const lean = (v: number) => Math.round(Math.max(-MAGNET_REACH, Math.min(MAGNET_REACH, v * MAGNET_PULL)) * 10) / 10;
  return [lean(dx), lean(dy)];
}
