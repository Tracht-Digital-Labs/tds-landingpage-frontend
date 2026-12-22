/**
 * New Year: rockets climb; a click lights one and it bursts into a firework.
 * A rocket that reaches the top is gone. With calm motion they stand at
 * different heights and wait.
 */
import { spot, targetButton, type Game } from "./types";

const ROCKET =
  '<svg viewBox="0 0 24 56" aria-hidden="true"><path d="M12 2c6 6 8 14 8 24H4C4 16 6 8 12 2Z" fill="#e9b455"/><path d="M4 26h16v10H4Z" fill="#c8102e"/><path d="M4 36l-3 8h6Zm16 0 3 8h-6Z" fill="#c99a3c"/><path d="M12 36v18" stroke="#8a6a2a" stroke-width="2"/></svg>';
const CLIMB_MS = 3600;
const EVERY_MS = 1100;
const AT_ONCE = 3;
const SPARKS = 12;

export const newyear: Game = ({ stage, calm, target, hit, random }) => {
  const sky = document.createElement("div");
  sky.className = "event-sky";
  stage.append(sky);
  let timer = 0;

  const burst = (x: number, y: number) => {
    const firework = document.createElement("span");
    firework.className = "event-firework";
    firework.style.left = `${x}px`;
    firework.style.top = `${y}px`;
    for (let i = 0; i < SPARKS; i++) {
      const spark = document.createElement("i");
      spark.style.setProperty("--a", `${(360 / SPARKS) * i}deg`);
      spark.style.setProperty("--c", ["#e9b455", "#f28aa8", "#ffffff", "#8fd3ff"][i % 4]!);
      firework.append(spark);
    }
    sky.append(firework);
    window.setTimeout(() => firework.remove(), 900);
  };

  const launch = (height?: number) => {
    const rocket = targetButton(target, ROCKET, "event-rocket");
    rocket.style.left = `${spot(random, 6, 90)}%`;
    rocket.style.top = height === undefined ? "100%" : `${height}%`;
    const climb = calm
      ? null
      : rocket.animate([{ translate: "0 0" }, { translate: `0 calc(-1 * (${sky.clientHeight}px + 4rem))` }], {
          duration: CLIMB_MS * (0.85 + random() * 0.3),
          easing: "cubic-bezier(.3,.1,.6,1)",
        });
    climb?.finished.then(() => rocket.remove()).catch(() => {});
    rocket.addEventListener("click", () => {
      const box = sky.getBoundingClientRect();
      const rect = rocket.getBoundingClientRect();
      climb?.cancel();
      rocket.remove();
      burst(rect.left + rect.width / 2 - box.left, rect.top - box.top);
      hit();
      if (calm) launch(spot(random, 20, 70));
    });
    sky.append(rocket);
  };

  if (calm) {
    for (let i = 0; i < AT_ONCE; i++) launch(spot(random, 20, 70));
  } else {
    launch();
    timer = window.setInterval(() => {
      if (sky.querySelectorAll(".event-rocket").length < AT_ONCE) launch();
    }, EVERY_MS);
  }
  return () => {
    clearInterval(timer);
    sky.remove();
  };
};
