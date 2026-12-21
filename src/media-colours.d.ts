declare module "virtual:media-colours" {
  /** Public URL → average colour `#rrggbb`. See scripts/media-colours.mjs. */
  const colours: Record<string, string>;
  export default colours;
}
