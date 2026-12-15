/**
 * Single source of truth for SEO / structured-data identity.
 *
 * The Organization, Person and WebSite JSON-LD helpers in
 * `~/lib/jsonld` read from this config — changing values here
 * propagates through every page.
 *
 * Street address, postal code, phone, VAT ID and social URLs are all
 * the real verified data (matches the Impressum).
 */
import { REGION_PLACES } from "./region";
/**
 * The public profile URLs, lifted out of `siteConfig` so that `socials` and
 * `founder.sameAs` cannot be two different answers to the same question.
 *
 * `founder.sameAs` was an empty array with a "populated post-launch" note on
 * it for long enough to become a small lie: the Person node fell back to
 * reading `socials` directly, and anything that trusted `founder.sameAs` — an
 * answer engine resolving the author of a page, for instance — was told the
 * person has no profiles anywhere.
 *
 * All profiles belong on both entities here, which is unusual and correct for
 * this business: it is a sole proprietorship, `legalName` IS "Julian Tracht",
 * so the person and the organisation are the same legal entity. `socials.test.ts`
 * holds the Organization's `sameAs` to the same list the page renders.
 *
 * WhatsApp is deliberately absent: a `wa.me` deep link is a messenger link,
 * not a profile, and `sameAs` means "the same entity, elsewhere".
 */
const PROFILES = {
  linkedin: "https://www.linkedin.com/in/julian-tracht/",
  // Julian's Xing profile (2026-12-14): the network German Mittelstand
  // recruiters and project brokers still search first.
  xing: "https://www.xing.com/profile/Julian_Tracht073797",
  github: "https://github.com/Tracht-Digital-Labs",
  freelancermap: "https://www.freelancermap.de/profil/fullstack-entwickler-und-projektmanager",
  // The Google Business Profile (2026-12-04). Julian's share link
  // (share.google/…) resolves to this Knowledge Graph id; the bare `kgmid`
  // search URL is the stable form, without the share link's tracking params.
  google: "https://www.google.com/search?kgmid=/g/11lzbmp0c2",
} as const;

