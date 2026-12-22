/**
 * Easter: eggs hidden in the meadow, half behind tufts of grass. Each find
 * hops into the basket (the progress row). Nothing runs away.
 */
import { column, spot, targetButton, type Game } from "./types";

const EGG_COLOURS = ["#f6b8c8", "#b9d8f2", "#f7df8a", "#bfe3b4", "#d9c4f2", "#ffc9a3"];

const egg = (fill: string, band: string) =>
  `<svg viewBox="0 0 40 50" aria-hidden="true"><path d="M20 2C9 2 3 20 3 31a17 17 0 0 0 34 0C37 20 31 2 20 2Z" fill="${fill}"/><path d="M4 28c6 4 10-4 16 0s10-4 16 0" fill="none" stroke="${band}" stroke-width="3" stroke-linecap="round"/></svg>`;

const TUFT =
  '<svg viewBox="0 0 80 40" aria-hidden="true"><path d="M0 40C8 22 10 8 14 2c2 14 4 22 10 30C26 18 30 8 36 0c0 16 2 26 8 34 2-12 8-22 14-28-2 14 0 24 4 30 4-8 10-14 18-18-6 10-8 18-8 22Z" fill="#5f8f45"/></svg>';

export const easter: Game = ({ stage, target, total, hit, random }) => {
  const meadow = document.createElement("div");
  meadow.className = "event-meadow";
  for (let i = 0; i < total; i++) {
    // One egg per column, all in the meadow (below the horizon at 55 %).
    const x = column(random, i, total);
    const y = spot(random, 62, 88);
    const button = targetButton(target, egg(EGG_COLOURS[i % EGG_COLOURS.length]!, "#fff"), "event-egg");
    button.style.left = `${x}%`;
    button.style.top = `${y}%`;
    const tuft = document.createElement("span");
    tuft.className = "event-tuft";
    tuft.innerHTML = TUFT;
    tuft.style.left = `${x - 3 + random() * 2}%`;
    tuft.style.top = `${y + 4}%`;
    button.addEventListener("click", () => {
      button.disabled = true;
      button.dataset.found = "";
      hit();
    });
    meadow.append(button, tuft);
  }
  // Tufts with nothing behind them, so not every tuft gives an egg away.
  for (let i = 0; i < total; i++) {
    const tuft = document.createElement("span");
    tuft.className = "event-tuft";
    tuft.innerHTML = TUFT;
    tuft.style.left = `${column(random, i, total)}%`;
    tuft.style.top = `${spot(random, 64, 94)}%`;
    meadow.append(tuft);
  }
  stage.append(meadow);
  return () => meadow.remove();
};
