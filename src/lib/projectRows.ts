/**
 * The project rows' entrance (`sections/ProjectReferences.astro`, styles in
 * `styles/projects.css`, 2026-12-22, asked for: picture and text alternating
 * with motion graphics). Rows that are off screen when the script runs wait
 * armed (`data-armed`) and play once as they scroll in; a row already on
 * screen is never reset. Nothing under less motion: the markup is the
 * finished picture.
 */
import { lessMotion } from "./a11yPrefs";

/** Wires every `[data-project-rows]` list on the page. */
export function initProjectRows(): void {
  if (lessMotion()) return;
  for (const list of document.querySelectorAll<HTMLElement>("[data-project-rows]")) {
    const rows = [...list.querySelectorAll<HTMLElement>(".project-row")].filter((row) => {
      const box = row.getBoundingClientRect();
      return box.bottom <= 0 || box.top >= window.innerHeight;
    });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          delete (entry.target as HTMLElement).dataset.armed;
        }
      },
      { rootMargin: "0px 0px -18% 0px" },
    );
    for (const row of rows) {
      row.dataset.armed = "";
      observer.observe(row);
    }
  }
}
