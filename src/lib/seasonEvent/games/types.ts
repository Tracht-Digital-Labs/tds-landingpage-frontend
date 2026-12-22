/** What a game gets from the event frame (`../mount.ts`). */
export interface GameContext {
  stage: HTMLElement;
  /** Reduced motion or the motion switch: nothing runs away or times out. */
  calm: boolean;
  /** Accessible name of one target. */
  target: string;
  /** How many hits or finds win. */
  total: number;
  /** One hit or find; the frame counts and declares the win. */
  hit(): void;
  random(): number;
}

/** Mounts a game into the stage; returns its cleanup. */
export type Game = (context: GameContext) => () => void;

/** A target: a real button, at least 2.75rem, with its picture inside. */
export function targetButton(label: string, svg: string, className: string): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `event-target ${className}`;
  button.setAttribute("aria-label", label);
  button.innerHTML = svg;
  return button;
}

/** A position in percent, inside the stage's safe area. */
export const spot = (random: () => number, min = 8, max = 92) => min + random() * (max - min);

/** The `index`-th of `count` even columns between min and max, at a random place inside it. */
export const column = (random: () => number, index: number, count: number, min = 6, max = 94) => {
  const width = (max - min) / count;
  return min + width * (index + 0.15 + random() * 0.7);
};
