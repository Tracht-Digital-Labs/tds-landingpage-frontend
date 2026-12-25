import type { Lang } from "~/lib/i18n";
import type { Spot } from "../spots";

/** One hidden thing: its spot and which variant it is (`-1`: a decoy that does not count). */
export interface Pick {
  spot: string;
  item: number;
}

export interface GameEnv {
  lang: Lang;
  /** The chip at the bottom left: throws start there, finds fly there. */
  chip: HTMLElement;
}

/** One season's game; the core (`../game.ts`) runs the rules, count and win. */
export interface SeasonGame {
  /** Where it may hide things. */
  pool: readonly Spot[];
  /** How many different targets it has (sentences, egg patterns …). */
  variants: number;
  /** Builds the target for a pick and puts it into its host. */
  build(host: HTMLElement, spot: Spot, pick: Pick, env: GameEnv): HTMLElement;
  /** Plays a hit; resolves when it is over and the target can go. */
  hit(target: HTMLElement, pick: Pick, env: GameEnv): Promise<void>;
}

/** A small hidden thing, a button so a keyboard finds it too. */
export function smallTarget(art: string, label: string, kind: string): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `season-object season-object--${kind}`;
  button.setAttribute("aria-label", label);
  button.style.setProperty("--tilt", `${Math.round(Math.random() * 40 - 20)}deg`);
  button.innerHTML = art;
  return button;
}
