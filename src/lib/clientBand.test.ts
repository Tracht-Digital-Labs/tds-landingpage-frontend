import { describe, expect, it } from "vitest";
import { clientBanners, repeatsPerHalf, BAND_MIN_PER_HALF } from "./clientBand";
import { referenceCases } from "./references";

describe("the client band", () => {
  it("shows every named customer and no anonymous one", () => {
    const named = referenceCases.filter((entry) => entry.disclosure === "named").map((entry) => entry.id);
    expect(clientBanners().map((banner) => banner.id)).toEqual(named);
  });

  it("reads the address without scheme or www", () => {
    for (const banner of clientBanners()) {
      expect(banner.host, banner.id).not.toMatch(/^https?:|^www\.|\/$/);
    }
  });

  it("fills each half of the loop with enough banners to be wider than the container", () => {
    for (const count of [1, 2, 3, 5, 8, 9]) {
      expect(repeatsPerHalf(count) * count, String(count)).toBeGreaterThanOrEqual(BAND_MIN_PER_HALF);
    }
    expect(repeatsPerHalf(0)).toBe(0);
  });
});
