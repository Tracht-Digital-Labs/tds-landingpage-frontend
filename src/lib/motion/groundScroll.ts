/**
 * The page ground's lines follow the scroll at a fifth of its speed.
 *
 * One number goes onto `.page-ground`, `--lp-ground-y` (the scroll position in
 * whole pixels, from one passive `scroll` listener); the rest is CSS in
 * `components/PageGround.astro`.
 *
 * - **Onto the layer, never `<html>`**: on the root it would restyle the whole
 *   page (docs/agents/motion.md).
 * - **Nothing runs while nothing moves.** Lenis scrolls the native position, so
 *   its smoothed scroll arrives here as ordinary scroll events.
 * - **The motion switch** (`data-a11y-motion`) can flip while the page is open:
 *   the listener goes and the lines return to their resting place. Under
 *   reduced motion `boot.ts` never loads this file.
 */
type Dom = typeof import("@tracht-digital-labs/tds-shared/motion/dom");

export function mountGroundScroll(_dom: Dom): void {
  const ground = document.querySelector<HTMLElement>(".page-ground");
  if (!ground || !ground.querySelector(".page-ground__lines")) return;
  const root = document.documentElement;

  let lastY = Number.NaN;
  const onScroll = () => {
    const y = Math.round(window.scrollY);
    if (y === lastY) return;
    lastY = y;
    ground.style.setProperty("--lp-ground-y", String(y));
  };

  let scrolling = false;
  const apply = () => {
    const allowed = !root.hasAttribute("data-a11y-motion");
    if (allowed === scrolling) return;
    scrolling = allowed;
    if (allowed) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    } else {
      window.removeEventListener("scroll", onScroll);
      ground.style.removeProperty("--lp-ground-y");
      lastY = Number.NaN;
    }
  };
  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ["data-a11y-motion"] });
  apply();
}
