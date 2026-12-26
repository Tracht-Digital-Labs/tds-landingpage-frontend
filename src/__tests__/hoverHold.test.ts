import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

/**
 * A control that lifts on hover holds its resting area (tds-shared
 * `base/hover-hold.css`), or it loses the pointer at its edge and flickers.
 */
describe("hover hold", () => {
  it("marks every control that lifts on its own hover", () => {
    const marked: Array<[string, string]> = [
      ["components/sections/Hero.astro", "hero-cta--primary tds-hover-hold"],
      ["components/sections/Hero.astro", "hero-cta--wide tds-hover-hold"],
      ["components/sections/Hero.astro", "hero-cta--phone tds-hover-hold"],
      ["components/sections/Contact.astro", 'class="contact-way tds-hover-hold"'],
      ["components/sections/FAQ.astro", 'class="faq-cta tds-hover-hold"'],
      ["components/ui/FaqAccordion.astro", 'class="faq-summary tds-hover-hold"'],
      ["components/ui/FirstCall.astro", 'class="first-call__cta tds-hover-hold"'],
      ["components/ui/SocialLinks.astro", 'class="social-link tds-hover-hold"'],
      ["components/BusinessCardPage.astro", 'class="bento__tile bento__tile--save tds-hover-hold"'],
      ["components/islands/finder/FinderOption.tsx", "finder__option tds-hover-hold"],
      ["components/islands/contact/StepperActions.tsx", "tds-hover-hold submit-button"],
    ];
    for (const [file, mark] of marked) expect(read(file), file).toContain(mark);
  });

  it("lets no CTA clip its hold: the arrival sweep clips itself in its own track", () => {
    const motion = read("styles/global/motion-ux.css");
    const cta = motion.match(/:where\(\[data-cta\]\) \{[^}]*\}/)?.[0] ?? "";
    expect(cta).not.toContain("overflow");
    expect(motion).toMatch(/\.cta-shine-track \{[^}]*overflow: hidden/);
    expect(read("lib/motion/cta.ts")).toContain('track.className = "cta-shine-track"');
  });

  it("lifts a card that clips its picture from its slot, which stays put", () => {
    const shadows = read("styles/global/shadows.css");
    for (const slot of ["post-card-slot", "credential-card-slot", "reference-card-slot"]) {
      expect(shadows).toContain(`.${slot}:hover > `);
    }
    expect(read("components/ui/HeroCarousel.astro")).toContain('.hero-carousel__card[data-depth="0"]:hover .hero-carousel__link');
  });
});
