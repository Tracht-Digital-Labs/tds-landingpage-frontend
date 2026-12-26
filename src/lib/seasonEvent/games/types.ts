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

/** A game that hides things in the page; the core (`../game.ts`) runs the count, the hints and the win. */
export interface HuntGame {
  kind: "hunt";
  /** Where it may hide things. */
  pool: readonly Spot[];
  /** How many different targets it has (sentences, egg patterns …). */
  variants: number;
  /** Builds the target for a pick and puts it into its host. */
  build(host: HTMLElement, spot: Spot, pick: Pick, env: GameEnv): HTMLElement;
  /** Plays a hit; resolves when it is over and the target can go. */
  hit(target: HTMLElement, pick: Pick, env: GameEnv): Promise<void>;
}

export interface StageEnv {
  lang: Lang;
  /** The year the run is named after (New Year's Eve 2026 plays 2027). */
  year: number;
  /** Hits from before (a closed modal, a reload). */
  hits: number;
  /** Called once per hit; the core counts, stores and, at the last one, wins. */
  onHit(): void;
}

/** A game played inside the modal. */
export interface StageGame {
  kind: "stage";
  /** Builds the game into `stage`; returns the cleanup for when the modal closes. */
  mount(stage: HTMLElement, env: StageEnv): () => void;
}

export type SeasonGame = HuntGame | StageGame;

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
