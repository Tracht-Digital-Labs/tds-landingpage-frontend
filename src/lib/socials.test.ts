import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { organizationSchema } from "./jsonld";
import { siteConfig } from "./seo";
import { socialLinks, whatsappHref } from "./socials";

const src = (path: string) => readFileSync(join(__dirname, "..", path), "utf8");

describe("social links", () => {
  it("give every destination ONE link on the home page (2026-11-13)", () => {
    // Profiles live in the footer, WhatsApp in the contact card. Both rows
    // used to carry all three, which doubled the external links and repeated
    // their anchor texts for every SEO checker.
    const footer = src("components/Footer.astro");
    expect(footer).toContain("<SocialLinks");
    expect(footer).toContain('socialLinks(contact.phone).filter((link) => link.id !== "whatsapp")');
    const contact = src("components/sections/Contact.astro");
    // Both rows are the one social component (2026-12-02), WhatsApp alone here.
    expect(contact).toContain("<SocialLinks links={messengers} />");
    expect(contact).toContain('.filter((link) => link.id === "whatsapp")');
    // The row holds WhatsApp alone, so its label names no profiles.
    expect(contact.match(/channelsLabel: "Messenger",/g)).toHaveLength(2);
    // No hand-written copy of a profile URL in either component.
    expect(contact).not.toContain("linkedin.com");
    expect(footer).not.toContain("linkedin.com");
  });

  it("use the same profile URLs as the JSON-LD sameAs", () => {
    const profiles = socialLinks(siteConfig.telephone)
      .filter((link) => link.id !== "whatsapp")
      .map((link) => link.href);
    const org = organizationSchema() as { sameAs?: string[] };
    for (const href of profiles) expect(org.sameAs).toContain(href);
  });

  it("list the Freelancermap profile as an absolute https URL (2026-11-30)", () => {
    // The badge Freelancermap hands out links relatively ("/profil/…"); on
    // this site that would resolve to a 404 on tracht-digital.de.
    const link = socialLinks(siteConfig.telephone).find((l) => l.id === "freelancermap");
    expect(link?.href).toBe("https://www.freelancermap.de/profil/fullstack-entwickler-und-projektmanager");
  });

  it("link WhatsApp as E.164 digits without the plus", () => {
    expect(whatsappHref("+49 178 8224022")).toBe("https://wa.me/491788224022");
  });

  it("name every icon-only link and open it safely", () => {
    const markup = src("components/ui/SocialLinks.astro");
    expect(markup).toContain("aria-label={link.label}");
    expect(markup).toContain('rel="noopener noreferrer"');
    expect(markup).toContain('aria-hidden="true"');
  });
});