export const siteConfig = {
  /** Brand name as it should appear in search results. */
  name: "Tracht Digital Solutions",
  shortName: "TDS",
  /** Production origin. Mirrors `astro.config.mjs#site`. */
  url: "https://tracht-digital.de",
  /** Sister origin where the journal lives. */
  blogUrl: "https://blog.tracht-digital.de",
  /** Julian Tracht's freelance portfolio. */
  freelanceUrl: "https://freelance.tracht-digital.de",
  /** The customer portal (tds-customer-frontend). */
  portalUrl: "https://app.tracht-digital.de",
  /** Primary content language. */
  defaultLocale: "de" as const,
  /**
   * Meta descriptions. Google renders roughly the first 155-160 characters and
   * truncates the rest, so both of these are kept under 160 — see
   * `seo.test.ts`, which fails the build if either grows past its budget.
   *
   * Both must keep the two keyword targets intact inside that budget: the exact
   * phrase "Digitalisierung für Unternehmen" (Germany-wide) and the local
   * signal "Schwarzenbek"/"Hamburg". Trim the service list before either of
   * those.
   */
  description: {
    // Since 2026-12-08: the website first, like the hero and the services
    // row, and the reader named (KMU); one fixed contact is the promise.
    //
    // No amount since 2026-11-11: the home page states no price (2026-11-02,
    // prices live in the shop), and a snippet must not promise what the page
    // it leads to does not show.
    de: "Webdesign, Website-Betreuung und Digitalisierung für Unternehmen und KMU, direkt vom Entwickler: Julian Tracht, mit Sitz in Schwarzenbek bei Hamburg.",
    en: "Web design, website care and digitalization for SMEs, straight from the developer: Julian Tracht, based in Schwarzenbek near Hamburg.",
  },
  /** Verified contact channel. Safe to publish in schema. */
  email: "kontakt@tracht-digital.de",
  /** The business line (landline, 2026-11-03). E.164-friendly formatting for schema. */
  telephone: "+49 4151 8788264",
  /** Julian's mobile: WhatsApp and emergencies. */
  mobile: "+49 178 8224022",
  /** Legal entity behind the brand. */
  legalName: "Julian Tracht",
  /** USt-IdNr. gemäß § 27a UStG — verified, matches the Impressum. */
  vatID: "DE450639725",
  /** Self-employed since this year (the business's founding). Shown under "Wieso ich?". */
  foundingYear: 2024,
  founder: {
    name: "Julian Tracht",
    /** Programming since this year; the page shows the years computed from it. */
    codingSince: 2018,
    // Websites first, like the site since 2026-09-15. Shown on the business
    // card and in the vCard as well.
    jobTitle: "Webentwickler & Digitalisierungsberater",
    /** The same title per page language, for what a visitor reads (business card, "Wieso ich?"). */
    jobTitles: {
      de: "Webentwickler & Digitalisierungsberater",
      en: "Web developer & digitalisation consultant",
    },
    /**
     * The title the freelance portfolio shows (its `profile.role`). Both
     * sites publish one Person node, so its `jobTitle` lists both titles,
     * this site's first, instead of two nodes that contradict each other.
     */
    portfolioJobTitle: "Fullstack-Entwickler & Projektmanagement",
    /**
     * The profiles `socials` renders (see `PROFILES` above), plus Julian's
     * personal GitHub account: it belongs to the person only, and the
     * freelance portfolio's Person node lists it as well.
     */
    sameAs: [...Object.values(PROFILES), "https://github.com/jtracht"] as string[],
  },
  /** Verified business address (matches the Impressum). */
  address: {
    streetAddress: "Elbinger Straße 19",
    postalCode: "21493",
    addressLocality: "Schwarzenbek",
    addressRegion: "Schleswig-Holstein",
    addressCountry: "DE",
  },
  /** Approximate coordinates of the business address (Elbinger Straße 19,
   * 21493 Schwarzenbek) — completes the LocalBusiness signal in schema. */
  geo: { latitude: 53.504, longitude: 10.48 },
  /** Service-area for ProfessionalService schema: the towns of the region
   * page (`REGION_PLACES`, one list), then the wider areas served. */
  areaServed: [...REGION_PLACES, "Kreis Herzogtum Lauenburg", "Hamburg", "Norddeutschland", "Deutschland"],
  /**
   * Topics for schema `knowsAbout` — the keyword set the site targets, in the
   * words people search with. Every system named here has a page of its own
   * (`lib/platforms.ts`); a topic without one would be a claim the site does
   * not back up.
   */
  knowsAbout: [
    "Digitalisierung für Unternehmen",
    "Website erstellen",
    "Webdesign",
    "Webentwicklung",
    "Onlineshop erstellen",
    "Website-Wartung",
    "WordPress",
    "WooCommerce",
    "Shopware 6",
    "TYPO3",
    "Onlineshop für lokale Geschäfte",
    "Google Ads",
    "Suchmaschinenwerbung",
    "Suchmaschinenoptimierung",
    // The Webauftritt page names this as something it takes care of, and the
    // FAQ answers what it is — so the claim is backed by a page, which is the
    // rule this list keeps.
    "Sichtbarkeit in KI-Antworten",
    "Lokale Sichtbarkeit",
    "Prozessautomatisierung",
    "Individualsoftware",
    "Schnittstellen",
    "IT-Beratung",
  ],
  /** Public social URLs — surface in JSON-LD `sameAs` and the
   * Contact aside. WhatsApp is a `wa.me` deep link to the
   * `contact.info.phone` number; it is intentionally not in
   * JSON-LD `sameAs` (which expects social-profile URLs, not
   * messenger links). */
  socials: { ...PROFILES } as {
    linkedin?: string;
    xing?: string;
    github?: string;
    freelancermap?: string;
    google?: string;
    whatsapp?: string;
  },
  /** Default OG image (1200×630), generated at /og/default.png. */
  defaultOgImage: "/og/default.png",
} as const;

export type SiteConfig = typeof siteConfig;
