import {
  CURSOR_ABSORB_ATTR,
  INTERACTIVE_SELECTOR,
  TEXT_SELECTOR,
  hugs,
  magnetOffset,
  magnetic,
} from "~/lib/cursorAbsorb";

/**
 * The site's cursor (2026-12-02): an ARROW pinned to the pointer, its tip the
 * hotspot, plus a FRAME that reacts to what is under it. The dot with a
 * trailing ring it replaces did not read as a mouse pointer.
 *
 * - Over something clickable up to `HUG_MAX` the frame glides onto the
 *   element and hugs it with its own corner radius. A larger link (a whole
 *   card) gets a halo at the arrow's tip instead.
 * - A small control (`MAGNET_MAX`) leans up to `MAGNET_REACH` px towards the
 *   pointer through the CSS `translate` property, so its own `transform`
 *   (hover lift, press) keeps working. A control that already sets
 *   `translate` in CSS is left alone. Leaving it springs back.
 * - Over a text field the arrow becomes a text bar.
 * - Pressing pinches arrow and frame.
 * - Navy with a white edge on a light surface, white with a navy edge on a
 *   dark one, by sampling the fill under the pointer.
 *
 * The native pointer is hidden on the whole page while this runs
 * (`data-cursor-absorb` in `styles/global/cursor.css`). Arrow and frame are
 * MANUAL POPOVERS so they live in the top layer: a modal dialog or the
 * accessibility popover is in the top layer too and would otherwise cover the
 * only visible cursor. Each time something enters the top layer they are
 * re-shown, which puts them back on top of it.
 *
 * POINTER events, not mouse events. The floating scrollbar (and anything
 * else that calls `preventDefault()` on `pointerdown`) suppresses the
 * compatibility mouse events for the rest of that press. Pointer events keep
 * coming, and under pointer capture they still bubble to the window.
 *
 * Bails out on coarse pointers (touch), under `prefers-reduced-motion` and
 * the site's own motion switch (`data-a11y-motion`); matching CSS hides it
 * there too. Mounted at idle from `lib/chrome.ts`; the two elements are
 * server-rendered in `Layout.astro`. Returns the teardown.
 */
