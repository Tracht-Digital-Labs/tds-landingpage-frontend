import colours from "virtual:media-colours";

/**
 * The average colour of a republished picture, `#rrggbb`, measured at build
 * time (`scripts/media-colours.mjs`); `undefined` for a picture that was not
 * measured. Accepts the path with or without its `?v=` version.
 */
export function mediaColour(src: string): string | undefined {
  return colours[src.split("?")[0]!];
}
