import { describe, expect, it } from "vitest";
import { avifSrcSet, imageHints } from "./imageCatalog";
import { serviceDefinitions } from "./services";

describe("avifSrcSet", () => {
  it("mirrors every WebP candidate of a service tile, width for width", () => {
    const images = serviceDefinitions.flatMap((service) => (service.image ? [service.image] : []));
    expect(images.length).toBe(serviceDefinitions.length);
    for (const image of images) {
      const webp = imageHints(image, "de")?.srcSet ?? "";
      const avif = avifSrcSet(image, "de") ?? "";
      expect(avif, image).not.toBe("");
      const widths = (set: string) => set.split(",").map((c) => c.trim().split(/\s+/)[1]);
      expect(widths(avif)).toEqual(widths(webp));
      for (const candidate of avif.split(",")) {
        expect(candidate.trim()).toMatch(/^\/images\/services\/[a-z0-9-]+\.avif\?v=[0-9a-f]{10} \d+w$/);
      }
    }
  });

  it("gives up rather than point at a twin that does not exist", () => {
    expect(avifSrcSet("/images/nope.webp", "de")).toBeUndefined();
  });
});