export function mountCustomCursor(frame: HTMLElement, arrow: HTMLElement): () => void {
  const fine = window.matchMedia("(pointer: fine)").matches;
  const reduce =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.hasAttribute("data-a11y-motion");
  if (!fine || reduce) return () => {};

  const root = document.documentElement;
  root.setAttribute(CURSOR_ABSORB_ATTR, "");

  // Into the top layer, and back on top whenever a dialog or popover opens
  // after them. No popover support: they stay ordinary fixed elements, and
  // the CSS keeps the native pointer over a modal.
  const canPopover = typeof frame.showPopover === "function";
  const raise = () => {
    if (!canPopover) return;
    for (const el of [frame, arrow]) {
      try {
        if (el.matches(":popover-open")) el.hidePopover();
        el.showPopover();
      } catch {
        // A popover that is mid-transition or detached refuses; harmless.
      }
    }
  };
  raise();
  const topLayerWatch = new MutationObserver((records) => {
    if (records.some((r) => r.target instanceof HTMLDialogElement && r.target.open)) raise();
  });
  topLayerWatch.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
  // Popovers fire `toggle`, which does not bubble — hence capture.
  const onToggle = (event: Event) => {
    if (event.target === frame || event.target === arrow) return;
    if ((event as ToggleEvent).newState === "open") raise();
  };
  document.addEventListener("toggle", onToggle, true);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let visible = false;
  let onDark = false;
  let textMode = false;

  /** The clickable element under the pointer, and whether the frame hugs it. */
  let target: HTMLElement | null = null;
  let hugging = false;
  /** The control currently leaning towards the pointer. */
  let magnet: HTMLElement | null = null;

  // The frame's drawn box, eased towards its goal every frame.
  const box = { x: mouseX, y: mouseY, w: 0, h: 0, r: 0 };
  const PAD = 6;
  const HALO = 44;
  const EASE = 0.3;
  const SETTLED = 0.1;

  // --- Colour reading --------------------------------------------------
  // Computed colours come back as rgb(), oklab(), color(srgb …). A 1×1
  // canvas turns every one into RGBA. Memoised: a page has a few dozen fills.
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const cache = new Map<string, number[] | null>();
  const toRgba = (value: string): number[] | null => {
    if (!ctx || !value || value === "transparent") return null;
    const known = cache.get(value);
    if (known !== undefined) return known;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data;
    const rgba = [r, g, b, a / 255];
    cache.set(value, rgba);
    return rgba;
  };
  const fillUnderPointer = (): number[] | null => {
    for (const el of document.elementsFromPoint(mouseX, mouseY)) {
      const rgba = toRgba(getComputedStyle(el).backgroundColor);
      if (rgba && (rgba[3] ?? 0) > 0.5) return rgba;
    }
    return toRgba(getComputedStyle(document.body).backgroundColor);
  };
  const isDark = ([r = 0, g = 0, b = 0]: number[]) => 0.2126 * r + 0.7152 * g + 0.0722 * b < 115;

  // --- Leaning controls -------------------------------------------------
  const release = (el: HTMLElement) => {
    const from = el.style.translate;
    el.style.translate = "";
    if (from) el.animate([{ translate: from }, { translate: "0px 0px" }], { duration: 260, easing: "cubic-bezier(.2,.9,.3,1.4)" });
  };
  const lean = () => {
    if (!magnet) return;
    const rect = magnet.getBoundingClientRect();
    // The rect already includes the lean; measure from the resting centre.
    const [ox = 0, oy = 0] = magnet.style.translate.split(" ").map((v) => Number.parseFloat(v) || 0);
    const [x, y] = magnetOffset(mouseX - (rect.left - ox + rect.width / 2), mouseY - (rect.top - oy + rect.height / 2));
    magnet.style.translate = `${x}px ${y}px`;
  };

  /** Point the cursor at whatever is under the pointer. */
  const aimAt = (el: Element | null) => {
    const text = !!el?.closest(TEXT_SELECTOR);
    if (text !== textMode) {
      textMode = text;
      arrow.classList.toggle("is-text", text);
      placeArrow();
    }
    const next = text ? null : (el?.closest<HTMLElement>(INTERACTIVE_SELECTOR) ?? null);
    if (next === target) return;
    if (magnet) release(magnet);
    magnet = null;
    target = next;
    hugging = false;
    if (next) {
      const { width, height } = next.getBoundingClientRect();
      hugging = hugs(width, height);
      if (magnetic(width, height) && getComputedStyle(next).translate === "none") magnet = next;
    }
    frame.classList.toggle("is-hug", !!next && hugging);
    frame.classList.toggle("is-halo", !!next && !hugging);
    wake();
  };

  // The arrow's tip and the text bar's middle sit on the pointer.
  const placeArrow = () => {
    const [hx, hy] = textMode ? [12, 12] : [3, 2];
    arrow.style.transform = `translate3d(${mouseX - hx}px, ${mouseY - hy}px, 0)`;
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mouseX = e.clientX;
    mouseY = e.clientY;
    moved = true;
    placeArrow();
    if (!visible) {
      visible = true;
      frame.style.opacity = "";
      arrow.style.opacity = "1";
    }
    // Under pointer capture `e.target` is the capturing element: while a
    // button is held the hit test is left to the post-frame sample.
    if (!e.buttons) aimAt(e.target as Element | null);
    lean();
    wake();
  };

  const onLeave = () => {
    visible = false;
    frame.style.opacity = "0";
    arrow.style.opacity = "0";
    aimAt(null);
  };
  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    frame.classList.add("is-down");
    arrow.classList.add("is-down");
  };
  const onUp = () => {
    frame.classList.remove("is-down");
    arrow.classList.remove("is-down");
  };

  // Re-sample a few times a second, AFTER the frame and only after the
  // pointer or the page moved: a scroll carries other elements and other
  // fills under a still pointer. Inside rAF the hit test forced a style and
  // layout pass while the hero's animations had just dirtied it (2026-10-12).
  const SAMPLE_MS = 100;
  let lastSample = -Infinity;
  let moved = true;
  let sampleQueued = false;
  const sample = () => {
    sampleQueued = false;
    if (!visible) return;
    aimAt(document.elementFromPoint(mouseX, mouseY));
    const under = fillUnderPointer();
    const next = under ? isDark(under) : false;
    if (next !== onDark) {
      onDark = next;
      frame.classList.toggle("is-on-dark", next);
      arrow.classList.toggle("is-on-dark", next);
    }
  };

  let raf = 0;
  const loop = (now: number) => {
    if (target && !target.isConnected) aimAt(null);
    let goal: typeof box;
    if (target && hugging) {
      const rect = target.getBoundingClientRect();
      const h = rect.height + PAD * 2;
      const radius = Number.parseFloat(getComputedStyle(target).borderTopLeftRadius) || 0;
      goal = { x: rect.left - PAD, y: rect.top - PAD, w: rect.width + PAD * 2, h, r: Math.min(radius + PAD, h / 2) };
    } else if (target) {
      goal = { x: mouseX - HALO / 2, y: mouseY - HALO / 2, w: HALO, h: HALO, r: HALO / 2 };
    } else {
      goal = { x: mouseX, y: mouseY, w: 0, h: 0, r: 0 };
    }
    let settled = true;
    for (const key of ["x", "y", "w", "h", "r"] as const) {
      const gap = goal[key] - box[key];
      if (Math.abs(gap) > SETTLED) settled = false;
      box[key] += gap * EASE;
    }
    frame.style.transform = `translate3d(${box.x}px, ${box.y}px, 0)`;
    frame.style.width = `${box.w}px`;
    frame.style.height = `${box.h}px`;
    frame.style.borderRadius = `${box.r}px`;

    if (visible && moved && !sampleQueued && now - lastSample >= SAMPLE_MS) {
      lastSample = now;
      moved = false;
      sampleQueued = true;
      window.setTimeout(sample, 0);
    }

    // Park once the frame has arrived; a move or a scroll wakes it.
    if (settled && !sampleQueued) {
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(loop);
  };
  const wake = () => {
    if (!raf) raf = requestAnimationFrame(loop);
  };
  wake();

  const onScroll = () => {
    moved = true;
    wake();
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("mouseleave", onLeave);
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", onUp, { passive: true });
  window.addEventListener("pointercancel", onUp, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    root.removeAttribute(CURSOR_ABSORB_ATTR);
    if (magnet) release(magnet);
    topLayerWatch.disconnect();
    document.removeEventListener("toggle", onToggle, true);
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("mouseleave", onLeave);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    window.removeEventListener("scroll", onScroll);
  };
}
