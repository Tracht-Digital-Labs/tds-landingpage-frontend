/**
 * Halloween: a patch of pumpkins; some hide sweets, the others a bat. Each
 * pumpkin opens once. Finding every sweet wins; a bat costs nothing.
 */
import { targetButton, type Game } from "./types";

const PUMPKIN =
  '<svg viewBox="0 0 60 56" aria-hidden="true"><g class="event-lid"><path d="M28 4c2-3 6-4 8-2-3 1-4 4-4 8h-4Z" fill="#5f8f45"/><path d="M8 18c4-8 40-8 44 0Z" fill="#c4561a"/></g><ellipse cx="30" cy="34" rx="27" ry="20" fill="#d9661f"/><path d="M30 14v40M16 16c-6 10-6 26 0 36M44 16c6 10 6 26 0 36" fill="none" stroke="#b34d14" stroke-width="2"/></svg>';
const SWEET =
  '<svg class="event-find" viewBox="0 0 48 24" aria-hidden="true"><path d="M2 4l10 8-10 8Zm44 0-10 8 10 8Z" fill="#ff9a3c"/><ellipse cx="24" cy="12" rx="13" ry="9" fill="#e83f6f"/><path d="M16 9c4 3 12 3 16 0" stroke="#fff" stroke-width="2" fill="none"/></svg>';
const BAT =
  '<svg class="event-find event-find--bat" viewBox="0 0 48 24" aria-hidden="true"><path d="M24 8c-3 0-4 3-4 3-4-6-10-8-18-6 5 2 6 6 6 9 3-2 7-1 9 2 1-3 4-4 7-4s6 1 7 4c2-3 6-4 9-2 0-3 1-7 6-9-8-2-14 0-18 6 0 0-1-3-4-3Z" fill="#2a2140"/></svg>';

export const halloween: Game = ({ stage, target, total, hit, random }) => {
  const patch = document.createElement("div");
  patch.className = "event-patch";
  const count = total * 3;
  const sweets = new Set<number>();
  while (sweets.size < total) sweets.add(Math.floor(random() * count));
  for (let i = 0; i < count; i++) {
    const button = targetButton(target, PUMPKIN, "event-pumpkin");
    button.addEventListener(
      "click",
      () => {
        button.disabled = true;
        button.dataset.open = "";
        button.insertAdjacentHTML("beforeend", sweets.has(i) ? SWEET : BAT);
        if (sweets.has(i)) hit();
      },
      { once: true },
    );
    patch.append(button);
  }
  stage.append(patch);
  return () => patch.remove();
};
