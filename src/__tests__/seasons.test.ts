import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const read = (...parts: string[]) => readFileSync(join(SRC, ...parts), "utf8").replace(/\r\n/g, "\n");
const SHARED = "@tracht-digital-labs/tds-shared/seasons";

describe("holiday seasons (tds-shared seasons, the figures local)", () => {
  const layout = read("layouts", "Layout.astro");
  const hero = read("components", "sections", "Hero.astro");

  it("decides the season in the browser before the first paint, never on bare pages", () => {
    expect(layout).toContain(`from "${SHARED}"`);
    expect(layout).toContain("{!bare && <script is:inline set:html={seasonBootScript()} />}");
    expect(layout.indexOf("seasonBootScript()")).toBeLessThan(layout.indexOf("</head>"));
    expect(layout).toContain("{!bare && <Fragment set:html={seasonSceneMarkup()} />}");
    expect(layout).toMatch(/!bare && \(\s*<script>[\s\S]*?mountSeasonEggs\(\);[\s\S]*?mountSeasonPress\(\{ also: "\.hero-cta[^"]*" \}\);/);
  });

  it("keeps the fireworks from behind a phone's text, and from standing still behind any", () => {
    const css = read("styles", "global", "season-header.css");
    expect(css).toMatch(/max-width: 47\.99rem\)[\s\S]*?--local \.tds-season-scene__p:nth-child\(-n \+ 7\)[\s\S]*?display: none/);
    expect(css).toMatch(/\[data-a11y-motion\] \.tds-season-scene \.tds-season-scene__p:nth-child\(-n \+ 7\) \{\s*display: none/);
    expect(css).toMatch(/prefers-reduced-motion: reduce\)[\s\S]*?:nth-child\(-n \+ 7\) \{\s*display: none/);
  });

  it("gives the hero its own scene with the sky visitor, the figures, and no greeting in the H1", () => {
    expect(hero).toContain("seasonSceneMarkup({ local: true, sky: true })");
    // First in the hero: the carousel and every word paint over it.
    expect(hero.indexOf("seasonSceneMarkup(")).toBeLessThan(hero.indexOf("<HeroCarousel"));
    // The figures in front of the carousel, the words in front of them.
    expect(hero.indexOf("<SeasonGround />")).toBeGreaterThan(hero.indexOf("<HeroCarousel"));
    expect(hero.indexOf("<SeasonGround />")).toBeLessThan(hero.indexOf('<div class="hero-body'));
    const h1 = hero.slice(hero.indexOf("<h1"), hero.indexOf("</h1>"));
    // The wish stands by the logo only (2026-12-22, asked for).
    expect(h1).not.toContain("seasonGreeting");
  });

  it("has the logo wish the season beside it, on the logo's plate", () => {
    const header = read("components", "Header.astro");
    const island = header.slice(header.indexOf('<div class="site-island site-island--brand">'));
    expect(island.indexOf("seasonWishMarkup(lang)")).toBeGreaterThan(island.indexOf("</a>"));
    expect(island.indexOf("seasonWishMarkup(lang)")).toBeLessThan(island.indexOf("</div>"));
  });

  it("hides the wish on phones on every page, not only where the figures are", () => {
    const placement = read("styles", "global", "season-header.css");
    expect(placement).toMatch(/@media \(max-width: 39\.99rem\) \{\s*html\[data-season\] \.site-island--brand \.tds-season-wish \{\s*display: none;/);
    expect(read("styles", "global.css")).toContain('@import "./global/season-header.css";');
    expect(read("styles", "seasons.css")).not.toContain("tds-season-wish");
  });

  it("puts the hat on the logo and the season on the footer's edge", () => {
    expect(read("components", "Header.astro")).toMatch(/id="logo-link"[\s\S]*tds-season-hat-host[\s\S]*seasonHatMarkup\(\)/);
    expect(read("components", "Footer.astro")).toMatch(/tds-season-edge-host[\s\S]*seasonEdgeMarkup\(\)/);
  });

  it("keeps only the figures local, on the shared hit box and hop", () => {
    const ground = read("components", "ui", "SeasonGround.astro");
    expect(ground).not.toContain("sg-hit");
    expect(ground.match(/tds-season-hops/g)?.length).toBeGreaterThanOrEqual(5);
    const css = read("styles", "seasons.css");
    expect(css).not.toMatch(/\.season-(scene|hat|edge|sky|headline)\b/);
    expect(read("styles", "global.css")).toContain('@import "@tracht-digital-labs/tds-shared/styles/seasons.css";');
  });
});
