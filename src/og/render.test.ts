import { describe, expect, it } from "vitest";
import { renderDefaultOgSvg, renderPageOgSvg } from "./render";

/** Every glyph satori draws is a <path d="M x y …">; this reads their y. */
function glyphTops(svg: string): number[] {
  return [...svg.matchAll(/<path[^>]*\sd="M\s*[\d.]+[\s,]+([\d.]+)/g)].map((m) => Number(m[1]));
}

/** The footer sits in the bottom band; before boxSizing it was pushed past 630. */
function expectFooterInside(svg: string) {
  const tops = glyphTops(svg);
  expect(tops.some((y) => y > 500 && y < 630)).toBe(true);
  expect(tops.every((y) => y <= 630)).toBe(true);
}

describe("the OG cards draw their footer row inside 630px (satori 0.66 is content-box by default)", () => {
  it("default card", async () => {
    expectFooterInside(await renderDefaultOgSvg());
  });

  it("page card", async () => {
    expectFooterInside(await renderPageOgSvg({ eyebrow: "Plattformen", title: "WooCommerce-Shops betreuen und erweitern" }));
  });
});
