/**
 * The process scenes (`sections/Process.astro`): arms them while the row is
 * off screen, then plays each once as its step scrolls into view. Nothing
 * under less motion: the markup is the finished picture.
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

/** Wires every `[data-process]` section on the page. */
export function initProcessShow(): void {
  for (const section of document.querySelectorAll<HTMLElement>("[data-process]")) {
    if (lessMotion()) break;
    const list = section.querySelector<HTMLElement>(".process-steps");
    if (!list) continue;
    const scenes = [...list.querySelectorAll<HTMLElement>("[data-process-scene]")];
    const box = list.getBoundingClientRect();
    // Only ever reset what is off screen: nothing visible jumps back.
    if (!(box.bottom <= 0 || box.top >= window.innerHeight)) continue;
    for (const scene of scenes) scene.dataset.scene = "armed";

    // Scenes that come into view together follow one another.
    const observer = new IntersectionObserver(
      (entries) => {
        const arriving = scenes.filter((scene) => entries.some((entry) => entry.isIntersecting && entry.target === scene));
        arriving.forEach((scene, order) => {
          observer.unobserve(scene);
          playScene(scene, order * SCENE_STEP_MS);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const scene of scenes) observer.observe(scene);
  }
}
