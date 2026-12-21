import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { organizationSchema } from "./jsonld";
import { siteConfig } from "./seo";
import { socialLinks, whatsappHref } from "./socials";

const src = (path: string) => readFileSync(join(__dirname, "..", path), "utf8");

describe("social links", () => {
  it("show every profile and WhatsApp in the contact card, the profiles in the footer (2026-12-02)", () => {
    const footer = src("components/Footer.astro");
    expect(footer).toContain("<SocialLinks");
    expect(footer).toContain('socialLinks(contact.phone).filter((link) => link.id !== "whatsapp")');
    const contact = src("components/sections/Contact.astro");
    // The one social component, the full list here as tiles (2026-12-21).
    expect(contact).toContain("<SocialLinks links={socials} tiles />");
    expect(contact).toContain("const socials = socialLinks(contact.phone);");
    expect(contact).toContain('channelsLabel: "Profile und Messenger",');
    expect(socialLinks(siteConfig.telephone).map((l) => l.id)).toEqual(["linkedin", "xing", "github", "freelancermap", "google", "whatsapp"]);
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

  it("link the Google Business Profile by its stable Knowledge Graph id (2026-12-04)", () => {
    // Not the share.google short link: that is a redirect with tracking params.
    const link = socialLinks(siteConfig.telephone).find((l) => l.id === "google");
    expect(link?.href).toBe("https://www.google.com/search?kgmid=/g/11lzbmp0c2");
  });

  it("link WhatsApp as E.164 digits without the plus", () => {
    expect(whatsappHref("+49 178 8224022")).toBe("https://wa.me/491788224022");
  });

  it("name every icon-only link, say it opens a new tab and open it safely", () => {
    const markup = src("components/ui/SocialLinks.astro");
    expect(markup).toContain("aria-label={`${link.label} (${newTab})`}");
    expect(markup).toContain('rel="noopener noreferrer"');
    expect(markup).toContain('aria-hidden="true"');
  });
});
