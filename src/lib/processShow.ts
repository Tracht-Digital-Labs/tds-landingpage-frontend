/**
 * The process show (`sections/Process.astro`, styles in `styles/process/`):
 * arms the scenes and the time strip while the row is off screen, then plays
 * them, held to the scroll on a wide screen under a mouse and step by step as
 * they scroll into view elsewhere. Nothing under less motion: the markup is
 * the finished picture.
 */
import { lessMotion } from "./a11yPrefs";

/* The scenes (`ui/ProcessScene.astro`). Their markup is the finished picture;
   `data-scene` adds the motion. `armed` holds the first frame and is only ever
   written while the row is off screen, so nothing visible is reset. `play`
   runs once, the cards one after another; afterwards the attribute goes and
   the picture stays as it is. */
const SCENE_STEP_MS = 420;
const SCENE_LONGEST_MS = 2700;
const playScene = (scene: HTMLElement, delay = 0) => {
  if (lessMotion()) return;
  window.clearTimeout(Number(scene.dataset.sceneTimer ?? 0));
  scene.style.setProperty("--ps-delay", `${delay}ms`);
  if (scene.dataset.scene !== "armed") {
    scene.dataset.scene = "armed";
    void scene.getBoundingClientRect();
  }
  scene.dataset.scene = "play";
  scene.dataset.sceneTimer = String(
    window.setTimeout(() => {
      delete scene.dataset.scene;
      delete scene.dataset.sceneTimer;
      scene.style.removeProperty("--ps-delay");
    }, delay + SCENE_LONGEST_MS),
  );
};

/** Wide, tall and under a mouse: the card fits the screen with its lines
    folded away, so the section can hold still while the scroll plays it. */
const PIN_QUERY = "(min-width: 72rem) and (min-height: 46rem) and (hover: hover) and (pointer: fine)";
/** Where in the held scroll (0 to 1) the last step has been held. */
const PLAY_SPAN = 0.92;
/** The share of a step's stretch of scroll spent filling its line; it holds for the rest. */
const WIPE = 0.4;

/** Wires every `[data-process]` section on the page. */
export function initProcessShow(): void {
  for (const section of document.querySelectorAll<HTMLElement>("[data-process]")) {
    if (lessMotion()) break;
    const list = section.querySelector<HTMLElement>(".process-steps");
    const track = section.querySelector<HTMLElement>("[data-process-track]");
    const strip = section.querySelector<HTMLElement>("[data-process-strip]");
    if (!list || !track || !strip) continue;
    const steps = [...list.querySelectorAll<HTMLElement>(".process-step")];
    const scenes = [...list.querySelectorAll<HTMLElement>("[data-process-scene]")];
    const nodes = [...strip.querySelectorAll<HTMLElement>(".process-strip__node")];
    const box = list.getBoundingClientRect();
    // Only ever reset what is off screen: nothing visible jumps back.
    if (!(box.bottom <= 0 || box.top >= window.innerHeight)) continue;
    for (const scene of scenes) scene.dataset.scene = "armed";
    section.setAttribute("data-show", "");
    for (const node of nodes) delete node.dataset.on;
    strip.style.setProperty("--process-progress", "0");

    const shown = new Set<number>();
    /** Shows step `index`: its node, its scene. Once per step. */
    const show = (index: number, delay = 0) => {
      if (shown.has(index)) return;
      shown.add(index);
      nodes[index]?.style.setProperty("transition-delay", `${delay}ms`);
      nodes[index]?.style.setProperty("--step-delay", `${delay}ms`);
      nodes[index]?.setAttribute("data-on", "");
      steps[index]?.style.setProperty("--step-delay", `${delay}ms`);
      steps[index]?.setAttribute("data-shown", "");
      const scene = scenes[index];
      if (scene) playScene(scene, delay);
    };
    const finish = () => {
      steps.forEach((step, index) => {
        show(index);
        step.style.setProperty("--wipe", "0");
        step.removeAttribute("data-current");
      });
      strip.style.setProperty("--process-progress", "1");
      section.setAttribute("data-done", "");
    };

    const pin = window.matchMedia(PIN_QUERY);
    if (pin.matches) {
      // Every step's line waits empty before the section is held.
      for (const step of steps) step.style.setProperty("--wipe", "1");
      section.setAttribute("data-pin", "");
      let frame = 0;
      let doneTimer = 0;
      // Measured in the scroll event, written in the next frame (motion.md).
      const onScroll = () => {
        const room = track.offsetHeight - (track.firstElementChild as HTMLElement).offsetHeight;
        const top = track.getBoundingClientRect().top;
        const clearance = parseFloat(getComputedStyle(track.firstElementChild as HTMLElement).top) || 0;
        const progress = Math.min(1, Math.max(0, (clearance - top) / Math.max(room, 1)));
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          // 0 to the number of steps: step i owns [i, i + 1), its line
          // filling over its first WIPE and held for the rest.
          const play = Math.min(1, progress / PLAY_SPAN) * steps.length;
          let current = -1;
          steps.forEach((step, index) => {
            const wiped = Math.min(1, Math.max(0, (play - index) / WIPE));
            step.style.setProperty("--wipe", (1 - wiped).toFixed(3));
            if (wiped >= 1) {
              show(index);
              if (play < index + 1) current = index;
            }
          });
          steps.forEach((step, index) => step.toggleAttribute("data-current", index === current));
          strip.style.setProperty(
            "--process-progress",
            String(Math.min(1, Math.max(0, (play - WIPE) / (steps.length - 1)))),
          );
          // The call to action once the last step has been held.
          window.clearTimeout(doneTimer);
          if (play >= steps.length && !section.hasAttribute("data-done")) {
            doneTimer = window.setTimeout(finish, 240);
          }
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      // A screen that stops fitting lets go: the end state, at once.
      pin.addEventListener("change", () => {
        window.removeEventListener("scroll", onScroll);
        section.removeAttribute("data-pin");
        finish();
      }, { once: true });
      onScroll();
      continue;
    }

    // Not held: each step wipes in as it scrolls into view; steps that come
    // into view together follow one another.
    section.setAttribute("data-done", "");
    const observer = new IntersectionObserver(
      (entries) => {
        const arriving = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => steps.indexOf(entry.target as HTMLElement))
          .sort((a, b) => a - b);
        arriving.forEach((index, order) => {
          observer.unobserve(steps[index]!);
          show(index, order * SCENE_STEP_MS);
        });
        strip.style.setProperty("--process-fill-ms", `${SCENE_STEP_MS * 2}ms`);
        const last = Math.max(-1, ...shown);
        strip.style.setProperty("--process-progress", String(Math.max(0, last) / (steps.length - 1)));
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    for (const step of steps) observer.observe(step);
  }
}
