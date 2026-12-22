/**
 * Christmas: presents peek out of the snow, one at a time, somewhere else
 * each time; a click throws a snowball. A present stays up 2.6 s; with calm
 * motion it waits until hit. A throw at nothing splats in the snow.
 */
import { spot, targetButton, type Game } from "./types";

const PRESENT =
  '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="18" width="38" height="27" rx="3" fill="#c8102e"/><rect x="3" y="12" width="42" height="9" rx="2" fill="#e23b4e"/><path d="M24 12v33" stroke="#f3d27a" stroke-width="5"/><path d="M24 12c-6-10-16-6-10 0Zm0 0c6-10 16-6 10 0Z" fill="none" stroke="#f3d27a" stroke-width="3"/></svg>';
const UP_MS = 2600;
const THROW_MS = 260;

export const christmas: Game = ({ stage, calm, target, hit, random }) => {
  const field = document.createElement("div");
  field.className = "event-snowfield";
  stage.append(field);
  let timer = 0;

  const throwAt = (x: number, y: number, then: () => void) => {
    const box = field.getBoundingClientRect();
    const ball = document.createElement("span");
    ball.className = "event-snowball";
    ball.style.left = `${x - box.left}px`;
    ball.style.top = `${y - box.top}px`;
    field.append(ball);
    if (calm) {
      then();
      window.setTimeout(() => ball.remove(), 400);
      return;
    }
    const from = { x: box.width / 2 - (x - box.left), y: box.height - (y - box.top) };
    ball
      .animate(
        [
          { translate: `${from.x}px ${from.y}px`, scale: "1.6" },
          { translate: "0 0", scale: "1" },
        ],
        { duration: THROW_MS, easing: "cubic-bezier(.2,.7,.4,1)" },
      )
      .finished.then(() => {
        then();
        ball.dataset.splat = "";
        window.setTimeout(() => ball.remove(), 500);
      })
      .catch(() => ball.remove());
  };

  const pop = () => {
    const present = targetButton(target, PRESENT, "event-present");
    present.style.left = `${spot(random, 8, 86)}%`;
    present.style.top = `${spot(random, 26, 66)}%`;
    present.addEventListener("click", (event) => {
      event.stopPropagation();
      clearTimeout(timer);
      present.disabled = true;
      const rect = present.getBoundingClientRect();
      throwAt(rect.left + rect.width / 2, rect.top + rect.height / 2, () => {
        present.dataset.hit = "";
        hit();
        window.setTimeout(() => {
          present.remove();
          pop();
        }, calm ? 0 : 420);
      });
    });
    field.append(present);
    if (!calm) {
      timer = window.setTimeout(() => {
        present.remove();
        pop();
      }, UP_MS);
    }
  };

  const miss = (event: MouseEvent) => {
    if (event.target === field) throwAt(event.clientX, event.clientY, () => {});
  };
  field.addEventListener("click", miss);
  pop();
  return () => {
    clearTimeout(timer);
    field.remove();
  };
};
