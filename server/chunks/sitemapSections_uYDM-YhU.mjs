import { i as contentApiBase } from "./connection_BwUzuF1C.mjs";
import { a as memoisedOr, n as readContentJson } from "./siteKey_C-hXK7rn.mjs";
// src/lib/region.ts
var REGION_SLUG = {
	de: "/region",
	en: "/en/region"
};
/** When the page's text last changed: `dateModified`, the "Stand" line and the sitemap. */
var REGION_UPDATED_AT = "2026-12-03";
function regionHref(lang) {
	return REGION_SLUG[lang];
}
/** The places a reader looks for, in the order of the drive from Schwarzenbek. */
var REGION_PLACES = [
	"Schwarzenbek",
	"Geesthacht",
	"Lauenburg/Elbe",
	"Mölln",
	"Ratzeburg",
	"Reinbek",
	"Hamburg-Bergedorf",
	"Lüneburg"
];
/** The three areas the region page names, short enough for the hero's proof line. */
var REGION_AREAS = {
	de: [
		"Kreis Herzogtum Lauenburg",
		"Hamburg-Ost",
		"Lüneburg"
	],
	en: [
		"Kreis Herzogtum Lauenburg",
		"east Hamburg",
		"Lüneburg"
	]
};
/**
* The service area as one sentence a reader, a search engine and an assistant
* can read (2026-12-15): the map under the contact card is a picture. Built
* from `REGION_PLACES`, so the sentence, the region page and the JSON-LD
* `areaServed` name the same towns.
*/
function areaSentence(lang) {
	const places = [...REGION_PLACES];
	const last = places.pop();
	return lang === "de" ? `Vor Ort in ${places.join(", ")} und ${last}, remote in ganz Deutschland.` : `On site in ${places.join(", ")} and ${last}, remote across Germany.`;
}
var copy$1 = {
	de: {
		seoTitle: "IT und Websites für Betriebe in Schwarzenbek und Umgebung | Tracht Digital",
		headline: "IT und Websites für Betriebe",
		headlineAccent: "rund um Schwarzenbek",
		answer: "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek baue ich Websites, Kundenportale und digitale Abläufe für Betriebe im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg. Termine finden auf Wunsch bei Ihnen vor Ort statt, alles Weitere per Telefon und Video.",
		placesTitle: "Wo Termine vor Ort stattfinden",
		placesText: "Rund um Schwarzenbek, im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg, unter anderem in:",
		servicesTitle: "Was Betriebe hier beauftragen",
		stepsTitle: "So läuft es ab",
		steps: [
			"Sie schreiben über das Formular oder rufen an und nennen kurz, worum es geht.",
			"Wir sprechen bei Ihnen vor Ort, per Telefon oder per Video über Ziel, Umfang und Zeitplan.",
			"Sie bekommen ein Angebot mit Festpreis oder Budgetobergrenze und entscheiden in Ruhe."
		],
		faqTitle: "Fragen aus der Region",
		faq: [
			{
				q: "Kommen Sie für Termine zu uns in den Betrieb?",
				a: "Ja, im Kreis Herzogtum Lauenburg, in Hamburg-Ost und im Raum Lüneburg nach Absprache. Viele Abstimmungen laufen danach per Telefon oder Video."
			},
			{
				q: "Arbeiten Sie nur für Betriebe aus der Region?",
				a: "Nein. Projekte laufen auch bundesweit per Telefon und Video; in der Region sind Termine vor Ort einfach möglich."
			},
			{
				q: "Wo sitzt Tracht Digital Solutions?",
				a: "In Schwarzenbek im Kreis Herzogtum Lauenburg, Elbinger Straße 19, 21493 Schwarzenbek."
			}
		],
		ctaTitle: "Ein Vorhaben in Ihrem Betrieb besprechen",
		ctaButton: "Termin anfragen",
		backLabel: "Zurück zur Startseite",
		breadcrumb: "Region"
	},
	en: {
		seoTitle: "IT and Websites for Businesses near Schwarzenbek | Tracht Digital",
		headline: "IT and websites for businesses",
		headlineAccent: "around Schwarzenbek",
		answer: "At Tracht Digital Solutions, based in Schwarzenbek, I build websites, customer portals and digital workflows for businesses in Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area. Meetings take place at your premises if you like, everything else by phone and video.",
		placesTitle: "Where meetings take place on site",
		placesText: "Around Schwarzenbek, in Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area, among others in:",
		servicesTitle: "What businesses here commission",
		stepsTitle: "How it works",
		steps: [
			"You write through the form or call and say briefly what it is about.",
			"We talk at your premises, by phone or by video about the goal, scope and timeline.",
			"You receive a quote with a fixed price or a budget cap and decide in your own time."
		],
		faqTitle: "Questions from the region",
		faq: [
			{
				q: "Do you come to our premises for meetings?",
				a: "Yes, in Kreis Herzogtum Lauenburg, east Hamburg and the Lüneburg area by arrangement. Many follow-ups then happen by phone or video."
			},
			{
				q: "Do you only work for businesses in the region?",
				a: "No. Projects also run across Germany by phone and video; in the region, meetings on site are simply easy."
			},
			{
				q: "Where is Tracht Digital Solutions based?",
				a: "In Schwarzenbek in Kreis Herzogtum Lauenburg, Elbinger Straße 19, 21493 Schwarzenbek."
			}
		],
		ctaTitle: "Discuss a project at your business",
		ctaButton: "Request a meeting",
		backLabel: "Back to the home page",
		breadcrumb: "Region"
	}
};
function getRegionCopy(lang) {
	return copy$1[lang];
}
// src/lib/seo.ts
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
var PROFILES = {
	linkedin: "https://www.linkedin.com/in/julian-tracht/",
	xing: "https://www.xing.com/profile/Julian_Tracht073797",
	github: "https://github.com/Tracht-Digital-Labs",
	freelancermap: "https://www.freelancermap.de/profil/fullstack-entwickler-und-projektmanager",
	google: "https://www.google.com/search?kgmid=/g/11lzbmp0c2"
};
var siteConfig = {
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
	defaultLocale: "de",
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
		de: "Webdesign, Website-Betreuung und Digitalisierung für Unternehmen und KMU, direkt vom Entwickler: Julian Tracht, mit Sitz in Schwarzenbek bei Hamburg.",
		en: "Web design, website care and digitalization for SMEs, straight from the developer: Julian Tracht, based in Schwarzenbek near Hamburg."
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
		jobTitle: "Webentwickler & Digitalisierungsberater",
		/** The same title per page language, for what a visitor reads (business card, "Wieso ich?"). */
		jobTitles: {
			de: "Webentwickler & Digitalisierungsberater",
			en: "Web developer & digitalisation consultant"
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
		sameAs: [...Object.values(PROFILES), "https://github.com/jtracht"]
	},
	/** Verified business address (matches the Impressum). */
	address: {
		streetAddress: "Elbinger Straße 19",
		postalCode: "21493",
		addressLocality: "Schwarzenbek",
		addressRegion: "Schleswig-Holstein",
		addressCountry: "DE"
	},
	/** Approximate coordinates of the business address (Elbinger Straße 19,
	* 21493 Schwarzenbek) — completes the LocalBusiness signal in schema. */
	geo: {
		latitude: 53.504,
		longitude: 10.48
	},
	/** Service-area for ProfessionalService schema: the towns of the region
	* page (`REGION_PLACES`, one list), then the wider areas served. */
	areaServed: [
		...REGION_PLACES,
		"Kreis Herzogtum Lauenburg",
		"Hamburg",
		"Norddeutschland",
		"Deutschland"
	],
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
		"Sichtbarkeit in KI-Antworten",
		"Lokale Sichtbarkeit",
		"Prozessautomatisierung",
		"Individualsoftware",
		"Schnittstellen",
		"IT-Beratung"
	],
	/** Public social URLs — surface in JSON-LD `sameAs` and the
	* Contact aside. WhatsApp is a `wa.me` deep link to the
	* `contact.info.phone` number; it is intentionally not in
	* JSON-LD `sameAs` (which expects social-profile URLs, not
	* messenger links). */
	socials: { ...PROFILES },
	/** Default OG image (1200×630), generated at /og/default.png. */
	defaultOgImage: "/og/default.png"
};
// src/lib/businessCard.ts
/** Localized route segments. Both trees really serve these — see `sitemap.ts`. */
var BUSINESS_CARD_SLUG = {
	de: "/visitenkarte",
	en: "/en/business-card"
};
function businessCardHref(lang) {
	return BUSINESS_CARD_SLUG[lang];
}
/**
* Where the tile's screenshot lives, and the box it is drawn in.
*
* The ratio is `DEMO_PREVIEW`'s, imported rather than restated: the tile sits
* directly beside the demo cards in both places it appears, and a band even a
* few pixels off would be visible as a broken row.
*/
var BUSINESS_CARD_PREVIEW = "/images/business-card.webp";
/**
* Where each language's prerendered QR code is served from.
*
* It lives HERE, next to the other constants, and not beside the function
* that draws it — that separation is load-bearing. `businessCardQr.ts`
* imports the `qrcode` encoder at module scope, so a page reaching in there
* for a string drags the encoder into the server bundle with it. It did:
* Rolldown tree-shook the unused renderer but kept the module's side effects
* as a bare `import "qrcode";`, the package is a devDependency and not in
* the release tree, and both card pages answered 500 on the host. Only the
* two prerendered endpoints may import that module.
*/
var BUSINESS_CARD_QR_PATH = {
	de: "/visitenkarte-qr.svg",
	en: "/en/business-card-qr.svg"
};
/**
* The tile's words, in the language of the PAGE.
*
* Not CMS-editable, and that is a decision rather than an omission: this tile
* sits between reference cases whose copy comes from the committed catalog and
* demo cards whose copy comes from the demos themselves. Making the one tile
* in the middle editable would put a fourth source of truth on one shelf.
*/
var businessCardCopy = {
	de: {
		eyebrow: "Eigenes Projekt",
		kind: "Digitale Visitenkarte",
		title: "Digitale Visitenkarte",
		text: "Kontaktdaten zum Scannen statt Abtippen: die eigene Karte, gebaut wie die für Kunden.",
		cta: "Karte ansehen",
		previewAlt: "Vorschau der digitalen Visitenkarte von Julian Tracht"
	},
	en: {
		eyebrow: "Own project",
		kind: "Digital business card",
		title: "Digital business card",
		text: "Contact details to scan instead of typing: our own card, built like the ones for customers.",
		cta: "View the card",
		previewAlt: "Preview of Julian Tracht's digital business card"
	}
};
/**
* The site's own destinations, per language.
*
* Written out rather than resolved through `localizePath()`, for the reason
* this module exists at all: `sitemap.ts` and `cache.ts` import it, and a
* runtime import of `i18n.ts` would pull the whole shared translation table
* into both of them (and into their unit tests) to produce four constants.
* The slugs are code-owned anyway — the same rule as `BUSINESS_CARD_SLUG`.
*/
var SITE_LINKS = {
	de: {
		home: "/",
		services: "/#services",
		projects: "/projekte",
		shop: "https://shop.tracht-digital.de/?art=own#katalog",
		freelance: "https://freelance.tracht-digital.de/"
	},
	en: {
		home: "/en/",
		services: "/en/#services",
		projects: "/en/projects",
		shop: "https://shop.tracht-digital.de/en/?art=own#katalog",
		freelance: "https://freelance.tracht-digital.de/en/"
	}
};
/**
* Every row the card stacks, in the order it stacks them.
*
* The order is the point of the list: dial, message, write — the three things
* someone who just scanned a code off a screen actually wants — before
* anything that leads back into the site. The reference shelf below it is
* where a link hub is allowed to be a link hub.
*
* Contact values come from `siteConfig`, like the vCard and the JSON-LD, so
* the card cannot drift from the Impressum. The postal address stays out, as
* it does in `kontakt.vcf.ts`: it is a private home address.
*/
function businessCardLinks(lang) {
	const { email, telephone, mobile, socials, blogUrl, name } = siteConfig;
	const phoneHref = telephone.replace(/\s/g, "");
	const mobileHref = mobile.replace(/\s/g, "");
	const site = SITE_LINKS[lang];
	const de = lang === "de";
	const links = [
		{
			id: "phone",
			group: "contact",
			label: de ? "Anrufen" : "Call",
			meta: telephone,
			href: `tel:${phoneHref}`
		},
		{
			id: "mobile",
			group: "contact",
			label: de ? "Mobil anrufen" : "Call mobile",
			meta: mobile,
			href: `tel:${mobileHref}`
		},
		{
			id: "whatsapp",
			group: "contact",
			label: "WhatsApp",
			meta: de ? "Nachricht statt Anruf" : "Message instead of calling",
			href: `https://wa.me/${mobileHref.replace(/^\+/, "")}`,
			external: true
		},
		{
			id: "mail",
			group: "contact",
			label: de ? "E-Mail" : "Email",
			meta: email,
			href: `mailto:${email}`
		},
		{
			id: "website",
			group: "more",
			label: de ? "Website" : "Website",
			meta: name,
			href: site.home
		},
		{
			id: "services",
			group: "more",
			label: de ? "Leistungen" : "Services",
			meta: de ? "Kundenportale, Abläufe, Beratung, Software, Webauftritt" : "Portals, workflows, advice, software, web presence",
			href: site.services
		},
		{
			id: "projects",
			group: "more",
			label: de ? "Projekte" : "Projects",
			meta: de ? "Kundenprojekte, Demos und Designstudien" : "Client work, demos and design studies",
			href: site.projects
		},
		{
			id: "shop",
			group: "more",
			label: "Shop",
			meta: de ? "Leistungen ansehen und anfragen" : "Browse and request services",
			href: site.shop
		},
		{
			id: "freelance",
			group: "more",
			label: de ? "Freelancer-Profil" : "Freelance profile",
			meta: de ? "Werdegang, Fähigkeiten, Zertifikate" : "Career, skills, certificates",
			href: site.freelance,
			external: true
		},
		{
			id: "journal",
			group: "more",
			label: "Ratgeber",
			meta: de ? "Beiträge zur Digitalisierung" : "Notes on digitalization",
			href: blogUrl,
			external: true
		}
	];
	if (socials.linkedin) links.push({
		id: "linkedin",
		group: "more",
		label: "LinkedIn",
		meta: "/in/julian-tracht",
		href: socials.linkedin,
		external: true
	});
	if (socials.xing) links.push({
		id: "xing",
		group: "more",
		label: "Xing",
		meta: "Julian Tracht",
		href: socials.xing,
		external: true
	});
	if (socials.github) links.push({
		id: "github",
		group: "more",
		label: "GitHub",
		meta: "Tracht-Digital-Labs",
		href: socials.github,
		external: true
	});
	if (socials.freelancermap) links.push({
		id: "freelancermap",
		group: "more",
		label: "Freelancermap",
		meta: de ? "Projektprofil" : "Project profile",
		href: socials.freelancermap,
		external: true
	});
	if (socials.google) links.push({
		id: "google",
		group: "more",
		label: "Google",
		meta: de ? "Unternehmensprofil" : "Business profile",
		href: socials.google,
		external: true
	});
	return links;
}
// src/lib/credentialMeta.ts
/**
* Constants shared by the certificate render script and the renderer.
*
* Split out for the same reason `referencePreviewMeta.ts` is split from
* `referencePreviews.ts`: `scripts/certificates-render.ts` runs under plain
* Node and must not drag the content cache, the i18n bundle or
* `import.meta.env` into a context that has none of them.
*
* **No imports.**
*/
/** Folder under `public/` the render script owns exclusively. */
var CREDENTIAL_ASSET_DIR = "zertifikate";
/**
* Intrinsic size of a rendered certificate, and the ratio a card reserves.
*
* Every LinkedIn Learning certificate is one US-Letter page in landscape
* (792 × 612 pt), measured from the `MediaBox` of all thirteen files. Rendered
* at scale 2 that is 1584 × 1224 — enough that the certificate stays readable
* when the lightbox draws it across a desktop screen, and the same file serves
* the card through its `-480`/`-960` copies.
*/
var CREDENTIAL_IMAGE = {
	width: 1584,
	height: 1224
};
CREDENTIAL_IMAGE.width / 792;
/** `/zertifikate/<id>.webp` — the one place this path is spelled. */
function credentialImageSrc(id) {
	return `/${CREDENTIAL_ASSET_DIR}/${id}.webp`;
}
// src/lib/credentials.ts
/** Localized route segments. Both trees really serve these — see `sitemap.ts`. */
var CREDENTIALS_SLUG = {
	de: "/qualifikationen",
	en: "/en/qualifications"
};
function credentialsHref(lang) {
	return CREDENTIALS_SLUG[lang];
}
/**
* ISO date of the last change to this page's committed copy — the "Stand"
* line, the `dateModified` of its `WebPage`, and the entry's `lastmod` in the
* sitemap. Raise it when a certificate or the surrounding copy changes.
*/
var CREDENTIALS_UPDATED_AT = "2026-10-02";
/**
* The four headings, in display order.
*
* Closed, like `DEMO_KINDS`: a certificate whose subject fits none of these
* means the list is wrong, not that a fifth heading should be invented at the
* call site.
*/
var CREDENTIAL_GROUPS = {
	web: {
		de: {
			title: "Web & Sichtbarkeit",
			lead: "Suchmaschinen, Inhalte und Sichtbarkeit in KI-Antworten."
		},
		en: {
			title: "Web & visibility",
			lead: "Search engines, content and visibility in AI answers."
		}
	},
	projects: {
		de: {
			title: "Projekte & Prozesse",
			lead: "Anforderungen aufnehmen, Vorhaben planen und steuern."
		},
		en: {
			title: "Projects & processes",
			lead: "Gathering requirements, planning and steering projects."
		}
	},
	operations: {
		de: {
			title: "Technik & Betrieb",
			lead: "Server, Sicherheit, Versionsverwaltung und Cloud."
		},
		en: {
			title: "Engineering & operations",
			lead: "Servers, security, version control and the cloud."
		}
	},
	data: {
		de: {
			title: "Daten & KI",
			lead: "Daten auswerten und KI im Arbeitsalltag einsetzen."
		},
		en: {
			title: "Data & AI",
			lead: "Analysing data and using AI in day-to-day work."
		}
	}
};
/** The groups in display order — one list, so nothing can iterate them differently. */
var CREDENTIAL_GROUP_ORDER = [
	"web",
	"projects",
	"operations",
	"data"
];
var credentials = [
	{
		id: "seo-moz",
		group: "web",
		title: "Search Engine Optimization Professional Certificate by Moz",
		issuer: "LinkedIn Learning · Moz",
		completedAt: "2026-09-27",
		durationMinutes: 292,
		skills: [
			"AI for Marketing",
			"Search Engine Optimization (SEO)",
			"SEO Copywriting"
		],
		certificateId: "cae4d56b67d967880a57a63d13fea751f8eef40b2f29447f0f918a80347f511c",
		note: {
			de: "Suchmaschinen, Inhalte und Technik, die Grundlage der Arbeit an Sichtbarkeit.",
			en: "Search engines, content and the technical side, the groundwork for being found."
		}
	},
	{
		id: "project-management-microsoft",
		group: "projects",
		title: "Career Essentials in Project Management by Microsoft and LinkedIn",
		issuer: "LinkedIn Learning · Microsoft",
		completedAt: "2026-09-16",
		durationMinutes: 878,
		skills: [
			"Budget Development",
			"Project Management",
			"Project Communications"
		],
		note: {
			de: "Vorhaben planen, Budgets führen, Beteiligte auf dem Laufenden halten.",
			en: "Planning work, running a budget, keeping everyone informed."
		},
		certificateId: "d971058a0ce9b44f0a16f414250eea69547513dab7ff331e7074b8748435aabe"
	},
	{
		id: "business-analysis-microsoft",
		group: "projects",
		title: "Career Essentials in Business Analysis by Microsoft and LinkedIn",
		issuer: "LinkedIn Learning · Microsoft",
		completedAt: "2026-09-17",
		durationMinutes: 779,
		skills: [
			"Requirements Gathering",
			"Project Management",
			"Business Analysis"
		],
		certificateId: "f7757a4cdaf249fc4bde9f7b6f8d6b74f4c6d93d38af20132d107b717a8c8e19",
		note: {
			de: "Anforderungen sauber aufnehmen, bevor irgendjemand etwas baut.",
			en: "Getting the requirements straight before anybody builds anything."
		}
	},
	{
		id: "agile-project-management-atlassian",
		group: "projects",
		title: "Atlassian Agile Project Management Professional Certificate",
		issuer: "LinkedIn Learning · Atlassian",
		completedAt: "2026-08-30",
		durationMinutes: 471,
		skills: [
			"Jira",
			"Agile Methodologies",
			"Agile Project Management"
		],
		certificateId: "2c2909c060e7c4c8a019cfc5548bcb4b23a2ffeaef91b1cd72042f7148565c8a",
		note: {
			de: "In kurzen Schritten liefern statt einmal am Ende.",
			en: "Delivering in short steps instead of once at the end."
		}
	},
	{
		id: "itsm-atlassian",
		group: "projects",
		title: "Atlassian IT Service Management (ITSM) Professional Certificate",
		issuer: "LinkedIn Learning · Atlassian",
		completedAt: "2026-08-30",
		durationMinutes: 339,
		skills: [
			"IT Service Management",
			"IT Management Monitoring",
			"Change Management"
		],
		certificateId: "4de1f4d0f9d06c7cf63acb4814ce796954c363f584e002e4914a4761634dd713",
		note: {
			de: "Störungen, Änderungen und Zuständigkeiten in geordnete Bahnen bringen.",
			en: "Putting faults, changes and responsibilities into an orderly track."
		}
	},
	{
		id: "product-management-aha",
		group: "projects",
		title: "Aha! Product Management Professional Certificate",
		issuer: "LinkedIn Learning · Aha!",
		completedAt: "2026-09-16",
		durationMinutes: 337,
		skills: [
			"Product Management",
			"Product Road Mapping",
			"Product Strategy"
		],
		certificateId: "25d633b13b4728fb458fed1edf67a1b4ebcc05ba3ce47cba9993160916067284",
		note: {
			de: "Entscheiden, was zuerst gebaut wird und was gar nicht.",
			en: "Deciding what gets built first, and what does not get built at all."
		}
	},
	{
		id: "penetration-testing-cybrary",
		group: "operations",
		title: "Penetration Testing Professional Certificate by Cybrary",
		issuer: "LinkedIn Learning · Cybrary",
		completedAt: "2026-09-28",
		durationMinutes: 735,
		skills: ["Ethical Hacking", "Penetration Testing"],
		certificateId: "9a2b2e6c565cea7034b57f0f880598942e11ab0e1c0e1e47f7a83fd648ee421d",
		note: {
			de: "Die Seite aus der Sicht eines Angreifers ansehen, bevor es jemand anders tut.",
			en: "Looking at a site the way an attacker would, before somebody else does."
		}
	},
	{
		id: "github-career-essentials",
		group: "operations",
		title: "Career Essentials in GitHub Professional Certificate",
		issuer: "LinkedIn Learning · GitHub",
		completedAt: "2026-08-30",
		durationMinutes: 260,
		skills: ["GitHub"],
		certificateId: "d1a879fb782c650064bc202b63def3ab42c6b1bd657f5f1e6d2c0d91b2a726be",
		note: {
			de: "Jede Änderung ist nachvollziehbar und lässt sich zurücknehmen.",
			en: "Every change is traceable, and every change can be taken back."
		}
	},
	{
		id: "docker-foundations",
		group: "operations",
		title: "Docker Foundations Professional Certificate",
		issuer: "LinkedIn Learning · Docker",
		completedAt: "2026-08-30",
		durationMinutes: 222,
		skills: ["Containerization", "Docker Products"],
		certificateId: "55ca84d7121bbebb26e2f14d8a157b17d9b857e1b8ee7d206653dd43622976c9",
		note: {
			de: "Eine Anwendung läuft auf dem Server so wie auf meinem Rechner.",
			en: "An application runs on the server the way it runs on my machine."
		}
	},
	{
		id: "azure-essentials-microsoft",
		group: "operations",
		title: "Microsoft Azure Essentials Professional Certificate by Microsoft and LinkedIn",
		issuer: "LinkedIn Learning · Microsoft",
		completedAt: "2026-08-28",
		durationMinutes: 154,
		skills: ["Microsoft Azure", "Cloud Computing"],
		certificateId: "076b9073ba155aead6499fb42bab73365bd905202fe346a29615ab5f2e748e1a",
		note: {
			de: "Wann eine Cloud die passende Antwort ist und wann ein Server genügt.",
			en: "When the cloud is the right answer, and when a server will do."
		}
	},
	{
		id: "data-analysis-microsoft",
		group: "data",
		title: "Career Essentials in Data Analysis by Microsoft and LinkedIn",
		issuer: "LinkedIn Learning · Microsoft",
		completedAt: "2026-09-28",
		durationMinutes: 738,
		skills: [
			"Data Analysis",
			"Data Visualization",
			"Data Analytics"
		],
		certificateId: "2ca3cbf97b5820837b7bcea578e816274c3ca1bd70a5d5e8447b6c31b48790ef",
		note: {
			de: "Aus Zahlen im Betrieb eine Auswertung machen, die jemand lesen kann.",
			en: "Turning a company's numbers into a report somebody can read."
		}
	},
	{
		id: "data-science-knime",
		group: "data",
		title: "Data Science Professional Certificate by KNIME",
		issuer: "LinkedIn Learning · KNIME",
		completedAt: "2026-09-16",
		durationMinutes: 881,
		skills: [
			"AI for Business",
			"Data Science",
			"Artificial Intelligence (AI)"
		],
		certificateId: "97a8d55346fc711c5b3c5888ad985b62a1081802ad0e11c8fdf517f61dd0e24d",
		note: {
			de: "Größere Datenmengen aufbereiten, ohne dafür ein Programm zu schreiben.",
			en: "Preparing larger sets of data without writing a program for it."
		}
	},
	{
		id: "generative-ai-microsoft",
		group: "data",
		title: "Build Your Generative AI Productivity Skills with Microsoft and LinkedIn",
		issuer: "LinkedIn Learning · Microsoft",
		completedAt: "2026-08-28",
		durationMinutes: 339,
		skills: [
			"AI for Business",
			"AI Productivity",
			"Generative AI"
		],
		certificateId: "b38e4a4843623e7474d286baf88563bf7711f8bac463d9ec7f2c3d98246e5130",
		note: {
			de: "Wo KI im Alltag Zeit spart und wo sie nur Arbeit verlagert.",
			en: "Where AI saves time day to day, and where it only moves the work."
		}
	}
];
/** The certificates of one group, in catalog order. */
function credentialsInGroup(group) {
	return credentials.filter((entry) => entry.group === group);
}
/**
* The three the "Wieso ich?" section names.
*
* Derived from the catalog order rather than listed a second time: a teaser
* with its own list drifts away from the page it teases the first time
* somebody reorders one of them.
*/
function featuredCredentials() {
	return credentials.slice(0, 3);
}
/**
* The short name a teaser or a card caption uses.
*
* The full titles run to nine words ("…Professional Certificate by Microsoft
* and LinkedIn"); three of those in a column beside a portrait is a wall. The
* partner is already on the line below, so the trailing boilerplate goes.
*/
function shortTitle(entry) {
	return entry.title.replace(/^Career Essentials in /, "").replace(/\s*Professional Certificate\b/, "").replace(/\s*\bby [^,]+$/, "").replace(/\s*with Microsoft and LinkedIn$/, "").replace(/\s*by Microsoft and LinkedIn$/, "").trim();
}
/** "4 Std. 52 Min." / "4 hrs 52 min", from the printed length. */
function formatDuration(minutes, lang) {
	const hours = Math.floor(minutes / 60);
	const rest = minutes % 60;
	const unit = lang === "de" ? {
		h: "Std.",
		m: "Min."
	} : {
		h: "hrs",
		m: "min"
	};
	if (hours === 0) return `${rest} ${unit.m}`;
	if (rest === 0) return `${hours} ${unit.h}`;
	return `${hours} ${unit.h} ${rest} ${unit.m}`;
}
/** The completion date, spelled out in the page's language. */
function formatCompleted(iso, lang) {
	const [year, month, day] = iso.split("-").map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));
	return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
		year: "numeric",
		month: "long",
		timeZone: "UTC"
	}).format(date);
}
// src/lib/faq.ts
/**
* Source of truth for the FAQ content. Lives here so the visible `<details>`
* accordions, the dedicated questions page and the FAQPage JSON-LD all read the
* same items — structured data has to match the visible answer 1:1, so we
* render from one place.
*
* Copy stays inline (not promoted to tds-shared) — FAQ answers drift faster
* than the rest of the bundle.
*
* ### How the questions are written (2026-09-15, extended 2026-09-29)
*
* - As a visitor or a search asks them ("Was kostet eine Website?"), and
*   answered in the first sentence — a question an answer engine lifts has to
*   stand on its own.
* - Each answered in two or three short sentences (2026-10-19: the one-liners
*   were filled out to say how, not just whether).
* - Questions as a search asks them ("Übernimmt Tracht Digital …?"); the
*   answers speak to the reader with "Sie" (since 2026-12-02). No free and
*   no timed first conversation, no price range — the one
*   sentence about the first conversation's cost is fixed
*   (`homeContent.test.ts`).
*
* ### Six on the home page, all of them on `/fragen`
*
* The home page prints the first SIX (`HOME_FAQ_COUNT`), which is the site's
* rule for how much a landing page may ask of a reader. The rest live on
* `/fragen` (`/en/questions`), grouped by `FAQ_GROUPS`, and the home page links
* there. The JSON-LD follows what is VISIBLE on each page: six on the home
* page, all of them on the questions page. Marking up an answer a page does not
* show is the one thing Google's FAQPage guidance forbids outright.
*
* So the ORDER of `items` is load-bearing: the first six are the six a visitor
* is most likely to arrive with. Adding a question means deciding whether it
* belongs in that six, not appending it.
*
* ### Facts in here that are Julian's, not mine
*
* `dauer`, `zugaenge`, `mitwirkung`, `digitalisierung`, `pflegen` and `ausfall`
* were written from his answers on 2026-09-29. Two constraints came with them:
* hosting is NOT mentioned anywhere (asked for explicitly), and `mitwirkung` is
* the one answer he has not confirmed — it promises the least it can while
* still being useful, and should be read before the next release.
*
* `intro` IS STILL PART OF THE SHAPE but is no longer rendered. It stays in the
* type and therefore in the `faq_v2` block schema so text an admin already
* saved keeps showing up in the editor. Do not delete it to "clean up".
*/
/**
* The questions page's route, per language. Code-owned like every other slug on
* this site: a CMS-controlled route key is a CMS-controlled 404.
*
* FULL paths, `/en` included — the same shape as `CREDENTIALS_SLUG` and
* `BUSINESS_CARD_SLUG`, because `SITEMAP_ENTRIES` reads these directly and
* `sitemap.test.ts` requires the English entry to start with `/en`. Do not run
* these through `localizePath`: it would produce `/en/en/questions`.
*/
var FAQ_PAGE_SLUG = {
	de: "/fragen",
	en: "/en/questions"
};
/**
* ISO date of the last change to the committed FAQ copy. Rendered as "Stand"
* on the questions page, published as its `dateModified`, and the entry's
* `lastmod` in the sitemap — the same three uses `ServiceDefinition.updatedAt`
* has. Raise it only when an answer changes; a panel override does not move it,
* because the panel cannot say when the copy it replaced was written.
*/
var FAQ_PAGE_UPDATED_AT = "2026-12-10";
/** The questions page, in one language. */
function faqPageHref(lang) {
	return FAQ_PAGE_SLUG[lang];
}
/** The three sections of the questions page, in the order they appear. */
var FAQ_GROUPS = [
	"takeover",
	"pricing",
	"cooperation"
];
/** The six the home page shows, in order. */
function homeFaqItems(content) {
	return content.items.slice(0, 6);
}
/** Every question, bucketed for the questions page. Empty groups are dropped. */
function groupedFaqItems(content) {
	return FAQ_GROUPS.map((group) => ({
		group,
		items: content.items.filter((item) => item.group === group)
	})).filter((section) => section.items.length > 0);
}
/** Headings for the questions page's three sections, and the page's own copy. */
function getFaqPageCopy(lang) {
	return lang === "de" ? {
		title: "Häufige Fragen",
		headline: "Häufige",
		headlineAccent: "Fragen.",
		intro: "Übernahme, Preise und Zusammenarbeit: die Fragen, die mir am häufigsten gestellt werden.",
		answer: "Die Fragen auf dieser Seite beantworte ich, Julian Tracht, selbstständiger Webentwickler mit Sitz in Schwarzenbek bei Hamburg und tätig für Unternehmen in ganz Deutschland. Es geht um Websites und eigene Software, um Festpreise und Dauer, um den Umgang mit KI und um die Betreuung nach dem Start.",
		seoTitle: "Häufige Fragen zu Website, Preis und Ablauf | Tracht Digital",
		description: "Antworten zu Websites, eigener Software, Festpreisen, Dauer, KI und Betreuung, kurz beantwortet und ohne Fachsprache.",
		groups: {
			takeover: "Übernahme und Umsetzung",
			pricing: "Preise und Dauer",
			cooperation: "Zusammenarbeit"
		},
		backLabel: "Zurück zur Startseite",
		ctaTitle: "Eine Frage ist offen geblieben?",
		ctaButton: "Nachricht schreiben"
	} : {
		title: "Common questions",
		headline: "Common",
		headlineAccent: "questions.",
		intro: "Takeovers, pricing and working together: the questions I am asked most often.",
		answer: "I answer the questions on this page: Julian Tracht, a self-employed web developer based in Schwarzenbek near Hamburg, working with companies across Germany. They cover websites and custom software, fixed prices and timelines, the use of AI and support after launch.",
		seoTitle: "Common Questions on Websites and Pricing | Tracht Digital",
		description: "Answers on websites, custom software, fixed prices, timelines, AI and ongoing support, answered briefly and without jargon.",
		groups: {
			takeover: "Takeover and build",
			pricing: "Pricing and timelines",
			cooperation: "Working together"
		},
		backLabel: "Back to the home page",
		ctaTitle: "A question still open?",
		ctaButton: "Send a message"
	};
}
function getFaqContent(lang) {
	return lang === "de" ? {
		label: "FAQ",
		headline: "Häufige",
		headlineAccent: "Fragen.",
		intro: "Die wichtigsten Fragen zu Zusammenarbeit, Verantwortung und Kosten, kurz beantwortet.",
		items: [
			{
				q: "Übernimmt Tracht Digital Solutions bestehende Websites und Shops?",
				a: "Ja, auch bei WordPress, WooCommerce, Shopware, TYPO3 oder STRATO. Zuerst verschaffe ich mir einen Überblick über Ihre Technik und Zugänge, dann behebe ich die dringenden Fehler und übernehme anschließend die laufende Pflege. Ihre Seite bleibt dabei die ganze Zeit nutzbar.",
				group: "takeover"
			},
			{
				q: "Muss die Seite dafür neu gebaut werden?",
				a: "Meistens nicht. Ihre Inhalte, Ihre Gestaltung und alles, was gut läuft, bleiben erhalten. Neu gebaut wird nur, was sich nicht mehr sinnvoll reparieren lässt, und das lesen Sie vorher im Angebot.",
				group: "takeover"
			},
			{
				q: "Was kostet eine Website oder ein Onlineshop?",
				a: "Das hängt vom Umfang ab. Jede Leistung steht mit ihrem Ab-Preis im Shop. Für Ihr Vorhaben erhalten Sie vor Arbeitsbeginn ein eigenes Angebot mit Festpreis oder Budgetobergrenze.",
				group: "pricing"
			},
			{
				q: "Was kostet das Erstgespräch?",
				a: "Kosten entstehen erst, wenn wir einen Auftrag vereinbaren.",
				group: "pricing"
			},
			{
				q: "Wie lange dauert ein Projekt?",
				a: "Das hängt vom Umfang ab, eine pauschale Dauer gibt es deshalb nicht. Ihr Angebot nennt einen verbindlichen Termin, und zwar vor Ihrer Zusage. Größere Vorhaben laufen in Etappen, sodass Sie erste Teile früher nutzen können.",
				group: "pricing"
			},
			{
				q: "Wem gehören Daten und Zugänge?",
				a: "Ihnen. Bei der Übergabe erhalten Sie alle Zugänge, den Code und alles, was zum Projekt gehört. Wechseln Sie später zu einem anderen Anbieter, nehmen Sie alles mit.",
				group: "cooperation"
			},
			{
				q: "Was heißt „Abläufe digitalisieren“ für einen kleinen Betrieb?",
				a: "Arbeit, die bei Ihnen heute auf Papier, in Mails oder Tabellen läuft, wandert in ein passendes digitales Werkzeug. Den Anfang macht ein Ablauf, der Sie jede Woche Zeit kostet, etwa Angebote, Termine oder Belege. Manchmal lautet die Empfehlung auch, einen Ablauf so zu lassen, wie er ist.",
				group: "takeover"
			},
			{
				q: "Findet ChatGPT meine Seite, und kann man das beeinflussen?",
				a: "Ja, und Sie können es beeinflussen. KI-Suchen wie ChatGPT lesen Ihre Seite ähnlich wie Google, gewichten aber anders: eine klare Antwort im ersten Absatz, Fragen als Überschriften, prüfbare Angaben mit Quelle, Datum und Autor. Zudem dürfen die KI-Crawler nicht ausgesperrt sein. Diese Arbeit heißt GEO (Generative Engine Optimization); eine bestimmte Platzierung kann niemand versprechen.",
				group: "takeover"
			},
			{
				q: "Wird die Website auch für Google optimiert?",
				a: "Ja, von Anfang an. Dazu gehören schnelle Ladezeiten, saubere Technik, aussagekräftige Titel und Beschreibungen sowie Inhalte, die die Fragen Ihrer Kunden beantworten. Eine bestimmte Platzierung kann niemand seriös versprechen.",
				group: "takeover"
			},
			{
				q: "Baut Tracht Digital Solutions Websites aus Vorlagen?",
				a: "Nein. Gestaltung, Aufbau und Texte entstehen für Ihren Betrieb neu: passend zu Ihrem Firmenbild und zu dem, was Ihre Kunden suchen. Eine Vorlage mit ausgetauschtem Logo gibt es nicht.",
				group: "takeover"
			},
			{
				q: "Bietet Tracht Digital Solutions Auftragsprogrammierung an?",
				a: "Ja. Es entstehen Tools und Skripte für Arbeit, die Sie heute von Hand erledigen: Daten übertragen, Listen abgleichen, Berichte erstellen. Bestehende Excel-Tools werden modernisiert oder neu gebaut, und Daten werden ausgewertet. Bei festem Umfang gilt ein Festpreis pro Etappe, und der Code gehört danach Ihnen.",
				group: "takeover"
			},
			{
				q: "Hilft Tracht Digital Solutions bei der Umstellung auf digitale Buchführung?",
				a: "Ja, bei der Technik. Ihr Buchhaltungsprogramm binde ich ein, richte den Weg von Belegen und Rechnungen bis zu Ihrer Kanzlei ein und erkläre ihn Ihrem Team. Die Buchführung selbst und die Steuerberatung bleiben bei Ihrer Kanzlei.",
				group: "takeover"
			},
			{
				q: "Kümmert sich Tracht Digital Solutions um Datenschutz und Barrierefreiheit?",
				a: "Ja, bei der technischen Umsetzung, von Anfang an und nicht erst kurz vor dem Start. Dazu gehören ein datensparsamer Aufbau, eingebundene Pflichtseiten und eine Bedienung, die auch mit Tastatur und Screenreader funktioniert. Eine Rechtsberatung ersetzt das nicht.",
				group: "takeover"
			},
			{
				q: "Was prüft der Website-Check?",
				a: "Der Website-Check prüft Technik, Sicherheit und Ladezeit Ihrer bestehenden Seite. Sie erhalten einen schriftlichen Bericht mit klaren Prioritäten, den wir anschließend gemeinsam besprechen. Er hat einen Festpreis und steht bei den Preisen.",
				group: "pricing"
			},
			{
				q: "Gibt es einen Festpreis oder wird nach Aufwand abgerechnet?",
				a: "Vor dem Start erhalten Sie ein schriftliches Angebot mit Festpreis oder Budgetobergrenze. Es beschreibt, was gebaut wird, was ausdrücklich nicht dazugehört und bis wann es fertig ist. Laufende Betreuung lässt sich nach Bedarf oder als festes Monatsmodell vereinbaren.",
				group: "pricing"
			},
			{
				q: "Wie nutzt Tracht Digital Solutions KI?",
				a: "Als Werkzeug beim Programmieren und in der Organisation, nicht als Ersatz für die Arbeit. Sensible Daten wie Kundendaten oder Zugangsdaten gehen an keinen KI-Dienst im Internet: Dafür nutze ich eine lokale KI oder arbeite von Hand. Tests und Pull Requests prüfen jede Änderung, ungeprüfte KI-Texte gehen nicht online.",
				group: "cooperation"
			},
			{
				q: "Wie läuft ein Projekt ab?",
				a: "In vier Schritten: Erstgespräch, Konzept und Angebot, Umsetzung, Übergabe und Betreuung. Nach jedem Schritt liegt etwas Greifbares vor. Die Umsetzung läuft in kurzen Etappen mit einer eigenen Vorschau, in der Sie jeden Zwischenstand testen können.",
				group: "cooperation"
			},
			{
				q: "Arbeitet Tracht Digital Solutions nur im Raum Hamburg?",
				a: "Nein. Mein Sitz ist in Schwarzenbek bei Hamburg, und ich arbeite für Betriebe in ganz Deutschland. Gespräche laufen per Telefon oder Video, im Raum Hamburg auch vor Ort.",
				group: "cooperation"
			},
			{
				q: "Lassen sich Texte und Bilder selbst ändern?",
				a: "Ja. Zur Übergabe erhalten Sie einen eigenen Zugang, eine verständliche Dokumentation und eine Einweisung. Alternativ schicken Sie Ihre Änderung als kurze Nachricht; das ist Teil der Pflege und kostet nichts extra.",
				group: "cooperation"
			},
			{
				q: "Was ist, wenn die Seite ausfällt?",
				a: "Fällt Ihre Seite aus, kümmere ich mich sofort darum, auch am Wochenende. Alle anderen Anfragen beantworte ich werktags, in der Regel am selben Tag.",
				group: "cooperation"
			},
			{
				q: "Was wird für den Projektstart gebraucht?",
				a: "Erst einmal nur, was Sie schon haben: Texte, Bilder, Zugänge. Fehlt etwas, erhalten Sie eine klare Liste mit dem, was noch gebraucht wird. Auf Wunsch schreibe ich die Texte auch selbst.",
				group: "cooperation"
			},
			{
				q: "Funktioniert die Zusammenarbeit mit bisherigen Anbietern weiter?",
				a: "Wenn es sinnvoll ist, ja. Was gut läuft, bleibt: Ihre Programme, Dienstleister und Verträge werden eingebunden statt ersetzt. Einen Wechsel empfehle ich nur, wenn er Ihrem Betrieb einen spürbaren Vorteil bringt.",
				group: "cooperation"
			},
			{
				q: "Gibt es Betreuung nach dem Start?",
				a: "Ja, auf Wunsch nach Bedarf oder als festes Monatsmodell mit Wartung, Updates und Weiterentwicklung. Ihr Ansprechpartner bleibt dabei dieselbe Person, die das Projekt gebaut hat.",
				group: "cooperation"
			},
			{
				q: "Gibt es eine Vertragsbindung?",
				a: "Nein. Betreuung ist ein Angebot, keine Pflicht, und lässt sich jederzeit beenden. Code, Daten und Zugänge bleiben in jedem Fall bei Ihnen.",
				group: "cooperation"
			}
		]
	} : {
		label: "FAQ",
		headline: "Common",
		headlineAccent: "questions.",
		intro: "The key questions about working together, ownership and pricing, answered briefly.",
		items: [
			{
				q: "Does Tracht Digital Solutions take over existing websites and shops?",
				a: "Yes, including WordPress, WooCommerce, Shopware, TYPO3 or STRATO. I first get an overview of your technology and logins, then fix the urgent errors and take over ongoing maintenance. Your site stays usable throughout.",
				group: "takeover"
			},
			{
				q: "Does the site have to be rebuilt for that?",
				a: "Usually not. Your content, your design and everything that works are kept. Only what can no longer be sensibly repaired gets rebuilt, and you read that in the quote beforehand.",
				group: "takeover"
			},
			{
				q: "What does a website or an online shop cost?",
				a: "That depends on the scope. Every service is listed in the shop with its starting price. For your project you receive a quote of its own before work begins, with a fixed price or a budget cap.",
				group: "pricing"
			},
			{
				q: "What does the first conversation cost?",
				a: "Costs only arise once we agree on an assignment.",
				group: "pricing"
			},
			{
				q: "How long does a project take?",
				a: "That depends on the scope, so there is no standard duration. Your quote names a binding date, before you commit. Larger projects run in stages, so you can use the first parts sooner.",
				group: "pricing"
			},
			{
				q: "Who owns the data and the logins?",
				a: "You do. At handover you receive every login, the code and everything belonging to the project. If you later switch to another provider, you take all of it along.",
				group: "cooperation"
			},
			{
				q: "What does “digitalizing workflows” mean for a small business?",
				a: "Work that runs on paper, in emails or spreadsheets in your business today moves into a suitable digital tool. It starts with one routine that costs you time every week: quotes, appointments or receipts, for example. Sometimes the recommendation is to leave a routine as it is.",
				group: "takeover"
			},
			{
				q: "Does ChatGPT find my site, and can that be influenced?",
				a: "Yes, and you can influence it. AI search such as ChatGPT reads your page much like Google, but weighs different things: a clear answer in the first paragraph, questions as headings, checkable facts with sources, a date and an author. The AI crawlers must also not be shut out. This work is called GEO (generative engine optimization); nobody can promise a particular placement.",
				group: "takeover"
			},
			{
				q: "Is the website optimised for Google as well?",
				a: "Yes, from the start. That means fast loading, clean technology, meaningful titles and descriptions, and content that answers what your customers ask. Nobody can seriously promise a particular ranking.",
				group: "takeover"
			},
			{
				q: "Does Tracht Digital Solutions build websites from templates?",
				a: "No. Design, structure and copy are made for your business: true to your brand and to what your customers look for. There is no template with a swapped-in logo.",
				group: "takeover"
			},
			{
				q: "Does Tracht Digital Solutions offer contract programming?",
				a: "Yes. I build tools and scripts for work you do by hand today: moving data, matching lists, building reports. Existing Excel tools are modernised or rebuilt, and data is analysed. A fixed scope gets a fixed price per stage, and the code belongs to you afterwards.",
				group: "takeover"
			},
			{
				q: "Does Tracht Digital Solutions help with the switch to digital bookkeeping?",
				a: "Yes, with the technology. I integrate your accounting software, set up the path from receipts and invoices to your accountant and explain it to your team. The bookkeeping itself and tax advice stay with your accountant.",
				group: "takeover"
			},
			{
				q: "Does Tracht Digital Solutions take care of data protection and accessibility?",
				a: "Yes, in the technical implementation, from the start, not just before launch. That covers a data-sparing setup, the mandatory legal pages and controls that work with a keyboard and a screen reader. It does not replace legal advice.",
				group: "takeover"
			},
			{
				q: "What does the website check cover?",
				a: "The website check examines the technology, security and loading time of your existing site. You receive a written report with clear priorities, which we discuss together afterwards. It has a fixed price, listed under Pricing.",
				group: "pricing"
			},
			{
				q: "Is there a fixed price, or is work billed by effort?",
				a: "Before the start you receive a written quote with a fixed price or a budget cap. It describes what will be built, what is explicitly not included and when it will be done. Ongoing support can be agreed as needed or as a fixed monthly arrangement.",
				group: "pricing"
			},
			{
				q: "How does Tracht Digital Solutions use AI?",
				a: "As a tool for programming and organisation, not as a substitute for the work. Sensitive data such as customer data or credentials never goes to an AI service on the internet: for that I use a local AI or work by hand. Tests and pull requests check every change, and unchecked AI copy does not go online.",
				group: "cooperation"
			},
			{
				q: "How does a project run?",
				a: "In four steps: first conversation, concept and quote, build, handover and support. Each step ends with something tangible. The build runs in short stages with a preview of its own, where you can test every interim state.",
				group: "cooperation"
			},
			{
				q: "Does Tracht Digital Solutions only work in the Hamburg area?",
				a: "No. I am based in Schwarzenbek near Hamburg and work with businesses across Germany. Conversations take place by phone or video, and in person in the Hamburg area.",
				group: "cooperation"
			},
			{
				q: "Can text and images be changed in-house?",
				a: "Yes. At handover you receive a login, clear documentation and a walkthrough. Alternatively, send your change as a short message; that is part of maintenance at no extra cost.",
				group: "cooperation"
			},
			{
				q: "What happens if the site goes down?",
				a: "If your site is down, I deal with it straight away, at the weekend too. I answer all other requests on weekdays, usually the same day.",
				group: "cooperation"
			},
			{
				q: "What is needed to start a project?",
				a: "To begin with, only what you already have: text, images, logins. If something is missing, you receive a clear list of what is still needed. I can write the text as well.",
				group: "cooperation"
			},
			{
				q: "Does the work continue alongside current suppliers?",
				a: "Where it makes sense, yes. What works stays: your software, service providers and contracts are integrated rather than replaced. I only recommend a switch when it brings your business a noticeable benefit.",
				group: "cooperation"
			},
			{
				q: "Is there support after launch?",
				a: "Yes, on request: as needed or as a fixed monthly arrangement covering maintenance, updates and further development. Your contact remains the same person who built the project.",
				group: "cooperation"
			},
			{
				q: "Is there a minimum contract term?",
				a: "No. Support is an offer, not an obligation, and can be ended at any time. Code, data and logins stay with you in every case.",
				group: "cooperation"
			}
		]
	};
}
// src/lib/freelancerNetwork.ts
var NETWORK_SLUG = {
	de: "/freelancer-netzwerk",
	en: "/en/freelancer-network"
};
var NETWORK_UPDATED_AT = "2026-12-16";
var networkHref = (lang) => NETWORK_SLUG[lang];
/** Field limits, mirrored from the API so the form can say so before sending. */
var LIMITS = {
	links: 5,
	skills: 1e3,
	message: 3e3
};
var copy = {
	de: {
		seoTitle: "Freelancer-Netzwerk für Entwickler | Tracht Digital",
		breadcrumb: "Freelancer-Netzwerk",
		backLabel: "Zur Startseite",
		headline: "Als Freelancer",
		headlineAccent: "ins Netzwerk eintragen",
		answer: "Im Freelancer-Netzwerk von Tracht Digital Solutions tragen sich freiberufliche Entwicklerinnen und Entwickler ein, mit denen ich bei größeren Aufträgen zusammenarbeiten möchte. Braucht ein Projekt mehr als eine Person, frage ich passende Einträge direkt an. Die Eintragung ist unverbindlich und lässt sich jederzeit löschen.",
		stepsTitle: "Wie läuft die Eintragung ab?",
		steps: [
			"Sie füllen das Formular aus: Schwerpunkte, Arbeitsweise und Links zu Ihren Profilen, etwa LinkedIn, Xing oder GitHub.",
			"Ihr Eintrag landet in meiner Liste. Sie erhalten weder Werbung noch einen Newsletter.",
			"Passt ein Auftrag zu Ihren Schwerpunkten, melde ich mich mit den Eckdaten. Ob Sie mitmachen, entscheiden Sie dann."
		],
		formTitle: "Eintragen",
		formNote: "Pflicht sind nur Name, E-Mail und Schwerpunkte. Alles andere hilft bei der Auswahl, wenn ein Auftrag ansteht.",
		jumpLabel: "Zum Formular",
		form: {
			contactLegend: "Kontakt",
			profileLegend: "Profil",
			name: "Name",
			email: "E-Mail",
			phone: "Telefon",
			location: "Ort",
			locationHint: "Stadt oder Region",
			workMode: "Arbeitsweise",
			workModes: {
				remote: "Remote",
				onsite: "Vor Ort",
				both: "Remote und vor Ort"
			},
			skills: "Schwerpunkte und Technik",
			skillsHint: "Zum Beispiel: React, TypeScript, PHP, Shopware, DevOps",
			links: "Profil-Links",
			linksHint: "LinkedIn, Xing, GitHub oder eigene Website, bis zu fünf Links. https:// wird ergänzt.",
			addLink: "Weiteren Link hinzufügen",
			removeLink: "Link entfernen",
			message: "Nachricht",
			optional: "optional",
			consent: "Mit dem Absenden willige ich ein, dass Tracht Digital Solutions meine Angaben speichert, um mich für eine mögliche Zusammenarbeit anzufragen. Widerrufen kann ich jederzeit per E-Mail; dann wird mein Eintrag gelöscht.",
			consentLink: "Datenschutzerklärung",
			submit: "Eintragen",
			submitting: "Wird gesendet …"
		},
		errors: {
			name: "Bitte geben Sie Ihren Namen an.",
			email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
			skills: "Bitte nennen Sie Ihre Schwerpunkte.",
			links: "Bitte prüfen Sie die Links, zum Beispiel linkedin.com/in/ihr-name.",
			phone: "Die Telefonnummer enthält Zeichen, die keine Nummer ergeben.",
			consent: "Bitte bestätigen Sie die Einwilligung.",
			work_mode: "Bitte wählen Sie eine Arbeitsweise aus der Liste.",
			rate: "Von diesem Anschluss kamen gerade mehrere Eintragungen. Bitte versuchen Sie es später noch einmal.",
			network: "Die Eintragung konnte nicht gesendet werden. Bitte versuchen Sie es noch einmal."
		},
		success: {
			title: "Danke, Sie sind eingetragen.",
			text: "Passt ein Auftrag zu Ihren Schwerpunkten, melde ich mich per E-Mail. Zum Löschen Ihres Eintrags genügt eine kurze Nachricht."
		},
		faqTitle: "Fragen zum Freelancer-Netzwerk",
		faq: [
			{
				q: "Was kostet die Eintragung?",
				a: "Nichts. Die Eintragung ist unverbindlich und verpflichtet weder Sie noch mich zu einem Auftrag."
			},
			{
				q: "Um welche Projekte geht es?",
				a: "Um Websites, Webshops, Kundenportale und eigene Software für kleine und mittlere Betriebe. Angefragt wird, wenn ein Auftrag mehr als eine Person braucht oder Wissen, das Ihr Eintrag mitbringt."
			},
			{
				q: "Muss ich in der Nähe von Hamburg arbeiten?",
				a: "Nein. Projekte laufen auch remote. Ob Sie vor Ort arbeiten möchten, geben Sie im Formular an."
			},
			{
				q: "Wie lösche ich meinen Eintrag?",
				a: "Eine kurze E-Mail an kontakt@tracht-digital.de genügt. Der Eintrag wird dann vollständig gelöscht."
			}
		]
	},
	en: {
		seoTitle: "Freelancer Network for Developers | Tracht Digital",
		breadcrumb: "Freelancer network",
		backLabel: "Back to the home page",
		headline: "Join the network",
		headlineAccent: "as a freelancer",
		answer: "Freelance developers join the Tracht Digital Solutions freelancer network so I can work with them on larger orders. When a project needs more than one person, I contact matching entries directly. Joining is non-binding and your entry can be deleted at any time.",
		stepsTitle: "How does joining work?",
		steps: [
			"You fill in the form: your focus, how you work and links to your profiles, such as LinkedIn, Xing or GitHub.",
			"Your entry goes onto my list. You receive no advertising and no newsletter.",
			"When an order matches your focus, I get in touch with the key facts. You then decide whether to join."
		],
		formTitle: "Join",
		formNote: "Only name, email and focus are required. Everything else helps with the choice when an order comes up.",
		jumpLabel: "Go to the form",
		form: {
			contactLegend: "Contact",
			profileLegend: "Profile",
			name: "Name",
			email: "Email",
			phone: "Phone",
			location: "Location",
			locationHint: "City or region",
			workMode: "Way of working",
			workModes: {
				remote: "Remote",
				onsite: "On site",
				both: "Remote and on site"
			},
			skills: "Focus and technology",
			skillsHint: "For example: React, TypeScript, PHP, Shopware, DevOps",
			links: "Profile links",
			linksHint: "LinkedIn, Xing, GitHub or your own website, up to five links. https:// is added for you.",
			addLink: "Add another link",
			removeLink: "Remove link",
			message: "Message",
			optional: "optional",
			consent: "By submitting, I agree that Tracht Digital Solutions stores my details in order to contact me about a possible collaboration. I can withdraw this at any time by email; my entry is then deleted.",
			consentLink: "Privacy policy",
			submit: "Join",
			submitting: "Sending …"
		},
		errors: {
			name: "Please enter your name.",
			email: "Please enter a valid email address.",
			skills: "Please describe your focus.",
			links: "Please check the links, for example linkedin.com/in/your-name.",
			phone: "The phone number contains characters that are not part of a number.",
			consent: "Please confirm your consent.",
			work_mode: "Please choose a way of working from the list.",
			rate: "Several sign-ups just came from this connection. Please try again later.",
			network: "The sign-up could not be sent. Please try again."
		},
		success: {
			title: "Thank you, you are on the list.",
			text: "When an order matches your focus, I will get in touch by email. A short message is enough to delete your entry."
		},
		faqTitle: "Questions about the freelancer network",
		faq: [
			{
				q: "What does joining cost?",
				a: "Nothing. Joining is non-binding and commits neither you nor me to an order."
			},
			{
				q: "What kind of projects are these?",
				a: "Websites, online shops, customer portals and custom software for small and medium-sized businesses. I get in touch when an order needs more than one person or knowledge your entry brings."
			},
			{
				q: "Do I have to work near Hamburg?",
				a: "No. Projects also run remotely. You state in the form whether you would like to work on site."
			},
			{
				q: "How do I delete my entry?",
				a: "A short email to kontakt@tracht-digital.de is enough. The entry is then deleted completely."
			}
		]
	}
};
var getNetworkCopy = (lang) => copy[lang];
/**
* A profile link as typed, made absolute: `linkedin.com/in/x` becomes
* `https://linkedin.com/in/x`. Anything with another scheme stays as it is,
* so {@link isWebLink} can refuse it.
*/
function normalizeLink(value) {
	const trimmed = value.trim();
	if (trimmed === "" || /^[a-z][a-z0-9+.-]*:(?!\d)/i.test(trimmed)) return trimmed;
	return `https://${trimmed.replace(/^\/+/, "")}`;
}
/** Only absolute http(s) links, the same rule the API applies. */
function isWebLink(value) {
	try {
		const url = new URL(value.trim());
		return (url.protocol === "https:" || url.protocol === "http:") && url.hostname !== "";
	} catch {
		return false;
	}
}
// src/lib/platforms/shared.ts
/** Copy and sources more than one platform page uses (`lib/platforms.ts`). */
var COST = {
	de: {
		title: "Was kostet das?",
		text: "Vor Beginn steht ein Festpreis oder ein eigenes Angebot. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren."
	},
	en: {
		title: "What does it cost?",
		text: "Work starts only after a fixed price or a quote of its own. Costs only arise once we agree on an assignment."
	}
};
var REFERENCES = {
	de: {
		headline: "Aus der Praxis",
		label: "Veröffentlicht nur mit Freigabe der Kunden."
	},
	en: {
		headline: "From practice",
		label: "Published only with the client's approval."
	}
};
/** Both shop pages answer the same question the same way. */
var SHOP_COMPARISON = {
	de: {
		title: "WooCommerce oder Shopware 6?",
		intro: "Kurz gesagt: WooCommerce erweitert WordPress, Shopware 6 ist ein eigenständiges Shopsystem. Entscheidend sind die vorhandene Website und das Sortiment.",
		columns: [
			"Kriterium",
			"WooCommerce",
			"Shopware 6"
		],
		rows: [
			[
				"Grundlage",
				"Plugin für WordPress",
				"Eigenständiges Shopsystem"
			],
			[
				"Website und Shop",
				"Ein System mit der WordPress-Seite",
				"Inhalte über Erlebniswelten im Shop"
			],
			[
				"Gestaltung",
				"WordPress-Themes, anpassbar per Child-Theme",
				"Themes auf Basis von Storefront"
			],
			[
				"Lizenz",
				"Open Source",
				"Community Edition als Open Source, dazu kostenpflichtige Pläne"
			],
			[
				"Passt, wenn",
				"WordPress schon im Einsatz ist",
				"der Shop das Herzstück ist, mit vielen Artikeln oder Kanälen"
			]
		]
	},
	en: {
		title: "WooCommerce or Shopware 6?",
		intro: "In short: WooCommerce extends WordPress, Shopware 6 is a standalone shop system. What matters most is the existing website and the catalogue.",
		columns: [
			"Criterion",
			"WooCommerce",
			"Shopware 6"
		],
		rows: [
			[
				"Basis",
				"WordPress plugin",
				"Standalone shop system"
			],
			[
				"Website and shop",
				"One system with the WordPress site",
				"Content via Shopping Experiences in the shop"
			],
			[
				"Design",
				"WordPress themes, customisable with a child theme",
				"Themes based on Storefront"
			],
			[
				"Licence",
				"Open source",
				"Community Edition as open source, plus paid plans"
			],
			[
				"Fits if",
				"WordPress is already in use",
				"the shop is the core, with many products or channels"
			]
		]
	}
};
var same = (url) => ({
	de: url,
	en: url
});
var SOURCE = {
	childThemes: {
		label: {
			de: "WordPress-Entwicklerdoku: Child-Themes",
			en: "WordPress developer docs: child themes"
		},
		url: same("https://developer.wordpress.org/themes/advanced-topics/child-themes/")
	},
	wpThemes: {
		label: {
			de: "WordPress-Entwicklerdoku: Themes (Block- und klassische Themes)",
			en: "WordPress developer docs: themes (block and classic)"
		},
		url: same("https://developer.wordpress.org/themes/")
	},
	w3techs: {
		label: {
			de: "W3Techs: Verbreitung von WordPress (September 2026)",
			en: "W3Techs: WordPress usage statistics (September 2026)"
		},
		url: same("https://w3techs.com/technologies/details/cm-wordpress")
	},
	wooGithub: {
		label: {
			de: "WooCommerce auf GitHub (Quellcode und Lizenz)",
			en: "WooCommerce on GitHub (source code and licence)"
		},
		url: same("https://github.com/woocommerce/woocommerce")
	},
	shopwareGithub: {
		label: {
			de: "Shopware auf GitHub (Quellcode und Lizenz)",
			en: "Shopware on GitHub (source code and licence)"
		},
		url: same("https://github.com/shopware/shopware")
	},
	shopwareEol: {
		label: {
			de: "endoflife.date: Shopware-Versionen und Supportzeiträume",
			en: "endoflife.date: Shopware versions and support periods"
		},
		url: same("https://endoflife.date/shopware")
	},
	shopwareMigration: {
		label: {
			de: "Shopware: Migration von Shopware 5 zu Shopware 6",
			en: "Shopware: migrating from Shopware 5 to Shopware 6"
		},
		url: {
			de: "https://www.shopware.com/de/migration/shopware-5-zu-shopware-6/",
			en: "https://www.shopware.com/en/migration/shopware-5-to-shopware-6/"
		}
	},
	typo3News: {
		label: {
			de: "TYPO3 News: Supportende für TYPO3 v12 LTS",
			en: "TYPO3 News: end of support for TYPO3 v12 LTS"
		},
		url: same("https://news.typo3.com/article/typo3-v12-lts-end-of-free-support")
	},
	typo3Roadmap: {
		label: {
			de: "TYPO3: Roadmap und Supportzeiträume",
			en: "TYPO3: roadmap and support periods"
		},
		url: same("https://typo3.com/typo3-cms/development-roadmap/roadmap")
	},
	typo3Sitepackage: {
		label: {
			de: "TYPO3-Doku: Site-Package-Tutorial",
			en: "TYPO3 docs: site package tutorial"
		},
		url: same("https://docs.typo3.org/m/typo3/tutorial-sitepackage/main/en-us/")
	},
	stratoBuilder: {
		label: {
			de: "STRATO: Homepage-Baukasten",
			en: "STRATO: Homepage-Baukasten website builder (German)"
		},
		url: same("https://www.strato.de/homepage-baukasten/")
	},
	stratoWordpress: {
		label: {
			de: "STRATO: Hosting für WordPress",
			en: "STRATO: WordPress hosting (German)"
		},
		url: same("https://www.strato.de/hosting/wordpress-hosting/")
	}
};
// src/lib/platforms/woocommerce.ts
/** The WooCommerce page (`/leistungen/woocommerce`). */
var woocommerce = {
	id: "woocommerce",
	name: "WooCommerce",
	kind: "shop",
	slug: "woocommerce",
	seoTitle: {
		de: "WooCommerce: Shop erstellen & Fehler beheben | Tracht Digital",
		en: "WooCommerce: Shop Builds, Themes and Fixes | Tracht Digital"
	},
	updatedAt: "2026-12-02",
	wikipedia: {
		de: "https://de.wikipedia.org/wiki/WooCommerce",
		en: "https://en.wikipedia.org/wiki/WooCommerce"
	},
	keywords: {
		de: [
			"Fehler beheben",
			"Shop erstellen",
			"Theme anpassen"
		],
		en: [
			"Fixing errors",
			"Building shops",
			"Themes"
		]
	},
	articleSlugs: ["lohnt-sich-ein-webshop", "produktpflege-per-handy"],
	sources: [
		SOURCE.childThemes,
		SOURCE.wooGithub,
		SOURCE.shopwareGithub
	],
	content: {
		de: {
			label: "Webauftritt",
			title: "WooCommerce-Shop erstellen, reparieren und anpassen",
			summary: "WooCommerce-Shops baue ich neu, behebe Fehler und passe Themes update-sicher an, mit Sitz in Schwarzenbek bei Hamburg.",
			answer: "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg suche ich Fehler in WooCommerce-Shops an der Ursache, richte neue Shops für den deutschen Markt ein und lege Änderungen am Design in ein Child-Theme, damit sie *das nächste Update überstehen*.",
			situationsTitle: "Wann brauchen Sie Hilfe bei WooCommerce?",
			situations: [
				"Nach einem Update zeigt Ihr Shop eine weiße Seite oder einen kritischen Fehler.",
				"Ihre Kunden brechen im Checkout ab, weil Zahlung oder Versand nicht funktionieren.",
				"Ihr Shop lädt langsam, und niemand weiß, warum."
			],
			offersTitle: "Was übernehme ich bei WooCommerce?",
			offers: [
				{
					id: "fehler-beheben",
					title: "WooCommerce-Fehler beheben",
					text: "Gesucht wird die Ursache, statt nur das Symptom zu überdecken.",
					points: [
						"Weiße Seite oder kritischer Fehler nach Updates",
						"Probleme in Warenkorb, Checkout oder Zahlung",
						"Plugin-Konflikte und langsame Ladezeiten"
					]
				},
				{
					id: "shop-erstellen",
					title: "WooCommerce-Shop erstellen",
					text: "Einrichtung des Shops auf WordPress, bereit für den deutschen Markt.",
					points: [
						"WordPress und WooCommerce einrichten",
						"Produkte anlegen oder importieren",
						"Zahlung, Versand und rechtliche Grundlagen, z. B. mit Germanized"
					]
				},
				{
					id: "theme",
					title: "WooCommerce-Theme anpassen",
					text: "Änderungen kommen in ein Child-Theme, so bleiben Updates möglich.",
					points: [
						"Design passend zur Marke",
						"Produktseiten, Kategorien und Warenkorb",
						"Für Handy und kurze Ladezeiten"
					]
				}
			],
			comparison: SHOP_COMPARISON.de,
			outcomesTitle: "Was haben Sie danach?",
			outcomes: [
				"Ihr Shop läuft wieder, mit klarer Ursache",
				"Ihre Kunden kommen ohne Hürden durch den Checkout",
				"Das Design übersteht das nächste Update"
			],
			boundariesTitle: "Was ist nicht enthalten?",
			boundaries: [
				"Rechtstexte liefert eine Kanzlei oder ein Rechtstexte-Dienst, eingebaut werden sie hier.",
				"Gebühren und Premium-Plugins zahlen Sie direkt an den Anbieter.",
				"Tracht Digital Solutions arbeitet unabhängig und ist kein offizieller Partner von WooCommerce oder Automattic."
			],
			processTitle: "Wie läuft die Arbeit ab?",
			process: [
				"Sie beschreiben kurz das Problem, gern mit Link",
				"Prüfung des Shops mit Ursache und Aufwand",
				"Änderungen werden auf einer Kopie getestet, dann gehen sie live"
			],
			costTitle: COST.de.title,
			costText: COST.de.text,
			referencesHeadline: REFERENCES.de.headline,
			referencesLabel: REFERENCES.de.label,
			faqTitle: "Häufige Fragen zu WooCommerce",
			faq: [
				{
					q: "Wer behebt Fehler in einem WooCommerce-Shop?",
					a: "Die Ursache finde ich (meist ein Plugin, ein Update oder das Theme) und behebe sie."
				},
				{
					q: "Was kostet ein WooCommerce-Shop?",
					a: "Das hängt von Produkten, Zahlungsarten und Design ab. Abgerechnet wird nach Aufwand oder zum Festpreis. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren."
				},
				{
					q: "Bleiben Anpassungen bei Theme-Updates erhalten?",
					a: "Ja, wenn sie in einem Child-Theme stehen. Genau so werden sie eingebaut."
				},
				{
					q: "Für wen ist WooCommerce das richtige Shopsystem?",
					a: "Für Betriebe, die schon WordPress nutzen. Bei großen Sortimenten lohnt der Vergleich mit Shopware 6."
				}
			],
			ctaTitle: "Hilfe für Ihren WooCommerce-Shop anfragen",
			ctaText: "Schreiben Sie kurz, was nicht läuft, und schicken Sie den Link zum Shop mit.",
			ctaButton: "Erstgespräch vereinbaren"
		},
		en: {
			label: "Web presence",
			title: "Building, fixing and customising WooCommerce shops",
			summary: "I build WooCommerce shops, fix errors and customise themes in an update-safe way, based in Schwarzenbek near Hamburg.",
			answer: "At Tracht Digital Solutions, based in Schwarzenbek near Hamburg, I trace errors in WooCommerce shops to their cause, set up new shops for the German market and keep design changes in a child theme, so they *survive the next update*.",
			situationsTitle: "When do you need help with WooCommerce?",
			situations: [
				"After an update your shop shows a white page or a critical error.",
				"Your customers abandon checkout because payment or shipping does not work.",
				"Your shop loads slowly, and nobody knows why."
			],
			offersTitle: "What do I take on for WooCommerce?",
			offers: [
				{
					id: "fix-errors",
					title: "Fixing WooCommerce errors",
					text: "The cause is tracked down instead of covering up the symptom.",
					points: [
						"White page or critical error after updates",
						"Problems in cart, checkout or payment",
						"Plugin conflicts and slow loading times"
					]
				},
				{
					id: "build-shop",
					title: "Building a WooCommerce shop",
					text: "Setting up the shop on WordPress, ready for the German market.",
					points: [
						"Setting up WordPress and WooCommerce",
						"Adding or importing products",
						"Payment, shipping and legal essentials, e.g. with Germanized"
					]
				},
				{
					id: "theme",
					title: "Customising the WooCommerce theme",
					text: "Changes go into a child theme, so updates stay possible.",
					points: [
						"A design that fits the brand",
						"Product pages, categories and cart",
						"Built for phones and short loading times"
					]
				}
			],
			comparison: SHOP_COMPARISON.en,
			outcomesTitle: "What do you have afterwards?",
			outcomes: [
				"Your shop works again, with a clear cause",
				"Your customers get through checkout without obstacles",
				"The design survives the next update"
			],
			boundariesTitle: "What is not included?",
			boundaries: [
				"Legal texts come from a law firm or a legal text service, they are put in place here.",
				"You pay fees and premium plugins to the provider directly.",
				"Tracht Digital Solutions works independently and is not an official partner of WooCommerce or Automattic."
			],
			processTitle: "How does the work run?",
			process: [
				"You describe the problem briefly, a link helps",
				"A review of the shop with cause and effort",
				"Changes are tested on a copy, then they go live"
			],
			costTitle: COST.en.title,
			costText: COST.en.text,
			referencesHeadline: REFERENCES.en.headline,
			referencesLabel: REFERENCES.en.label,
			faqTitle: "Common questions about WooCommerce",
			faq: [
				{
					q: "Who fixes errors in a WooCommerce shop?",
					a: "I find the cause (usually a plugin, an update or the theme) and fix it."
				},
				{
					q: "What does a WooCommerce shop cost?",
					a: "That depends on products, payment methods and design. Work is billed by effort or at a fixed price. Costs only arise once we agree on an assignment."
				},
				{
					q: "Do customisations survive theme updates?",
					a: "Yes, if they live in a child theme. That is how they are built."
				},
				{
					q: "Who is WooCommerce the right shop system for?",
					a: "For businesses that already use WordPress. With a large catalogue it is worth comparing Shopware 6."
				}
			],
			ctaTitle: "Ask for help with your WooCommerce shop",
			ctaText: "Write briefly what is not working and include the link to the shop.",
			ctaButton: "Arrange an initial consultation"
		}
	}
};
// src/lib/platforms/shopware.ts
/** The Shopware 6 page (`/leistungen/shopware`). */
var shopware = {
	id: "shopware",
	name: "Shopware 6",
	kind: "shop",
	slug: "shopware",
	seoTitle: {
		de: "Shopware 6: Shop, Theme & Fehlerbehebung | Tracht Digital",
		en: "Shopware 6: Shops, Themes and Fixes | Tracht Digital"
	},
	updatedAt: "2026-12-02",
	wikipedia: {
		de: "https://de.wikipedia.org/wiki/Shopware",
		en: "https://en.wikipedia.org/wiki/Shopware"
	},
	keywords: {
		de: [
			"Fehler beheben",
			"Shop erstellen",
			"Theme anpassen",
			"Umstieg von Shopware 5"
		],
		en: [
			"Fixing errors",
			"Building shops",
			"Themes",
			"Moving from Shopware 5"
		]
	},
	articleSlugs: ["lohnt-sich-ein-webshop", "produktpflege-per-handy"],
	sources: [
		SOURCE.shopwareEol,
		SOURCE.shopwareMigration,
		SOURCE.shopwareGithub,
		SOURCE.wooGithub
	],
	content: {
		de: {
			label: "Webauftritt",
			title: "Shopware-6-Shop erstellen, reparieren und anpassen",
			summary: "Shopware-6-Shops richte ich ein, behebe Fehler nach Updates und baue Themes, auch beim Umstieg von Shopware 5.",
			answer: "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg richte ich Shopware-6-Shops ein, behebe Fehler nach Updates und baue Themes auf Storefront. Shops auf Shopware 5 ziehen auf Version 6 um, denn für Version 5 gibt es *seit dem 31. Juli 2024 keine Sicherheitsupdates mehr*.",
			situationsTitle: "Wann brauchen Sie Hilfe bei Shopware?",
			situations: [
				"Nach einem Update lädt die Storefront oder die Administration nicht mehr richtig.",
				"Eine Ihrer Erweiterungen verträgt sich nicht mit der neuen Version.",
				"Ihr Shop läuft noch auf Shopware 5, ohne Sicherheitsupdates."
			],
			offersTitle: "Was übernehme ich bei Shopware?",
			offers: [
				{
					id: "fehler-beheben",
					title: "Shopware-6-Fehler beheben",
					text: "Fehler werden systematisch eingegrenzt und an der Ursache behoben.",
					points: [
						"Fehler nach Updates",
						"Konflikte zwischen Erweiterungen",
						"Probleme bei Checkout, Zahlung oder Versand"
					]
				},
				{
					id: "shop-erstellen",
					title: "Shopware-6-Shop erstellen",
					text: "Einrichtung eines neuen Shops oder der Umzug von Shopware 5.",
					points: [
						"Einrichtung und Verkaufskanäle",
						"Produkte anlegen oder importieren",
						"Umstieg mit dem Migrationsassistenten"
					]
				},
				{
					id: "theme",
					title: "Shopware-6-Theme anpassen",
					text: "Das Theme baut auf Storefront auf. So bleiben Updates möglich.",
					points: [
						"Eigenes Theme statt Änderungen am Kern",
						"Farben, Schriften und Layout nach der Marke",
						"Erlebniswelten für Startseite und Aktionen"
					]
				}
			],
			comparison: SHOP_COMPARISON.de,
			outcomesTitle: "Was haben Sie danach?",
			outcomes: [
				"Ihr Shop läuft auf einer unterstützten Version",
				"Sie können Updates wieder planen",
				"Das Design passt zu Ihrer Marke und übersteht Updates"
			],
			boundariesTitle: "Was ist nicht enthalten?",
			boundaries: [
				"Lizenzen für Shopware-Pläne und Erweiterungen zahlen Sie direkt an den Anbieter.",
				"Beim Umstieg von Shopware 5 ziehen die Daten um, Theme und Erweiterungen entstehen neu.",
				"Tracht Digital Solutions arbeitet unabhängig und ist kein offizieller Shopware-Partner."
			],
			processTitle: "Wie läuft die Arbeit ab?",
			process: [
				"Sie beschreiben kurz das Problem, mit Shop-Version, falls bekannt",
				"Prüfung des Shops mit Ursache und Aufwand",
				"Updates werden auf einer Kopie getestet, dann gehen sie live"
			],
			costTitle: COST.de.title,
			costText: COST.de.text,
			referencesHeadline: REFERENCES.de.headline,
			referencesLabel: REFERENCES.de.label,
			faqTitle: "Häufige Fragen zu Shopware 6",
			faq: [
				{
					q: "Shopware 5 bekommt keine Sicherheitsupdates mehr, was jetzt?",
					a: "Die Sicherheitsupdates endeten am 31. Juli 2024. Sinnvoll ist der Umstieg auf Shopware 6: Die Daten ziehen mit dem Migrationsassistenten um, Theme und Erweiterungen entstehen neu."
				},
				{
					q: "Wer behebt Fehler nach einem Shopware-Update?",
					a: "Ob Update, Erweiterung oder Theme den Fehler auslöst, finde ich heraus und behebe die Ursache."
				},
				{
					q: "Was kostet ein Shopware-6-Shop?",
					a: "Das hängt von Sortiment, Design und Erweiterungen ab. Abgerechnet wird nach Aufwand oder zum Festpreis. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren."
				},
				{
					q: "Ist Shopware 6 besser als WooCommerce?",
					a: "Nicht besser, sondern anders: Shopware 6 ist ein eigenständiges Shopsystem, WooCommerce erweitert WordPress."
				}
			],
			ctaTitle: "Hilfe für Ihren Shopware-Shop anfragen",
			ctaText: "Schreiben Sie kurz, was nicht läuft. Shop-Version und Link helfen bei der ersten Einschätzung.",
			ctaButton: "Erstgespräch vereinbaren"
		},
		en: {
			label: "Web presence",
			title: "Building, fixing and customising Shopware 6 shops",
			summary: "I set up Shopware 6 shops, fix errors after updates and build themes, including the move from Shopware 5.",
			answer: "At Tracht Digital Solutions, based in Schwarzenbek near Hamburg, I set up Shopware 6 shops, fix errors after updates and build themes on Storefront. Shops on Shopware 5 move to version 6, because version 5 has had *no security updates since 31 July 2024*.",
			situationsTitle: "When do you need help with Shopware?",
			situations: [
				"After an update the storefront or the administration no longer loads properly.",
				"One of your extensions does not work with the new version.",
				"Your shop still runs on Shopware 5, without security updates."
			],
			offersTitle: "What do I take on for Shopware?",
			offers: [
				{
					id: "fix-errors",
					title: "Fixing Shopware 6 errors",
					text: "Errors are narrowed down systematically and fixed at the cause.",
					points: [
						"Errors after updates",
						"Conflicts between extensions",
						"Problems with checkout, payment or shipping"
					]
				},
				{
					id: "build-shop",
					title: "Building a Shopware 6 shop",
					text: "Setting up a new shop, or moving it over from Shopware 5.",
					points: [
						"Setup and sales channels",
						"Adding or importing products",
						"Moving with the migration assistant"
					]
				},
				{
					id: "theme",
					title: "Customising the Shopware 6 theme",
					text: "The theme builds on Storefront. That keeps updates possible.",
					points: [
						"A dedicated theme instead of changes to the core",
						"Colours, fonts and layout to match the brand",
						"Shopping Experiences for the home page and promotions"
					]
				}
			],
			comparison: SHOP_COMPARISON.en,
			outcomesTitle: "What do you have afterwards?",
			outcomes: [
				"Your shop runs on a supported version",
				"You can plan updates again",
				"The design fits your brand and survives updates"
			],
			boundariesTitle: "What is not included?",
			boundaries: [
				"You pay licences for Shopware plans and extensions to the provider directly.",
				"Moving from Shopware 5 carries the data across; theme and extensions are rebuilt.",
				"Tracht Digital Solutions works independently and is not an official Shopware partner."
			],
			processTitle: "How does the work run?",
			process: [
				"You describe the problem briefly, with the shop version if known",
				"A review of the shop with cause and effort",
				"Updates are tested on a copy, then they go live"
			],
			costTitle: COST.en.title,
			costText: COST.en.text,
			referencesHeadline: REFERENCES.en.headline,
			referencesLabel: REFERENCES.en.label,
			faqTitle: "Common questions about Shopware 6",
			faq: [
				{
					q: "Shopware 5 no longer gets security updates, what now?",
					a: "Security updates ended on 31 July 2024. Moving to Shopware 6 makes sense: the data moves with the migration assistant, while theme and extensions are rebuilt."
				},
				{
					q: "Who fixes errors after a Shopware update?",
					a: "I find out whether the update, an extension or the theme triggers the error and fix the cause."
				},
				{
					q: "What does a Shopware 6 shop cost?",
					a: "That depends on catalogue, design and extensions. Work is billed by effort or at a fixed price. Costs only arise once we agree on an assignment."
				},
				{
					q: "Is Shopware 6 better than WooCommerce?",
					a: "Not better, different: Shopware 6 is a standalone shop system, WooCommerce extends WordPress."
				}
			],
			ctaTitle: "Ask for help with your Shopware shop",
			ctaText: "Write briefly what is not working. The shop version and a link help with the first assessment.",
			ctaButton: "Arrange an initial consultation"
		}
	}
};
// src/lib/platforms/wordpress.ts
/** The WordPress page (`/leistungen/wordpress`). */
var wordpress = {
	id: "wordpress",
	name: "WordPress",
	kind: "cms",
	slug: "wordpress",
	seoTitle: {
		de: "WordPress: Website, Wartung & Fehlerhilfe | Tracht Digital",
		en: "WordPress: Websites, Maintenance and Fixes | Tracht Digital"
	},
	updatedAt: "2026-12-02",
	wikipedia: {
		de: "https://de.wikipedia.org/wiki/WordPress",
		en: "https://en.wikipedia.org/wiki/WordPress"
	},
	keywords: {
		de: [
			"Fehler & Wartung",
			"Relaunch",
			"Themes",
			"Umzug"
		],
		en: [
			"Errors & maintenance",
			"Relaunch",
			"Themes",
			"Migration"
		]
	},
	articleSlugs: ["website-fuenf-dinge-die-fehlen", "konzept-vor-umsetzung"],
	sources: [
		SOURCE.w3techs,
		SOURCE.childThemes,
		SOURCE.wpThemes
	],
	content: {
		de: {
			label: "Webauftritt",
			title: "WordPress-Website erstellen, reparieren und pflegen",
			summary: "WordPress-Websites baue ich neu, behebe Fehler, passe Themes an und übernehme Updates und Pflege, mit Sitz in Schwarzenbek bei Hamburg.",
			answer: "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg bringe ich WordPress-Websites nach Fehlern wieder zum Laufen, spiele Updates mit vorheriger Sicherung ein, baue neue Seiten und ziehe bestehende um. WordPress läuft laut W3Techs auf *40,3 % aller Websites* (September 2026).",
			situationsTitle: "Wann brauchen Sie Hilfe bei WordPress?",
			situations: [
				"Statt Ihrer Website erscheint eine weiße Seite oder ein kritischer Fehler.",
				"Ihre Updates stehen seit Monaten aus, weil danach etwas kaputtgehen könnte.",
				"Ihre Seite ist veraltet, langsam oder auf dem Handy schwer zu bedienen."
			],
			offersTitle: "Was übernehme ich bei WordPress?",
			offers: [
				{
					id: "fehler-beheben",
					title: "Fehler beheben und Wartung",
					text: "Die Ursache wird gefunden, die Seite danach aktuell gehalten.",
					points: [
						"Weiße Seite oder Fehler nach Updates",
						"Updates von WordPress, Themes und Plugins",
						"Sicherung vor jedem Eingriff"
					]
				},
				{
					id: "relaunch",
					title: "Neue Website oder Relaunch",
					text: "Neubau oder Überarbeitung der Seite, mit klarer Struktur.",
					points: [
						"Seiten und Inhalte ordnen",
						"Für Handy und Bildschirm",
						"Grundlagen für Google"
					]
				},
				{
					id: "theme",
					title: "Themes und Templates",
					text: "Anpassungen kommen in ein Child-Theme, so bleiben sie bei Updates erhalten.",
					points: [
						"Bestehendes Theme anpassen",
						"Block-Themes und klassische Themes",
						"Eigenes Theme nach eigenem Design"
					]
				},
				{
					id: "umzug",
					title: "Umzug und Upgrades",
					text: "Umzug der Seite, mit Domain, E-Mail und Weiterleitungen.",
					points: [
						"Vom Baukasten zu WordPress",
						"Umzug zu einem anderen Hoster",
						"Aktuelle PHP-Version"
					]
				}
			],
			comparison: {
				title: "Block-Theme oder klassisches Theme?",
				intro: "Kurz gesagt: Block-Themes werden direkt im Website-Editor bearbeitet, klassische Themes über PHP-Vorlagen und den Customizer.",
				columns: [
					"Kriterium",
					"Block-Theme",
					"Klassisches Theme"
				],
				rows: [
					[
						"Aufbau",
						"Vorlagen aus Blöcken, Einstellungen in der theme.json",
						"PHP-Vorlagen, Einstellungen im Customizer"
					],
					[
						"Bearbeiten",
						"Kopf, Fuß und Vorlagen im Website-Editor",
						"Vieles nur im Code oder in Theme-Optionen"
					],
					[
						"Update-sicher anpassen",
						"Eigene Styles und Vorlagen, bei Bedarf Child-Theme",
						"Child-Theme"
					],
					[
						"Passt, wenn",
						"Layout und Inhalte selbst angepasst werden sollen",
						"eine bestehende Seite stabil weiterlaufen soll"
					]
				]
			},
			outcomesTitle: "Was haben Sie danach?",
			outcomes: [
				"Ihre Seite läuft wieder und bleibt aktuell",
				"Updates mit Sicherung vorher",
				"Eine Seite, die auf dem Handy funktioniert"
			],
			boundariesTitle: "Was ist nicht enthalten?",
			boundaries: [
				"Texte, Bilder und Rechtstexte kommen von Ihnen.",
				"Hosting, Domain und Premium-Plugins zahlen Sie direkt an den Anbieter.",
				"Tracht Digital Solutions arbeitet unabhängig und ist nicht mit WordPress.org oder Automattic verbunden."
			],
			processTitle: "Wie läuft die Arbeit ab?",
			process: [
				"Sie beschreiben kurz das Problem, ein Link genügt",
				"Prüfung der Seite mit Ursache und Aufwand",
				"Vor jedem Eingriff entsteht eine Sicherung"
			],
			costTitle: COST.de.title,
			costText: COST.de.text,
			referencesHeadline: REFERENCES.de.headline,
			referencesLabel: REFERENCES.de.label,
			faqTitle: "Häufige Fragen zu WordPress",
			faq: [
				{
					q: "Eine WordPress-Seite zeigt einen kritischen Fehler, was tun?",
					a: "Meist steckt ein Plugin, das Theme oder ein Update dahinter. Die Ursache finde ich und bringe Ihre Seite wieder zum Laufen."
				},
				{
					q: "Wer übernimmt Updates und Wartung für WordPress?",
					a: "WordPress, Themes und Plugins halte ich aktuell und sichere vorher, nach Bedarf oder als Monatsmodell."
				},
				{
					q: "Was kostet eine WordPress-Website?",
					a: "Das hängt von Umfang und Funktionen ab. Abgerechnet wird nach Aufwand oder zum Festpreis. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren."
				},
				{
					q: "Lässt sich eine Seite vom Baukasten zu WordPress umziehen?",
					a: "Ja. Ihre Inhalte und Bilder werden übernommen, Weiterleitungen sorgen dafür, dass alte Links funktionieren."
				}
			],
			ctaTitle: "Hilfe für Ihre WordPress-Seite anfragen",
			ctaText: "Schreiben Sie kurz, was nicht läuft, und schicken Sie den Link zur Seite mit.",
			ctaButton: "Erstgespräch vereinbaren"
		},
		en: {
			label: "Web presence",
			title: "Building, fixing and maintaining WordPress websites",
			summary: "I build WordPress websites, fix errors, customise themes and take care of updates and upkeep, based in Schwarzenbek near Hamburg.",
			answer: "At Tracht Digital Solutions, based in Schwarzenbek near Hamburg, I get WordPress websites running again after errors, install updates after a backup, build new sites and move existing ones. According to W3Techs, WordPress runs *40.3% of all websites* (September 2026).",
			situationsTitle: "When do you need help with WordPress?",
			situations: [
				"Instead of your website there is a white page or a critical error.",
				"Your updates have been waiting for months because something might break.",
				"Your site is outdated, slow or hard to use on a phone."
			],
			offersTitle: "What do I take on for WordPress?",
			offers: [
				{
					id: "fix-errors",
					title: "Fixing errors and maintenance",
					text: "The cause is found, and the site is kept up to date afterwards.",
					points: [
						"White page or errors after updates",
						"Updates of WordPress, themes and plugins",
						"A backup before every change"
					]
				},
				{
					id: "relaunch",
					title: "New website or relaunch",
					text: "Rebuilding or reworking the site, with a clear structure.",
					points: [
						"Ordering pages and content",
						"Built for phones and screens",
						"Search essentials"
					]
				},
				{
					id: "theme",
					title: "Themes and templates",
					text: "Customisations go into a child theme, so they survive updates.",
					points: [
						"Customising an existing theme",
						"Block themes and classic themes",
						"A dedicated theme, built to a custom design"
					]
				},
				{
					id: "migration",
					title: "Migrations and upgrades",
					text: "Moving the site, with domain, email and redirects.",
					points: [
						"From a site builder to WordPress",
						"Moving to another host",
						"A current PHP version"
					]
				}
			],
			comparison: {
				title: "Block theme or classic theme?",
				intro: "In short: block themes are edited right in the Site Editor, classic themes through PHP templates and the Customizer.",
				columns: [
					"Criterion",
					"Block theme",
					"Classic theme"
				],
				rows: [
					[
						"Structure",
						"Templates made of blocks, settings in theme.json",
						"PHP templates, settings in the Customizer"
					],
					[
						"Editing",
						"Header, footer and templates in the Site Editor",
						"Much of it only in code or theme options"
					],
					[
						"Update-safe changes",
						"Custom styles and templates, a child theme if needed",
						"Child theme"
					],
					[
						"Fits if",
						"layout and content should be adjusted in-house",
						"an existing site should keep running reliably"
					]
				]
			},
			outcomesTitle: "What do you have afterwards?",
			outcomes: [
				"Your site works again, and stays up to date",
				"Updates with a backup first",
				"A site that works on phones"
			],
			boundariesTitle: "What is not included?",
			boundaries: [
				"Copy, images and legal texts come from you.",
				"You pay hosting, domain and premium plugins to the provider directly.",
				"Tracht Digital Solutions works independently and is not affiliated with WordPress.org or Automattic."
			],
			processTitle: "How does the work run?",
			process: [
				"You describe the problem briefly, a link is enough",
				"A review of the site with cause and effort",
				"A backup before every change"
			],
			costTitle: COST.en.title,
			costText: COST.en.text,
			referencesHeadline: REFERENCES.en.headline,
			referencesLabel: REFERENCES.en.label,
			faqTitle: "Common questions about WordPress",
			faq: [
				{
					q: "A WordPress site shows a critical error, what now?",
					a: "Usually a plugin, the theme or an update is behind it. I find the cause and get your site running again."
				},
				{
					q: "Who takes care of WordPress updates and maintenance?",
					a: "I keep WordPress, themes and plugins up to date and back up first, as needed or as a monthly arrangement."
				},
				{
					q: "What does a WordPress website cost?",
					a: "That depends on scope and features. Work is billed by effort or at a fixed price. Costs only arise once we agree on an assignment."
				},
				{
					q: "Can a site move from a site builder to WordPress?",
					a: "Yes. Your content and images are carried over, and redirects keep old links working."
				}
			],
			ctaTitle: "Ask for help with your WordPress site",
			ctaText: "Write briefly what is not working and include the link to the site.",
			ctaButton: "Arrange an initial consultation"
		}
	}
};
// src/lib/platforms/typo3.ts
/** The TYPO3 page (`/leistungen/typo3`). */
var typo3 = {
	id: "typo3",
	name: "TYPO3",
	kind: "cms",
	slug: "typo3",
	seoTitle: {
		de: "TYPO3: Update, Relaunch & Wartung | Tracht Digital",
		en: "TYPO3: Upgrades, Relaunches and Maintenance | Tracht Digital"
	},
	updatedAt: "2026-12-02",
	wikipedia: {
		de: "https://de.wikipedia.org/wiki/TYPO3",
		en: "https://en.wikipedia.org/wiki/TYPO3"
	},
	keywords: {
		de: [
			"Fehler & Wartung",
			"Relaunch",
			"Templates",
			"Upgrade"
		],
		en: [
			"Errors & maintenance",
			"Relaunch",
			"Templates",
			"Upgrades"
		]
	},
	articleSlugs: ["website-fuenf-dinge-die-fehlen", "konzept-vor-umsetzung"],
	sources: [
		SOURCE.typo3News,
		SOURCE.typo3Roadmap,
		SOURCE.typo3Sitepackage
	],
	content: {
		de: {
			label: "Webauftritt",
			title: "TYPO3-Website updaten, reparieren und pflegen",
			summary: "TYPO3-Websites bringe ich auf eine unterstützte Version, behebe Fehler und übernehme die Pflege, mit Sitz in Schwarzenbek bei Hamburg.",
			answer: "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg hebe ich TYPO3-Websites auf eine unterstützte Version, behebe Fehler und übernehme Seiten, die eine Agentur nicht mehr betreut. Für TYPO3 v12 gibt es *seit dem 1. Mai 2026 keine Community-Updates mehr*.",
			situationsTitle: "Wann brauchen Sie Hilfe bei TYPO3?",
			situations: [
				"Ihre Seite läuft noch auf TYPO3 v12 oder älter.",
				"Nach einem Update funktioniert eine Extension nicht mehr.",
				"Die Agentur, die Ihre Seite gebaut hat, betreut sie nicht mehr."
			],
			offersTitle: "Was übernehme ich bei TYPO3?",
			offers: [
				{
					id: "fehler-beheben",
					title: "Fehler beheben und Wartung",
					text: "Fehler werden gefunden, TYPO3 bleibt mit Sicherheitsupdates aktuell.",
					points: [
						"Fehler im Backend oder Frontend",
						"Extensions nach Updates reparieren",
						"Sicherung vor jedem Eingriff"
					]
				},
				{
					id: "relaunch",
					title: "Neue Website oder Relaunch",
					text: "Die Seite wird neu aufgesetzt, mit aktuellem TYPO3 und einem Backend, das die Redaktion gut bedienen kann.",
					points: [
						"Seitenbaum und Inhalte neu ordnen",
						"Für Handy und Bildschirm",
						"Weiterleitungen für alte Adressen"
					]
				},
				{
					id: "templates",
					title: "Templates und Extensions",
					text: "Templates entstehen in einem eigenen Site-Package, getrennt vom TYPO3-Kern.",
					points: [
						"Fluid-Templates im Site-Package",
						"Extensions prüfen, anpassen oder ersetzen",
						"Eigene Inhaltselemente für die Redaktion"
					]
				},
				{
					id: "upgrade",
					title: "Upgrades und Umzug",
					text: "Die Installation wird Schritt für Schritt auf eine aktuelle LTS-Version gehoben.",
					points: [
						"Upgrade auf TYPO3 v13 oder v14 LTS",
						"Extensions vorher prüfen",
						"Umzug auf einen neuen Server"
					]
				}
			],
			comparison: {
				title: "TYPO3-Versionen und ihr Support",
				intro: "Kurz gesagt: TYPO3 v12 bekommt seit Mai 2026 keine Community-Updates mehr. Unterstützt werden v13 LTS und v14 LTS.",
				columns: [
					"Version",
					"Stand",
					"Was das bedeutet"
				],
				rows: [
					[
						"TYPO3 v11 LTS",
						"Community-Support endete im Oktober 2024",
						"Upgrade dringend einplanen"
					],
					[
						"TYPO3 v12 LTS",
						"Seit dem 1. Mai 2026 keine Community-Updates",
						"Upgrade planen oder übergangsweise kostenpflichtiges ELTS"
					],
					[
						"TYPO3 v13 LTS",
						"Sicherheitsupdates bis Ende 2027",
						"Unterstützt, nächster Schritt ist v14"
					],
					[
						"TYPO3 v14 LTS",
						"Sicherheitsupdates bis Juni 2029",
						"Aktuelle Version für neue Projekte"
					]
				]
			},
			outcomesTitle: "Was haben Sie danach?",
			outcomes: [
				"Ihre Seite läuft auf einer unterstützten Version",
				"Sicherheitsupdates kommen wieder regelmäßig",
				"Sie haben einen Ansprechpartner, auch ohne die alte Agentur"
			],
			boundariesTitle: "Was ist nicht enthalten?",
			boundaries: [
				"ELTS und Premium-Extensions zahlen Sie direkt an den Anbieter.",
				"Sehr alte Extensions werden nach Absprache ersetzt.",
				"Tracht Digital Solutions arbeitet unabhängig und ist kein offizieller TYPO3-Partner."
			],
			processTitle: "Wie läuft die Arbeit ab?",
			process: [
				"Link und TYPO3-Version genügen für den Start",
				"Prüfung der Installation mit Weg und Aufwand",
				"Das Upgrade entsteht auf einer Kopie und wird getestet"
			],
			costTitle: COST.de.title,
			costText: COST.de.text,
			referencesHeadline: REFERENCES.de.headline,
			referencesLabel: REFERENCES.de.label,
			faqTitle: "Häufige Fragen zu TYPO3",
			faq: [
				{
					q: "Muss eine Seite von TYPO3 v12 upgraden?",
					a: "Ja, möglichst bald: Seit dem 1. Mai 2026 gibt es keine Community-Updates mehr für v12. Kostenpflichtiges ELTS verschafft Zeit, ersetzt das Upgrade aber nicht."
				},
				{
					q: "Funktionieren Extensions nach dem Upgrade noch?",
					a: "Das wird vorher für jede Extension geprüft. Was nicht mehr gepflegt wird, wird angepasst oder ersetzt."
				},
				{
					q: "Was kostet ein TYPO3-Upgrade?",
					a: "Das hängt von Version, Extensions und Templates ab. Nach der Prüfung stehen Aufwand oder Festpreis fest. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren."
				},
				{
					q: "Übernimmt Tracht Digital Solutions TYPO3-Seiten einer anderen Agentur?",
					a: "Ja. Nach einem Überblick über die Installation geht es um Fehler, Updates und Weiterentwicklung."
				}
			],
			ctaTitle: "TYPO3-Upgrade anfragen",
			ctaText: "Schicken Sie den Link und die TYPO3-Version. Danach erfahren Sie, welcher Upgrade-Weg passt.",
			ctaButton: "Erstgespräch vereinbaren"
		},
		en: {
			label: "Web presence",
			title: "Upgrading, fixing and maintaining TYPO3 websites",
			summary: "I bring TYPO3 websites onto a supported version, fix errors and take over the upkeep, based in Schwarzenbek near Hamburg.",
			answer: "At Tracht Digital Solutions, based in Schwarzenbek near Hamburg, I bring TYPO3 websites to a supported version, fix errors and take over sites an agency no longer looks after. TYPO3 v12 has had *no community updates since 1 May 2026*.",
			situationsTitle: "When do you need help with TYPO3?",
			situations: [
				"Your site still runs on TYPO3 v12 or older.",
				"An extension stopped working after an update.",
				"The agency that built your site no longer looks after it."
			],
			offersTitle: "What do I take on for TYPO3?",
			offers: [
				{
					id: "fix-errors",
					title: "Fixing errors and maintenance",
					text: "Errors are found, and TYPO3 stays current with security updates.",
					points: [
						"Errors in backend or frontend",
						"Repairing extensions after updates",
						"A backup before every change"
					]
				},
				{
					id: "relaunch",
					title: "New website or relaunch",
					text: "The site is rebuilt, on current TYPO3, with a backend the editors can work with.",
					points: [
						"Reorganising the page tree and content",
						"Built for phones and screens",
						"Redirects for old addresses"
					]
				},
				{
					id: "templates",
					title: "Templates and extensions",
					text: "Templates live in a site package of their own, separate from the TYPO3 core.",
					points: [
						"Fluid templates in a site package",
						"Checking, adapting or replacing extensions",
						"Custom content elements for the editors"
					]
				},
				{
					id: "upgrade",
					title: "Upgrades and migrations",
					text: "The installation is raised step by step to a current LTS version.",
					points: [
						"Upgrading to TYPO3 v13 or v14 LTS",
						"Checking extensions first",
						"Moving to a new server"
					]
				}
			],
			comparison: {
				title: "TYPO3 versions and their support",
				intro: "In short: TYPO3 v12 has had no community updates since May 2026. v13 LTS and v14 LTS are supported.",
				columns: [
					"Version",
					"Status",
					"What it means"
				],
				rows: [
					[
						"TYPO3 v11 LTS",
						"Community support ended in October 2024",
						"Plan the upgrade urgently"
					],
					[
						"TYPO3 v12 LTS",
						"No community updates since 1 May 2026",
						"Plan the upgrade or use paid ELTS for now"
					],
					[
						"TYPO3 v13 LTS",
						"Security updates until the end of 2027",
						"Supported, the next step is v14"
					],
					[
						"TYPO3 v14 LTS",
						"Security updates until June 2029",
						"The current version for new projects"
					]
				]
			},
			outcomesTitle: "What do you have afterwards?",
			outcomes: [
				"Your site runs on a supported version",
				"Security updates arrive regularly again",
				"You have one point of contact, even without the old agency"
			],
			boundariesTitle: "What is not included?",
			boundaries: [
				"You pay ELTS and premium extensions to the provider directly.",
				"Very old extensions are replaced by agreement.",
				"Tracht Digital Solutions works independently and is not an official TYPO3 partner."
			],
			processTitle: "How does the work run?",
			process: [
				"The link and the TYPO3 version are enough to start",
				"A review of the installation with the way forward and the effort",
				"The upgrade is built on a copy and tested"
			],
			costTitle: COST.en.title,
			costText: COST.en.text,
			referencesHeadline: REFERENCES.en.headline,
			referencesLabel: REFERENCES.en.label,
			faqTitle: "Common questions about TYPO3",
			faq: [
				{
					q: "Does a site need to upgrade from TYPO3 v12?",
					a: "Yes, as soon as possible: there have been no community updates for v12 since 1 May 2026. Paid ELTS buys time but does not replace the upgrade."
				},
				{
					q: "Do extensions still work after the upgrade?",
					a: "Every extension is checked beforehand. Whatever is no longer maintained is adapted or replaced."
				},
				{
					q: "What does a TYPO3 upgrade cost?",
					a: "That depends on the version, extensions and templates. After the review the effort or a fixed price is clear. Costs only arise once we agree on an assignment."
				},
				{
					q: "Does Tracht Digital Solutions take over TYPO3 sites from another agency?",
					a: "Yes. After an overview of the installation, the work covers errors, updates and further development."
				}
			],
			ctaTitle: "Ask for a TYPO3 upgrade",
			ctaText: "Send the link and the TYPO3 version. You then hear which upgrade path fits.",
			ctaButton: "Arrange an initial consultation"
		}
	}
};
// src/lib/platforms/strato.ts
/** The STRATO page (`/leistungen/strato`). */
var strato = {
	id: "strato",
	name: "STRATO",
	kind: "builder",
	slug: "strato",
	seoTitle: {
		de: "STRATO-Website: Hilfe & Umzug zu WordPress | Tracht Digital",
		en: "STRATO Websites: Help and Moving to WordPress | Tracht Digital"
	},
	updatedAt: "2026-12-02",
	wikipedia: {
		de: "https://de.wikipedia.org/wiki/Strato_AG",
		en: "https://en.wikipedia.org/wiki/Strato_AG"
	},
	keywords: {
		de: [
			"Baukasten-Hilfe",
			"Relaunch",
			"Gestaltung",
			"Umzug zu WordPress"
		],
		en: [
			"Builder help",
			"Relaunch",
			"Design",
			"Moving to WordPress"
		]
	},
	articleSlugs: ["website-fuenf-dinge-die-fehlen", "konzept-vor-umsetzung"],
	sources: [
		SOURCE.stratoBuilder,
		SOURCE.stratoWordpress,
		SOURCE.childThemes
	],
	content: {
		de: {
			label: "Webauftritt",
			title: "Hilfe für STRATO-Websites, vom Baukasten bis WordPress",
			summary: "Homepage-Baukasten oder WordPress bei STRATO? Bei Aufbau, Fehlern und Design helfe ich, ebenso beim Umzug zu WordPress.",
			answer: "Bei Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg helfe ich bei STRATO-Websites im Homepage-Baukasten und mit WordPress: beim Aufbau, bei Fehlern, bei der Gestaltung und *beim Umzug zu WordPress*.",
			situationsTitle: "Wann brauchen Sie Hilfe bei STRATO?",
			situations: [
				"Ihre Seite im Homepage-Baukasten ist online, sieht aber nach Standardvorlage aus.",
				"Ihre WordPress-Seite bei STRATO zeigt Fehler oder lädt langsam.",
				"Der Baukasten kann nicht, was Sie brauchen."
			],
			offersTitle: "Was übernehme ich bei STRATO?",
			offers: [
				{
					id: "fehler-beheben",
					title: "Fehler beheben und Pflege",
					text: "Hilfe bei Problemen mit Baukasten, WordPress und Einstellungen.",
					points: [
						"Menüs und Seitenstruktur im Baukasten",
						"Fehler und Updates bei WordPress",
						"Domain, SSL und E-Mail prüfen"
					]
				},
				{
					id: "relaunch",
					title: "Neue Website oder Relaunch",
					text: "Die Seite wird im Baukasten neu aufgebaut oder mit WordPress umgesetzt.",
					points: [
						"Struktur und Inhalte ordnen",
						"Gestaltung passend zum Betrieb",
						"Für Handy und Bildschirm"
					]
				},
				{
					id: "vorlagen",
					title: "Vorlagen und Gestaltung",
					text: "Vorlage, Farben, Schriften und Bilder werden angepasst, bei WordPress mit einem Child-Theme.",
					points: [
						"Passende Vorlage auswählen",
						"Farben und Schriften nach der Marke",
						"Alle Seiten im gleichen Aufbau und Stil"
					]
				},
				{
					id: "umzug",
					title: "Umzug zu WordPress",
					text: "Stößt der Baukasten an Grenzen, zieht die Seite zu WordPress um.",
					points: [
						"Inhalte und Bilder übernehmen",
						"Domain und E-Mail mitnehmen",
						"Weiterleitungen für alte Adressen"
					]
				}
			],
			comparison: {
				title: "STRATO Homepage-Baukasten oder WordPress?",
				intro: "Kurz gesagt: Der Baukasten bringt Vorlagen und Technik fertig mit. WordPress bietet mehr Gestaltung und Funktionen, braucht aber Pflege.",
				columns: [
					"Kriterium",
					"Homepage-Baukasten",
					"WordPress, z. B. mit Hosting für WordPress"
				],
				rows: [
					[
						"Einstieg",
						"Vorlage wählen und Inhalte einfügen",
						"Theme, Plugins und Struktur einrichten"
					],
					[
						"Technik",
						"STRATO kümmert sich um die Technik",
						"Braucht Updates: Hosting für WordPress aktualisiert WordPress automatisch"
					],
					[
						"Gestaltung",
						"Vorlagen des Baukastens",
						"Viele Themes oder ein eigenes Design"
					],
					[
						"Shop",
						"Über den SmartWebshop",
						"Über Plugins, z. B. WooCommerce"
					],
					[
						"Passt, wenn",
						"schnell eine übersichtliche Seite gebraucht wird",
						"mehr Gestaltung oder Funktionen gebraucht werden"
					]
				]
			},
			outcomesTitle: "Was haben Sie danach?",
			outcomes: [
				"Ihre Seite sieht nach Ihrem Betrieb aus, nicht nach Vorlage",
				"Fehler sind behoben, mit klarer Ursache",
				"Ein Umzug zu WordPress, bei dem Domain und E-Mail mitkommen"
			],
			boundariesTitle: "Was ist nicht enthalten?",
			boundaries: [
				"Ihre Verträge und Tarife bleiben bei STRATO.",
				"Nicht jede Baukasten-Funktion lässt sich eins zu eins nachbauen, das wird vorher geklärt.",
				"Tracht Digital Solutions arbeitet unabhängig und ist kein Partner von STRATO."
			],
			processTitle: "Wie läuft die Arbeit ab?",
			process: [
				"Sie beschreiben kurz, was Sie nutzen und was nicht klappt, ein Link genügt",
				"Prüfung der Seite mit Weg und Aufwand",
				"Vor einem Umzug werden alle Inhalte gesichert"
			],
			costTitle: COST.de.title,
			costText: COST.de.text,
			referencesHeadline: REFERENCES.de.headline,
			referencesLabel: REFERENCES.de.label,
			faqTitle: "Häufige Fragen zu STRATO-Websites",
			faq: [
				{
					q: "Hilft Tracht Digital Solutions auch beim STRATO Homepage-Baukasten?",
					a: "Ja. Vorlage, Seiten und Einstellungen werden eingerichtet, dazu erhalten Sie eine Einweisung, damit Sie die Seite selbst pflegen können."
				},
				{
					q: "Wann lohnt sich der Wechsel vom Baukasten zu WordPress?",
					a: "Wenn Funktionen, Gestaltung oder ein Shop gebraucht werden, die der Baukasten nicht bietet. Sonst bleibt der Baukasten oft die einfachere Lösung."
				},
				{
					q: "Kann die Domain bei STRATO bleiben?",
					a: "Ja. Ihre Domain kann bei STRATO bleiben und auf die neue Seite zeigen oder mit umziehen."
				},
				{
					q: "Was kostet die Hilfe bei einer STRATO-Website?",
					a: "Abgerechnet wird nach Aufwand oder zum Festpreis. Kosten entstehen erst, wenn wir einen Auftrag vereinbaren. Ihr STRATO-Tarif läuft wie bisher direkt über STRATO."
				}
			],
			ctaTitle: "Hilfe für Ihre STRATO-Website anfragen",
			ctaText: "Schreiben Sie kurz, ob Sie den Baukasten oder WordPress nutzen und was die Seite können soll. Ein Link genügt.",
			ctaButton: "Erstgespräch vereinbaren"
		},
		en: {
			label: "Web presence",
			title: "Help with STRATO websites, from site builder to WordPress",
			summary: "STRATO website builder or WordPress at STRATO? I help with setup, errors and design, and with moving to WordPress.",
			answer: "At Tracht Digital Solutions, based in Schwarzenbek near Hamburg, I help with STRATO websites on the Homepage-Baukasten website builder and on WordPress: with setup, errors, design and *moving to WordPress*.",
			situationsTitle: "When do you need help with STRATO?",
			situations: [
				"Your website builder site is online but looks like a stock template.",
				"Your WordPress site at STRATO shows errors or loads slowly.",
				"The builder cannot do what you need."
			],
			offersTitle: "What do I take on for STRATO?",
			offers: [
				{
					id: "fix-errors",
					title: "Fixing errors and upkeep",
					text: "Help with problems in the builder, in WordPress and with settings.",
					points: [
						"Menus and page structure in the builder",
						"WordPress errors and updates",
						"Checking domain, SSL and email"
					]
				},
				{
					id: "relaunch",
					title: "New website or relaunch",
					text: "The site is rebuilt in the builder or moved onto WordPress.",
					points: [
						"Ordering structure and content",
						"A design that suits the business",
						"Built for phones and screens"
					]
				},
				{
					id: "templates",
					title: "Templates and design",
					text: "Template, colours, fonts and images are adjusted, on WordPress with a child theme.",
					points: [
						"Choosing a suitable template",
						"Colours and fonts to match the brand",
						"Every page in the same layout and style"
					]
				},
				{
					id: "migration",
					title: "Moving to WordPress",
					text: "When the builder reaches its limits, the site moves to WordPress.",
					points: [
						"Carrying over content and images",
						"Taking domain and email along",
						"Redirects for old addresses"
					]
				}
			],
			comparison: {
				title: "STRATO website builder or WordPress?",
				intro: "In short: the builder comes with templates and technology ready to go. WordPress offers more design and features but needs upkeep.",
				columns: [
					"Criterion",
					"Homepage-Baukasten (website builder)",
					"WordPress, e.g. with WordPress hosting"
				],
				rows: [
					[
						"Getting started",
						"Pick a template and add content",
						"Set up theme, plugins and structure"
					],
					[
						"Technology",
						"STRATO takes care of the technology",
						"Needs updates: STRATO's WordPress hosting updates WordPress automatically"
					],
					[
						"Design",
						"The builder's templates",
						"Many themes or a custom design"
					],
					[
						"Shop",
						"Via the SmartWebshop",
						"Via plugins, e.g. WooCommerce"
					],
					[
						"Fits if",
						"a clear site is needed quickly",
						"more design or features are needed"
					]
				]
			},
			outcomesTitle: "What do you have afterwards?",
			outcomes: [
				"Your site looks like your business, not like a template",
				"Errors are fixed, with a clear cause",
				"A move to WordPress in which domain and email come along"
			],
			boundariesTitle: "What is not included?",
			boundaries: [
				"Your contracts and plans stay with STRATO.",
				"Not every builder feature can be rebuilt one to one, that is clarified first.",
				"Tracht Digital Solutions works independently and is not a STRATO partner."
			],
			processTitle: "How does the work run?",
			process: [
				"You note briefly what you use and what is not working, a link is enough",
				"A review of the site with the way forward and the effort",
				"All content is backed up before a move"
			],
			costTitle: COST.en.title,
			costText: COST.en.text,
			referencesHeadline: REFERENCES.en.headline,
			referencesLabel: REFERENCES.en.label,
			faqTitle: "Common questions about STRATO websites",
			faq: [
				{
					q: "Does Tracht Digital Solutions also help with the STRATO website builder?",
					a: "Yes. Template, pages and settings are set up, and you get a walkthrough so you can maintain the site yourself."
				},
				{
					q: "When is it worth moving from the builder to WordPress?",
					a: "When features, design or a shop are needed that the builder does not offer. Otherwise the builder is often the simpler option."
				},
				{
					q: "Can the domain stay at STRATO?",
					a: "Yes. Your domain can stay at STRATO and point to the new site, or move along."
				},
				{
					q: "What does help with a STRATO website cost?",
					a: "Work is billed by effort or at a fixed price. Costs only arise once we agree on an assignment. Your STRATO plan stays billed by STRATO."
				}
			],
			ctaTitle: "Ask for help with your STRATO website",
			ctaText: "Write briefly whether you use the website builder or WordPress and what the site should do. A link is enough.",
			ctaButton: "Arrange an initial consultation"
		}
	}
};
// src/lib/platforms.ts
/**
* Journal articles a platform page may point to, with committed link text.
*
* The labels are this site's words for the link, not the articles' titles
* (those are the blog's copy and addressed its readers formally): a link has
* to read right in this site's neutral voice.
*/
var JOURNAL_ARTICLES = {
	"website-fuenf-dinge-die-fehlen": {
		de: "Fünf Dinge, die auf vielen Websites fehlen",
		en: "Five things many websites are missing"
	},
	"lohnt-sich-ein-webshop": {
		de: "Lohnt sich ein Webshop für ein Ladengeschäft?",
		en: "Is an online shop worth it for a local business?"
	},
	"produktpflege-per-handy": {
		de: "Produktpflege muss nicht am Schreibtisch hängen",
		en: "Product upkeep does not have to be tied to a desk"
	},
	"konzept-vor-umsetzung": {
		de: "Warum ein Konzept billiger ist als ein zweiter Versuch",
		en: "Why a concept is cheaper than a second attempt"
	}
};
var platformDefinitions = [
	woocommerce,
	shopware,
	wordpress,
	typo3,
	strato
];
/** `/leistungen/<slug>` or `/en/services/<slug>`. */
function platformHref(platform, lang) {
	return lang === "de" ? `/leistungen/${platform.slug}` : `/en/services/${platform.slug}`;
}
/** The platform served under this slug, if any. Slugs are the same in both trees. */
function getPlatformBySlug(slug) {
	if (!slug) return void 0;
	return platformDefinitions.find((platform) => platform.slug === slug);
}
// src/lib/projects.ts
var PROJECTS_SLUG = {
	de: "/projekte",
	en: "/en/projects"
};
function projectsHref(lang) {
	return PROJECTS_SLUG[lang];
}
/** The "Stand" line, `dateModified` and the sitemap's `lastmod`. Raise it when the page's copy changes. */
var PROJECTS_UPDATED_AT = "2026-11-09";
var caseEntry = (card) => ({
	kind: "case",
	key: `case:${card.id}`,
	card
});
var projectEntry = (project) => ({
	kind: "project",
	key: `project:${project.id}`,
	project
});
var demoEntry = (demo) => ({
	kind: "demo",
	key: `demo:${demo.definition.id}`,
	demo
});
var studyEntry = (study) => ({
	kind: "study",
	key: `study:${study.id}`,
	study
});
/**
* The tiles on the home page: client work first, then one own project, running
* demos, and one design study last. A demo host that is down gives its place
* to the next piece of work, so the grid stays full.
*/
function selectHomeProjects(pool, limit = 6) {
	const cases = pool.cases.map(caseEntry);
	const [firstProject, ...moreProjects] = pool.projects.map(projectEntry);
	const [firstStudy, ...moreStudies] = pool.studies.map(studyEntry);
	const demos = pool.demos.map(demoEntry);
	const leading = [...cases, ...firstProject ? [firstProject] : []].slice(0, limit);
	const closing = firstStudy && leading.length < limit ? [firstStudy] : [];
	const room = limit - leading.length - closing.length;
	const filling = [
		...demos,
		...moreProjects,
		...moreStudies
	].slice(0, Math.max(room, 0));
	return [
		...leading,
		...filling,
		...closing
	];
}
var projectsCopy = {
	de: {
		home: {
			headline: "Projekte und",
			headlineAccent: "Referenzen.",
			more: "Mehr Projekte"
		},
		page: {
			back: "Zurück zur Startseite",
			backNav: "Seitenpfad",
			home: "Startseite",
			name: "Projekte und Referenzen",
			headline: "Projekte und",
			headlineAccent: "Referenzen.",
			answer: "Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg zeigt hier Kundenprojekte, eigene Projekte, Beispielseiten und Designstudien. Jede Kachel nennt ihre Herkunft.",
			jump: "Zu den Gruppen springen",
			ctaLead: "Ein eigenes Projekt besprechen",
			cta: "Erstgespräch vereinbaren"
		},
		groups: {
			cases: {
				title: "Kundenprojekte",
				lead: "Abgeschlossene Arbeit, veröffentlicht mit Freigabe."
			},
			own: {
				title: "Eigene Projekte",
				lead: "Eigene Programme und Seiten, veröffentlicht oder in Entwicklung."
			},
			demos: {
				title: "Beispielseiten",
				lead: "Laufende Demos zum Durchklicken, keine Kundenaufträge."
			},
			studies: {
				title: "Designstudien",
				lead: "Entwürfe für erfundene Marken, keine Kundenaufträge."
			}
		}
	},
	en: {
		home: {
			headline: "Projects and",
			headlineAccent: "references.",
			more: "More projects"
		},
		page: {
			back: "Back to the home page",
			backNav: "Breadcrumb",
			home: "Home",
			name: "Projects and references",
			headline: "Projects and",
			headlineAccent: "references.",
			answer: "Tracht Digital Solutions, based in Schwarzenbek near Hamburg, shows client projects, own projects, example sites and design studies here. Every tile states its origin.",
			jump: "Jump to a group",
			ctaLead: "Discuss a project of your own",
			cta: "Arrange an initial consultation"
		},
		groups: {
			cases: {
				title: "Client projects",
				lead: "Finished work, published with approval."
			},
			own: {
				title: "Own projects",
				lead: "Own programs and pages, released or in development."
			},
			demos: {
				title: "Example sites",
				lead: "Running demos to click through, not client work."
			},
			studies: {
				title: "Design studies",
				lead: "Drafts for invented brands, not client work."
			}
		}
	}
};
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-KFV6H645.js
function escapeXml(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function renderSectionedSitemapIndex(entries) {
	return "<?xml version=\"1.0\" encoding=\"UTF-8\"?><sitemapindex xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">" + entries.map((e) => `<sitemap><loc>${escapeXml(e.loc)}</loc>${e.lastmod ? `<lastmod>${escapeXml(e.lastmod)}</lastmod>` : ""}</sitemap>`).join("") + "</sitemapindex>";
}
function newestDay(dates) {
	let newest;
	for (const raw of dates) {
		const day = (raw ?? "").slice(0, 10);
		if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) continue;
		if (!newest || day > newest) newest = day;
	}
	return newest;
}
function serializeJsonLd(data) {
	return JSON.stringify(data).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
function renderSitemapUrl(url) {
	const alternates = url.alternates ? `<xhtml:link rel="alternate" hreflang="de-DE" href="${escapeXml(url.alternates.de)}"/><xhtml:link rel="alternate" hreflang="en-GB" href="${escapeXml(url.alternates.en)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(url.alternates.de)}"/>` : "";
	const image = url.image ? `<image:image><image:loc>${escapeXml(url.image.loc)}</image:loc><image:title>${escapeXml(url.image.title)}</image:title></image:image>` : "";
	return `<url><loc>${escapeXml(url.loc)}</loc>` + alternates + image + (url.lastmod ? `<lastmod>${escapeXml(url.lastmod)}</lastmod>` : "") + (url.changefreq ? `<changefreq>${escapeXml(url.changefreq)}</changefreq>` : "") + (url.priority !== void 0 ? `<priority>${url.priority.toFixed(1)}</priority>` : "") + "</url>";
}
function renderUrlset(urls) {
	return "<?xml version=\"1.0\" encoding=\"UTF-8\"?><urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:xhtml=\"http://www.w3.org/1999/xhtml\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\">" + urls.map(renderSitemapUrl).join("") + "</urlset>";
}
function defineSitemapSections(sections) {
	const sectionPath = (section) => `/sitemap-${section}.xml`;
	return {
		sections,
		isSection: (value) => sections.includes(value ?? ""),
		sectionPath,
		paths: [
			"/sitemap-index.xml",
			"/sitemap-0.xml",
			...sections.map(sectionPath)
		]
	};
}
var NAVY = "#050f68";
var BORDEAUX = "#820933";
var CORAL = "#ff7a9c";
var SAND = "#f4efe6";
var SCHEMES = [
	[
		NAVY,
		CORAL,
		BORDEAUX,
		"#ffffff"
	],
	[
		SAND,
		NAVY,
		CORAL,
		NAVY
	],
	[
		BORDEAUX,
		CORAL,
		NAVY,
		"#ffffff"
	],
	[
		"#0b0a07",
		CORAL,
		NAVY,
		"#ffffff"
	],
	[
		SAND,
		BORDEAUX,
		NAVY,
		BORDEAUX
	],
	[
		NAVY,
		"#ffffff",
		CORAL,
		CORAL
	]
];
function placeholderHash(seed) {
	const text = String(seed);
	let h = 0x811c9dc5;
	for (let i = 0; i < text.length; i++) {
		h ^= text.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return h >>> 0;
}
function tdsPlaceholderSvg({ seed, width = 1200, height = 750, monogram }) {
	const h = placeholderHash(seed);
	const [ground, main, second, line] = SCHEMES[h % SCHEMES.length];
	const u = Math.min(width, height);
	const flipX = h >> 3 & 1;
	const flipY = h >> 4 & 1;
	const x = (value) => flipX ? width - value : value;
	const y = (value) => flipY ? height - value : value;
	const capW = u * .95;
	const capH = u * .36;
	const capX = x(width * .72) - capW / 2;
	const capY = y(height * .78) - capH / 2;
	const rings = [
		1,
		2,
		3,
		4
	].map((step) => {
		const off = step * u * .022;
		return `<rect x="${(capX - off).toFixed(1)}" y="${(capY - off).toFixed(1)}" width="${capW.toFixed(1)}" height="${capH.toFixed(1)}" rx="${(capH / 2).toFixed(1)}" fill="none" stroke="${line}" stroke-opacity="${(.42 - step * .07).toFixed(2)}" stroke-width="${(u * .004).toFixed(1)}"/>`;
	}).join("");
	const capsule = `<rect x="${capX.toFixed(1)}" y="${capY.toFixed(1)}" width="${capW.toFixed(1)}" height="${capH.toFixed(1)}" rx="${(capH / 2).toFixed(1)}" fill="${main}"/>`;
	const r = u * (.32 + (h >> 6) % 12 / 100);
	const cx = x(0);
	const cy = y(0);
	const quarter = `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${second}"/><circle cx="${cx}" cy="${cy}" r="${(r * 1.28).toFixed(1)}" fill="none" stroke="${line}" stroke-opacity="0.3" stroke-width="${(u * .004).toFixed(1)}"/>`;
	const barH = u * .022;
	const barLeft = flipX ? width * .08 : width * .6;
	const barTop = flipY ? height * .84 : height * .14;
	const bars = [
		[
			0,
			u * .2,
			line
		],
		[
			u * .225,
			u * .09,
			main
		],
		[
			u * .34,
			u * .045,
			second
		]
	].map(([offset, w, colour]) => `<rect x="${(barLeft + offset).toFixed(1)}" y="${barTop.toFixed(1)}" width="${w.toFixed(1)}" height="${barH.toFixed(1)}" rx="${(barH / 2).toFixed(1)}" fill="${colour}"/>`).join("");
	const letters = monogram?.trim().slice(0, 2);
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice"><rect width="${width}" height="${height}" fill="${ground}"/>${quarter}${rings}${capsule}${bars}${letters ? `<text x="${width / 2}" y="${height / 2}" dy=".35em" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="${(u * .34).toFixed(1)}" fill="${line}" fill-opacity="0.9">${escapeXml(letters)}</text>` : ""}</svg>`;
}
function tdsPlaceholder(options) {
	return `data:image/svg+xml,${encodeURIComponent(tdsPlaceholderSvg(options))}`;
}
// src/lib/copyRules.ts
/**
* Words the site never says (decided 2026-09-21): "echt" and "wirklich", in any
* inflection. A claim that something is REAL or TRULY so is the one claim a
* visitor cannot check.
*
* Enforced in three places, one per way a word can reach a page:
* - committed copy: `bannedWords.test.ts`;
* - panel overrides: `cms.ts` refuses a string that contains one and keeps the
*   committed default, so a block saved before the rule cannot bring it back;
* - everything rendered: `npm run audit:seo`.
*
* No imports — `cms.ts` sits at the bottom of the module graph.
*/
var BANNED_WORDS = /\b(echt|wirklich)[a-zäöüß]*/i;
function hasBannedWord(text) {
	return BANNED_WORDS.test(text);
}
// src/lib/cms.ts
/** JSON object, excluding arrays and `null`. */
function isRecord$1(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
/**
* Validate an appended list item for which no committed value exists.
*
* An existing item can safely inherit a missing or invalid field from the
* item at the same index in `fallback`. An appended item cannot: inventing
* `0` for a malformed price or `""` for a missing title would publish data
* that exists in neither source. Scalars are therefore required and valid;
* list fields may be omitted and become an empty list (the structured CMS
* deliberately omits service tags, while the renderer safely accepts `[]`).
*/
function validateNewListItem(schema, candidate) {
	if (typeof schema === "string") return typeof candidate === "string" && candidate.trim() !== "" && !hasBannedWord(candidate) ? {
		value: candidate,
		valid: true
	} : {
		value: schema,
		valid: false
	};
	if (typeof schema === "number") return typeof candidate === "number" && Number.isFinite(candidate) ? {
		value: candidate,
		valid: true
	} : {
		value: schema,
		valid: false
	};
	if (typeof schema === "boolean") return typeof candidate === "boolean" ? {
		value: candidate,
		valid: true
	} : {
		value: schema,
		valid: false
	};
	if (Array.isArray(schema)) {
		if (!Array.isArray(candidate)) return {
			value: schema,
			valid: false
		};
		if (candidate.length === 0) return {
			value: [],
			valid: true
		};
		if (schema.length === 0) return {
			value: schema,
			valid: false
		};
		const items = [];
		for (const candidateItem of candidate) {
			const item = validateNewListItem(schema[0], candidateItem);
			if (!item.valid) return {
				value: schema,
				valid: false
			};
			items.push(item.value);
		}
		return {
			value: items,
			valid: true
		};
	}
	if (isRecord$1(schema)) {
		if (!isRecord$1(candidate)) return {
			value: schema,
			valid: false
		};
		const value = {};
		const keys = Object.keys(schema);
		if (keys.length === 0) return {
			value: schema,
			valid: false
		};
		for (const key of keys) {
			if (!Object.prototype.hasOwnProperty.call(candidate, key)) {
				if (Array.isArray(schema[key])) {
					value[key] = [];
					continue;
				}
				return {
					value: schema,
					valid: false
				};
			}
			const child = validateNewListItem(schema[key], candidate[key]);
			if (!child.valid) return {
				value: schema,
				valid: false
			};
			value[key] = child.value;
		}
		return {
			value,
			valid: true
		};
	}
	return {
		value: schema,
		valid: false
	};
}
/**
* Validate one CMS value against its local fallback and merge recursively.
*
* The fallback doubles as the runtime schema: strings stay strings, arrays
* stay arrays and object keys not known locally never reach a component.
* Empty strings/lists mean "no override" because the editor starts a missing
* block at `{}`; letting an untouched empty control win would silently erase
* the baked copy.
*/
function mergeCmsValue(fallback, candidate) {
	if (typeof fallback === "string") return typeof candidate === "string" && candidate.trim() !== "" && !hasBannedWord(candidate) ? {
		value: candidate,
		applied: true
	} : {
		value: fallback,
		applied: false
	};
	if (typeof fallback === "number") return typeof candidate === "number" && Number.isFinite(candidate) ? {
		value: candidate,
		applied: true
	} : {
		value: fallback,
		applied: false
	};
	if (typeof fallback === "boolean") return typeof candidate === "boolean" ? {
		value: candidate,
		applied: true
	} : {
		value: fallback,
		applied: false
	};
	if (Array.isArray(fallback)) {
		if (!Array.isArray(candidate) || candidate.length === 0) return {
			value: fallback,
			applied: false
		};
		if (fallback.length === 0) return {
			value: fallback,
			applied: false
		};
		const merged = [];
		for (let index = 0; index < candidate.length; index += 1) {
			if (index >= fallback.length) {
				const item = validateNewListItem(fallback[0], candidate[index]);
				if (!item.valid) return {
					value: fallback,
					applied: false
				};
				merged.push(item.value);
				continue;
			}
			const item = mergeCmsValue(fallback[index], candidate[index]);
			if (!item.applied) return {
				value: fallback,
				applied: false
			};
			merged.push(item.value);
		}
		return {
			value: merged,
			applied: true
		};
	}
	if (isRecord$1(fallback)) {
		if (!isRecord$1(candidate)) return {
			value: fallback,
			applied: false
		};
		let merged = fallback;
		let applied = false;
		for (const key of Object.keys(fallback)) {
			if (!Object.prototype.hasOwnProperty.call(candidate, key)) continue;
			const child = mergeCmsValue(fallback[key], candidate[key]);
			if (!child.applied) continue;
			if (!applied) merged = { ...fallback };
			merged[key] = child.value;
			applied = true;
		}
		return {
			value: merged,
			applied
		};
	}
	return {
		value: fallback,
		applied: false
	};
}
/**
* Fetch every saved content block for a language, memoised so the dozen
* section components rendering one page share a single request. Returns `{}`
* on any failure or in demo mode.
*
* **The memo is generation-scoped, not module-scoped.** A plain module-level
* `Map` was right while this site was a static build — one process, one fetch
* per language, then exit. Under SSR the same `Map` lives as long as the
* server does, so the site would answer with the blocks it read at boot
* forever, and a cache rebuild would faithfully re-render that stale content
* and report success. `contentCache.invalidate()` runs before any render a
* rebuild performs; see `src/lib/cache.ts`.
*/
async function fetchBlocks(lang) {
	return memoisedOr(`landing:${lang}`, async () => {
		const url = new URL(`${contentApiBase()}/landing`);
		url.searchParams.set("lang", lang);
		return (await readContentJson(url)).blocks ?? {};
	}, {}, `content blocks (${lang})`);
}
/**
* Resolve one section's content: validated API fields merged over the baked
* default. A block is deliberately allowed to be partial: the Website-CMS
* creates a missing block from `{}`, so its first save contains only controls
* the editor actually touched.
*/
async function cmsFor(section, lang, fallback) {
	const block = (await fetchBlocks(lang))[section];
	if (!isRecord$1(block)) return fallback;
	return mergeCmsValue(fallback, block).value;
}
// src/lib/references.ts
/** Absolute URL of a journal article in one language. */
function articleUrl(slug, lang) {
	return lang === "de" ? `${siteConfig.blogUrl}/${slug}` : `${siteConfig.blogUrl}/en/${slug}`;
}
var referenceCases = [
	{
		id: "product-data-pipeline",
		services: [
			"web-presence",
			"process",
			"solutions"
		],
		articleSlug: null,
		disclosure: "anonymous",
		siteUrl: null,
		previewAllowed: false,
		content: {
			de: {
				title: "Produktdaten, die sich selbst pflegen",
				context: "Onlinehandel mit großem, wachsendem Sortiment",
				challenge: "Daten aus vielen Quellen und Formaten, Regeln, die sich häufig ändern, und mehrere Zielsysteme mit eigenen Anforderungen: Von Hand ließ sich das Sortiment nicht mehr zuverlässig pflegen.",
				solution: "Eine modulare Datenpipeline führt die Daten zusammen, prüft sie auf Plausibilität und Dubletten und hält Fehler in nachvollziehbaren Listen fest. Jedes Zielsystem erhält aus demselben Datenstand seine eigene, regelbasierte Ausgabe; die Regeln sind konfigurierbar statt fest programmiert.",
				result: "Ein kompletter Durchlauf dauert rund 10 bis 20 Minuten. Das Sortiment ist während der mehrjährigen Betreuung um ein Vielfaches gewachsen, ohne dass die Pipeline neu gebaut werden musste.",
				metric: ""
			},
			en: {
				title: "Product data that maintains itself",
				context: "Online retail with a large, growing catalogue",
				challenge: "Data from many sources and formats, rules that change often and several target systems with their own requirements: the catalogue could no longer be maintained reliably by hand.",
				solution: "A modular data pipeline merges the data, checks it for plausibility and duplicates and records errors in traceable lists. Each target system receives its own rule-based output from the same data set; the rules are configurable rather than hard-coded.",
				result: "A full run takes around 10 to 20 minutes. The catalogue grew several times over during years of support without the pipeline having to be rebuilt.",
				metric: ""
			}
		}
	},
	{
		id: "hof-meerheck",
		services: ["web-presence"],
		articleSlug: null,
		disclosure: "named",
		siteUrl: "https://hof-meerheck.de/",
		previewAllowed: true,
		platforms: ["wordpress"],
		content: {
			de: {
				title: "Eine bestehende Webseite, wieder auf dem Stand",
				context: "Schäferei mit eigener Direktvermarktung",
				challenge: "Die Webseite war über die Jahre stehen geblieben: ein veralteter Stand, Fehler im Detail, auf dem Telefon umständlich zu bedienen und für die Suche nicht aufgestellt.",
				solution: "Übernahme der bestehenden Seite und Überarbeitung: aktueller Stand, ausgebessertes Design, behobene Fehler, eine Darstellung, die auf dem Telefon funktioniert, und die Grundlagen für die Auffindbarkeit. Seither läuft die Wartung über mich, zusammen mit den E-Mail-Postfächern.",
				result: "Die Seite bleibt aktuell, ohne dass der Betrieb sich darum kümmern muss. Bei technischen Fragen gibt es einen Ansprechpartner statt einer Suche nach Zuständigkeiten.",
				metric: ""
			},
			en: {
				title: "An existing website, brought back up to date",
				context: "Sheep farm selling directly to its customers",
				challenge: "The website had stood still over the years: out of date, faults in the detail, awkward to use on a phone and not set up to be found.",
				solution: "Taking the existing site over and reworking it: current again, the design repaired, the faults fixed, a layout that works on a phone, and the groundwork for being found. The upkeep has run through me since, along with the email accounts.",
				result: "The site stays current without the business having to attend to it. For technical questions there is one point of contact instead of a hunt for who is responsible.",
				metric: ""
			}
		}
	},
	{
		id: "astera",
		services: ["web-presence"],
		articleSlug: null,
		disclosure: "named",
		siteUrl: "https://astera.one/",
		previewAllowed: true,
		platforms: ["typo3"],
		content: {
			de: {
				title: "Eine zweisprachige Firmenwebsite auf TYPO3 14",
				context: "Astera GbR, Software-Audits und individuelle Softwareentwicklung",
				challenge: "Für die Leistungen der Astera GbR fehlte ein Webauftritt auf Deutsch und Englisch, den das Team selbst pflegen kann.",
				solution: "Neubau auf TYPO3 14 LTS mit eigenem Sitepackage: Seitenvorlagen, Inhaltselemente, Scroll-Szenen und ein Anfrageformular mit eigenem Backend-Modul. Automatische Tests prüfen Darstellung und Barrierefreiheit.",
				result: "Beide Sprachfassungen werden im TYPO3-Backend gepflegt. Anfragen kommen gesammelt im Backend an.",
				metric: ""
			},
			en: {
				title: "A bilingual company website on TYPO3 14",
				context: "Astera GbR, software audits and custom software development",
				challenge: "Astera GbR needed a website in German and English for its services that the team can maintain itself.",
				solution: "A new build on TYPO3 14 LTS with its own site package: page templates, content elements, scroll scenes and an enquiry form with its own backend module. Automated tests check layout and accessibility.",
				result: "Both language versions are maintained in the TYPO3 backend. Enquiries arrive in one place in the backend.",
				metric: ""
			}
		}
	}
];
/**
* The cases shown on one service's detail page, with their links resolved.
*
* Returns a fresh array every call: the result is merged with CMS values by
* `resolveServiceContent`, and handing out a shared object would let one
* request's override leak into the next.
*/
function referencesForService(service, lang) {
	return referenceCases.filter((entry) => entry.services.includes(service)).map((entry) => resolveCase(entry, lang));
}
/**
* The cases shown on one platform page — named cases only.
*
* The `disclosure` check is not redundant with the test: it is the rule itself,
* applied where the page asks, so a future anonymous case that is given a
* `platforms` list by mistake still cannot appear (see
* `ReferenceCase.platforms`).
*/
function referencesForPlatform(platform, lang) {
	return referenceCases.filter((entry) => entry.disclosure === "named" && entry.platforms?.includes(platform)).map((entry) => resolveCase(entry, lang));
}
function resolveCase(entry, lang) {
	return {
		...entry.content[lang],
		...entry.articleSlug ? { articleUrl: articleUrl(entry.articleSlug, lang) } : {},
		...entry.siteUrl ? { siteUrl: entry.siteUrl } : {}
	};
}
// src/lib/services.ts
/**
* Single source of truth for service identity, order, routes and local content.
* One file per service under `services/`, listed here in display order.
* The CMS may override every content field, but never ids, slugs, keywords,
* images or prices used in structured data. References come from
* `references.ts`; no customer story is published until a real, approved case
* exists there.
*
* ### The order (since 2026-10-06)
*
* Kundenportale & Verwaltungspanels first: the site's focus moved to building
* a business its own panel, and to digitalization in general. Then the
* digitalization services — simplify, sort, build — and the web presence
* last. It stays the service the shop system and CMS pages belong to; it is
* simply no longer the headline (it stood first from 2026-09-15 to 10-05).
*
* ### Copy rules
*
* - Neutral voice since 2026-10-12: no "du", no "Sie" (see addressForm.test.ts).
* - **Short and clear** (asked for 2026-09-15): three points per list, one
*   statement per line, no filler.
* - `summary` is the visible card text and the detail page's hero lead, and
*   describes the page in its JSON-LD. The `<meta name="description">` is
*   `seoDescription` since 2026-11-11 (a panel edit of `summary` no longer
*   reaches it). Both stay between 81 and 160 characters in BOTH languages,
*   which `services.test.ts` measures.
*/
var serviceDefinitions = [
	{
		id: "panels",
		number: "01",
		cmsKey: "service_panels",
		slug: {
			de: "kundenportale",
			en: "customer-portals"
		},
		seoTitle: {
			de: "Kundenportal & Verwaltungspanel erstellen lassen | Tracht Digital",
			en: "Customer Portal & Admin Panel Development | Tracht Digital"
		},
		seoDescription: {
			de: "Kundenportal und Verwaltungspanel erstellen lassen: Aufträge, Kunden und Termine in einem System. Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg.",
			en: "Customer portal and admin panel development: orders, customers and appointments in one system. Tracht Digital Solutions based in Schwarzenbek near Hamburg."
		},
		updatedAt: "2026-12-02",
		keywords: {
			de: [
				"Kundenportal",
				"Projektmanagement",
				"Automatisierung",
				"Verwaltungspanel"
			],
			en: [
				"Customer portal",
				"Project management",
				"Automation",
				"Admin panel"
			]
		},
		tagline: {
			de: "Betrieb strukturieren, vom Projekt bis zur Automatisierung",
			en: "Structure the business, from projects to automation"
		},
		image: "/images/services/05-kundenportale-editorial.webp",
		fallback: {
			de: {
				label: "Alle Leistungen",
				title: "Kundenportale & Verwaltungspanels",
				summary: "Projekte, Kunden, Aufträge und Unterlagen in einer Weboberfläche, mit Zugängen für Ihr Team und Ihre Kunden und automatischen Erinnerungen.",
				intro: "Laufen in Ihrem Betrieb Tabellen, Mails und Notizen nebeneinander? Ein Panel bringt *Struktur* hinein: Projekte, Aufgaben, Kunden und Unterlagen an einem Ort, wiederkehrende Schritte laufen automatisch. Ihr Team sieht, was zu tun ist, Ihre Kunden finden ihre Unterlagen selbst. Grundlage ist ein erprobtes System, das Tracht Digital Solutions selbst einsetzt, kein Neubau von null.",
				situationsTitle: "Wann lohnt sich ein Kundenportal?",
				situations: [
					"Ihre Aufträge und Kundendaten liegen verteilt in Tabellen, Mails und Ordnern.",
					"Ihre Kunden fragen nach Informationen, die sie selbst abrufen könnten.",
					"Ihnen fehlt ein Überblick über den aktuellen Stand."
				],
				responsibilitiesTitle: "Was kann ein Panel für Ihren Betrieb?",
				responsibilities: [
					"Projektmanagement, Kunden, Aufträge und Unterlagen in einem System",
					"Automatisierungen für wiederkehrende Schritte, z. B. Erinnerungen und Status-Mails",
					"Rollen und sichere Logins für Team und Kunden",
					"Datenübernahme, Einführung und laufende Betreuung"
				],
				outcomesTitle: "Was ändert sich im Alltag?",
				outcomes: [
					"Sie sehen den aktuellen Stand auf einen Blick",
					"Sie finden alle wichtigen Informationen an einem Ort, auch mobil",
					"Ihre Kunden erledigen Anfragen selbst im Portal"
				],
				boundariesTitle: "Was ist nicht enthalten?",
				boundaries: ["Buchhaltung und Lohn bleiben in Ihren bewährten Programmen.", "Was ein fertiges Programm gut kann, wird nicht nachgebaut."],
				processTitle: "Wie entsteht Ihr Panel?",
				process: [
					"Abläufe und Rollen erfassen",
					"Mit dem Wichtigsten starten, dann erweitern",
					"Einführen, schulen und weiter betreuen"
				],
				priceLabel: "Preis",
				priceText: "Auf Anfrage. Bei festem Umfang gibt es Festpreise für einzelne Ausbaustufen.",
				referencesLabel: "Veröffentlicht nur mit Freigabe der Kunden.",
				referencesHeadline: "Einblicke aus der Praxis",
				references: [],
				ctaTitle: "Verwaltungspanel anfragen",
				ctaText: "Im Erstgespräch sehen Sie, wie ein Panel für Ihren Betrieb aussehen kann.",
				ctaButton: "Erstgespräch vereinbaren"
			},
			en: {
				label: "All services",
				title: "Customer Portals & Admin Panels",
				summary: "Projects, customers, orders and documents in one web interface, with logins for your team and your customers and automatic reminders.",
				intro: "Does your business run spreadsheets, emails and notes side by side? A panel brings *structure*: projects, tasks, customers and documents in one place, recurring steps run automatically. Your team sees what needs doing, your customers find their documents themselves. It is built on a proven system that Tracht Digital Solutions runs itself, not from scratch.",
				situationsTitle: "When is a customer portal worth it?",
				situations: [
					"Your orders and customer data are spread across spreadsheets, emails and folders.",
					"Your customers ask for information they could look up themselves.",
					"You lack an overview of where things stand."
				],
				responsibilitiesTitle: "What can a panel do for your business?",
				responsibilities: [
					"Project management, customers, orders and documents in one system",
					"Automation for recurring steps, e.g. reminders and status emails",
					"Roles and secure logins for team and customers",
					"Data migration, rollout and ongoing support"
				],
				outcomesTitle: "What changes day to day?",
				outcomes: [
					"You see where things stand at a glance",
					"You find all important information in one place, on mobile too",
					"Your customers handle requests themselves in the portal"
				],
				boundariesTitle: "What is not included?",
				boundaries: ["Accounting and payroll stay in the programs you already trust.", "What a ready-made program does well is not rebuilt."],
				processTitle: "How is your panel built?",
				process: [
					"Capture workflows and roles",
					"Start with what matters most, then extend",
					"Roll out, train and keep supporting"
				],
				priceLabel: "Price",
				priceText: "On request. Once the scope is set, fixed prices for single stages.",
				referencesLabel: "Published only with the client's approval.",
				referencesHeadline: "Examples from practice",
				references: [],
				ctaTitle: "Ask about an admin panel",
				ctaText: "In an initial consultation you see what a panel for your business can look like.",
				ctaButton: "Arrange an initial consultation"
			}
		}
	},
	{
		id: "process",
		number: "02",
		cmsKey: "service_process",
		slug: {
			de: "prozessoptimierung",
			en: "process-optimization"
		},
		seoTitle: {
			de: "Digitale Buchführung & Projektmanagement | Tracht Digital",
			en: "Digital Bookkeeping & Project Management | Tracht Digital"
		},
		seoDescription: {
			de: "Abläufe digitalisieren: digitale Buchführung, Projektmanagement und passende Werkzeuge im Betrieb einführen. Tracht Digital Solutions bei Hamburg.",
			en: "Digitalizing workflows: digital bookkeeping, project management and the right tools brought into the business. Tracht Digital Solutions near Hamburg."
		},
		updatedAt: "2026-12-02",
		keywords: {
			de: [
				"Digitale Buchführung",
				"Projektmanagement",
				"Prozessoptimierung",
				"Automatisierung"
			],
			en: [
				"Digital bookkeeping",
				"Project management",
				"Process optimization",
				"Automation"
			]
		},
		tagline: {
			de: "Digitale Buchführung und Projektmanagement einführen",
			en: "Introduce digital bookkeeping and project management"
		},
		image: "/images/services/02-prozesse-editorial.webp",
		fallback: {
			de: {
				label: "Alle Leistungen",
				title: "Abläufe digitalisieren",
				summary: "Digitale Werkzeuge in Ihrem Betrieb einbinden, zum Beispiel digitale Buchführung oder ein Projektmanagementsystem, samt passender Abläufe.",
				intro: "Meist reicht ein passendes Werkzeug, *richtig eingebunden*: Belege und Rechnungen laufen digital in die Buchführung, Projekte und Aufgaben stehen in einem System statt in Mails. Auswahl, Einrichtung und die Einführung in Ihrem Team gehören dazu.",
				situationsTitle: "Welche Abläufe lohnen sich zu digitalisieren?",
				situations: [
					"Ihre Belege und Rechnungen wandern auf Papier oder per Mail hin und her.",
					"Projekte und Aufgaben stehen in Mails, auf Zetteln und in Köpfen.",
					"Sie tippen dieselben Daten mehrfach ein."
				],
				responsibilitiesTitle: "Was gehört zur Digitalisierung eines Ablaufs?",
				responsibilities: [
					"Digitale Buchführung einbinden: Belege, Rechnungen, Übergabe an die Kanzlei",
					"Projektmanagementsystem auswählen, einrichten und im Team einführen",
					"Bestehende Abläufe mit dem Team aufnehmen, Zeitfresser und Fehlerquellen finden",
					"Einen einfacheren Ablauf einrichten, mit passender Automatisierung"
				],
				outcomesTitle: "Was ist danach anders?",
				outcomes: [
					"Sie geben Daten nur noch einmal ein",
					"Abtippfehler fallen weg",
					"Belege und Aufgaben finden Sie im System statt im Postfach"
				],
				boundariesTitle: "Was ist nicht enthalten?",
				boundaries: ["Die Buchführung selbst und die Steuerberatung bleiben bei Ihrer Kanzlei.", "Nicht jeder Sonderfall lohnt eine Automatisierung."],
				processTitle: "Wie läuft die Umstellung ab?",
				process: [
					"Ablauf mitverfolgen und dokumentieren",
					"Die größten Zeitfresser zuerst angehen",
					"Einführen und bei Bedarf nachbessern"
				],
				priceLabel: "Preis",
				priceText: "Auf Anfrage. Sobald Ablauf und Ziel klar sind, gibt es einen Festpreis.",
				referencesLabel: "Veröffentlicht nur mit Freigabe der Kunden.",
				referencesHeadline: "Einblicke aus der Praxis",
				references: [],
				ctaTitle: "Welcher Ablauf kostet jede Woche Zeit?",
				ctaText: "Eine kurze Beschreibung genügt. Im Erstgespräch sehen Sie, ob sich eine Vereinfachung lohnt.",
				ctaButton: "Erstgespräch vereinbaren"
			},
			en: {
				label: "All services",
				title: "Digitalizing Workflows",
				summary: "Bringing digital tools into your business, for example digital bookkeeping or a project management system, with the workflows to match.",
				intro: "Usually one fitting tool is enough, *properly integrated*: receipts and invoices flow digitally into the bookkeeping, projects and tasks live in one system instead of in emails. Selection, setup and onboarding your team are part of it.",
				situationsTitle: "Which workflows are worth digitalizing?",
				situations: [
					"Your receipts and invoices travel back and forth on paper or by email.",
					"Projects and tasks live in emails, on notes and in people's heads.",
					"You type the same data in more than once."
				],
				responsibilitiesTitle: "What does digitalizing a workflow include?",
				responsibilities: [
					"Integrate digital bookkeeping: receipts, invoices, hand-over to the accountant",
					"Choose a project management system, set it up and introduce it to the team",
					"Map existing workflows with the team, find time sinks and error sources",
					"Set up a simpler workflow, with the right automation"
				],
				outcomesTitle: "What is different afterwards?",
				outcomes: [
					"You enter data only once",
					"Typing errors disappear",
					"You find receipts and tasks in the system, not in your inbox"
				],
				boundariesTitle: "What is not included?",
				boundaries: ["The bookkeeping itself and tax advice stay with your accountant.", "Not every exception is worth automating."],
				processTitle: "How does the switch work?",
				process: [
					"Follow the workflow and document it",
					"Tackle the biggest time sinks first",
					"Roll it out and refine it"
				],
				priceLabel: "Price",
				priceText: "On request. Once the workflow and the goal are clear, there is a fixed price.",
				referencesLabel: "Published only with the client's approval.",
				referencesHeadline: "Examples from practice",
				references: [],
				ctaTitle: "Which routine costs time every week?",
				ctaText: "A short description is enough. In an initial consultation you see whether simplifying it pays off.",
				ctaButton: "Arrange an initial consultation"
			}
		}
	},
	{
		id: "consulting",
		number: "03",
		cmsKey: "service_consulting",
		slug: {
			de: "beratung-konzeption",
			en: "consulting-planning"
		},
		seoTitle: {
			de: "IT- & Digitalisierungsberatung, Konzeption | Tracht Digital",
			en: "IT & Digital Consulting and Planning | Tracht Digital"
		},
		seoDescription: {
			de: "IT- und Digitalisierungsberatung für Betriebe: was digital gebraucht wird, was es kostet, womit es losgeht. Tracht Digital Solutions mit Sitz in Schwarzenbek.",
			en: "IT and digitalization consulting for businesses: what is needed, what it costs, where to start. Tracht Digital Solutions based in Schwarzenbek near Hamburg."
		},
		updatedAt: "2026-12-02",
		keywords: {
			de: [
				"Bedarf klären",
				"Fachwissen",
				"Konzeption",
				"Fahrplan"
			],
			en: [
				"Needs assessment",
				"Expertise",
				"Concept",
				"Roadmap"
			]
		},
		tagline: {
			de: "Klären, was gebraucht wird, mit Fachwissen und Konzept",
			en: "Work out what is needed, with expertise and a plan"
		},
		image: "/images/services/01-beratung-editorial.webp",
		fallback: {
			de: {
				label: "Alle Leistungen",
				title: "Beratung & Konzeption",
				summary: "Was Ihr Betrieb digital braucht, was es kostet und womit Sie anfangen: geklärt, bevor Sie etwas kaufen oder bauen lassen.",
				intro: "Bevor etwas gekauft oder gebaut wird, steht eine Frage: *Was wird gebraucht?* Die Beratung geht von Ihren Abläufen und Ihrer vorhandenen Technik aus, nicht von einem Produkt. Am Ende wissen Sie, was sich lohnt, was es kostet und was zuerst kommt. Manchmal lautet die Antwort: noch nicht.",
				situationsTitle: "Wann hilft eine IT-Beratung?",
				situations: [
					"Sie haben viele Ideen, aber keine Reihenfolge.",
					"Sie möchten eine größere Anschaffung vorher prüfen lassen.",
					"Mehrere Systeme oder Anbieter müssen zusammenarbeiten."
				],
				responsibilitiesTitle: "Was umfasst die Beratung?",
				responsibilities: [
					"Bedarf klären: was Ihr Betrieb digital braucht und was nicht",
					"Ziele, Abläufe und vorhandene Technik aufnehmen",
					"Möglichkeiten und Kosten verständlich vergleichen",
					"Konzept mit umsetzbarem Fahrplan"
				],
				outcomesTitle: "Was haben Sie nach der Beratung in der Hand?",
				outcomes: [
					"Sie wissen, womit Sie anfangen",
					"Sie kennen die Kosten, bevor Sie entscheiden",
					"Sie kaufen keine Software, die Sie nicht brauchen"
				],
				boundariesTitle: "Was ist nicht enthalten?",
				boundaries: ["Beratung ersetzt keinen Anwalt und keine Steuerberatung.", "Die Umsetzung wird getrennt vereinbart."],
				processTitle: "Wie läuft die Beratung ab?",
				process: [
					"Ausgangslage und Ziel aufnehmen",
					"Möglichkeiten bewerten",
					"Fahrplan festhalten, dann umsetzen oder übergeben"
				],
				priceLabel: "Preis",
				priceText: "Auf Anfrage. Für ein klar abgegrenztes Konzept gibt es einen Festpreis.",
				referencesLabel: "Veröffentlicht nur mit Freigabe der Kunden.",
				referencesHeadline: "Einblicke aus der Praxis",
				references: [],
				ctaTitle: "Beratung anfragen",
				ctaText: "Eine kurze Schilderung Ihrer Lage genügt. Im Erstgespräch klären wir, welche Frage zuerst dran ist.",
				ctaButton: "Erstgespräch vereinbaren"
			},
			en: {
				label: "All services",
				title: "Consulting & Planning",
				summary: "What your business needs digitally, what it costs and where to start: settled before you buy anything or have it built.",
				intro: "Before anything is bought or built, there is one question: *what is needed?* The consulting starts from your workflows and the technology you already have, not from a product. At the end you know what pays off, what it costs and what comes first. Sometimes the answer is: not yet.",
				situationsTitle: "When does IT consulting help?",
				situations: [
					"You have plenty of ideas, but no order to them.",
					"You want a larger investment checked first.",
					"Several systems or suppliers have to work together."
				],
				responsibilitiesTitle: "What does the consulting cover?",
				responsibilities: [
					"Work out what your business needs digitally, and what not",
					"Capture goals, workflows and existing technology",
					"Compare options and costs in plain language",
					"Concept with an actionable roadmap"
				],
				outcomesTitle: "What do you have after the consulting?",
				outcomes: [
					"You know where to start",
					"You know the costs before you decide",
					"You do not buy software you do not need"
				],
				boundariesTitle: "What is not included?",
				boundaries: ["Consulting does not replace a lawyer or tax adviser.", "Implementation is agreed separately."],
				processTitle: "How does the consulting work?",
				process: [
					"Capture the situation and the goal",
					"Weigh the options",
					"Write down the roadmap, then build or hand over"
				],
				priceLabel: "Price",
				priceText: "On request. A clearly bounded concept gets a fixed price.",
				referencesLabel: "Published only with the client's approval.",
				referencesHeadline: "Examples from practice",
				references: [],
				ctaTitle: "Ask for a consultation",
				ctaText: "A short description of your situation is enough. In the initial consultation we settle which question comes first.",
				ctaButton: "Arrange an initial consultation"
			}
		}
	},
	{
		id: "solutions",
		number: "04",
		cmsKey: "service_solutions",
		slug: {
			de: "individuelle-loesungen",
			en: "tailored-solutions"
		},
		seoTitle: {
			de: "Auftragsprogrammierung & Automatisierung | Tracht Digital",
			en: "Custom Programming & Automation | Tracht Digital"
		},
		seoDescription: {
			de: "Auftragsprogrammierung, Excel-Tools und Datenanalyse für Betriebe: Skripte übernehmen Datenpflege und Klickarbeit. Tracht Digital Solutions bei Hamburg.",
			en: "Custom programming, Excel tools and data analysis for businesses: scripts take over data handling and clicking. Tracht Digital Solutions near Hamburg."
		},
		updatedAt: "2026-12-07",
		keywords: {
			de: [
				"Auftragsprogrammierung",
				"Automatisierung",
				"Excel-Tools",
				"Datenanalyse"
			],
			en: [
				"Contract programming",
				"Automation",
				"Excel tools",
				"Data analysis"
			]
		},
		tagline: {
			de: "Tools und Skripte statt Handarbeit",
			en: "Tools and scripts instead of manual work"
		},
		image: "/images/services/03-loesungen-editorial.webp",
		fallback: {
			de: {
				label: "Alle Leistungen",
				title: "Individuelle Lösungen",
				summary: "Auftragsprogrammierung für Betriebe: Tools, Skripte und Excel-Lösungen übernehmen Datenverarbeitung, Auswertungen und Klickarbeit.",
				intro: "Daten abtippen, Listen abgleichen, jeden Tag dieselben Klicks: Solche Arbeit kann ein Tool oder Skript übernehmen. Es wird in Ihrem Auftrag entwickelt, passend zu Ihrem Ablauf. Soll Ihr Team weiter mit Excel arbeiten, werden bestehende Excel-Tools modernisiert oder neue Tabellen und Tools in Excel gebaut. Ihre vorhandene Technik bleibt, ergänzt wird *nur, was fehlt*.",
				situationsTitle: "Wann lohnt sich eine eigene Lösung?",
				situations: [
					"Sie tippen Daten ab oder klicken jeden Tag dieselben Schritte.",
					"Ihre Programme arbeiten nicht zusammen.",
					"Ihre Standardsoftware kann eine Besonderheit Ihres Betriebs nicht.",
					"Ihr Betrieb hängt an einer gewachsenen Excel-Datei, die kaum noch jemand durchschaut.",
					"Sie haben viele Daten, aber keine Auswertung, die Ihre Fragen beantwortet."
				],
				responsibilitiesTitle: "Was kann ich für Sie programmieren?",
				responsibilities: [
					"Auftragsprogrammierung: Tools und Automatisierungsskripte für Datenverarbeitung und Klickarbeit",
					"Excel-Tools modernisieren oder neu erstellen: Tabellen, Formeln, Auswertungen",
					"Datenanalyse und Verarbeitung großer oder unübersichtlicher Datenmengen",
					"Schnittstellen zwischen vorhandenen Programmen",
					"Abwägen: Standardprodukt, Schnittstelle oder Eigenbau",
					"Entwicklung und Test nach klarer Aufgabenstellung",
					"Übergabe, Dokumentation und weitere Betreuung"
				],
				outcomesTitle: "Was haben Sie danach?",
				outcomes: [
					"Stumpfe Handarbeit erledigt ein Skript",
					"Ihre Programme arbeiten zusammen",
					"Ihre Excel-Datei rechnet nachvollziehbar und lässt sich weiter pflegen",
					"Auswertungen aus Ihren eigenen Daten beantworten Ihre Fragen",
					"Lesbarer, dokumentierter Quellcode"
				],
				boundariesTitle: "Was ist nicht enthalten?",
				boundaries: ["Bewährte Standardsoftware wird nicht ohne Grund neu gebaut.", "Schnittstellen gehen nur so weit, wie die Anbieter sie zulassen."],
				processTitle: "Wie entsteht die Lösung?",
				process: [
					"Ziele und vorhandene Technik erfassen",
					"In klaren Etappen bauen und testen",
					"Einführen und weiter betreuen"
				],
				priceLabel: "Preis",
				priceText: "Auf Anfrage. Bei festem Umfang gibt es Festpreise für einzelne Etappen.",
				referencesLabel: "Veröffentlicht nur mit Freigabe der Kunden.",
				referencesHeadline: "Einblicke aus der Praxis",
				references: [],
				ctaTitle: "Ein Tool für Ihren Ablauf anfragen",
				ctaText: "Eine kurze Beschreibung Ihres Ablaufs genügt. Im Erstgespräch klären wir, was sich automatisieren lässt.",
				ctaButton: "Erstgespräch vereinbaren"
			},
			en: {
				label: "All services",
				title: "Tailored Solutions",
				summary: "Contract programming for businesses: tools, scripts and Excel solutions take over data handling, reports and repetitive clicking.",
				intro: "Typing data over, matching lists, the same clicks every day: a tool or script can take over that work. It is developed to your order, fitted to your workflow. If your team should keep working in Excel, existing Excel tools are modernised or new spreadsheets and tools are built in Excel. Your existing technology stays; only *what is missing* is added.",
				situationsTitle: "When is a custom solution worth it?",
				situations: [
					"You type data over or click the same steps every day.",
					"Your programs do not work together.",
					"Your standard software cannot handle a quirk of your business.",
					"Your business depends on an Excel file that has grown until hardly anyone understands it.",
					"You have plenty of data but no report that answers your questions."
				],
				responsibilitiesTitle: "What can I build for you?",
				responsibilities: [
					"Contract programming: tools and automation scripts for data handling and repetitive clicking",
					"Modernising or building Excel tools: spreadsheets, formulas, reports",
					"Data analysis and processing of large or messy data sets",
					"Integrations between existing programs",
					"Weigh it up: off-the-shelf, integration or custom build",
					"Development and testing against a clear brief",
					"Hand-over, documentation and ongoing support"
				],
				outcomesTitle: "What do you have afterwards?",
				outcomes: [
					"A script does the dull manual work",
					"Your programs work together",
					"Your Excel file calculates in a way you can follow and stays maintainable",
					"Reports built from your own data answer your questions",
					"Readable, documented source code"
				],
				boundariesTitle: "What is not included?",
				boundaries: ["Proven standard software is not rebuilt without reason.", "Integrations go only as far as the vendors allow."],
				processTitle: "How is the solution built?",
				process: [
					"Capture goals and existing technology",
					"Build and test in clear stages",
					"Roll out and keep supporting"
				],
				priceLabel: "Price",
				priceText: "On request. Once the scope is set, fixed prices for single stages.",
				referencesLabel: "Published only with the client's approval.",
				referencesHeadline: "Examples from practice",
				references: [],
				ctaTitle: "Ask about a tool for your workflow",
				ctaText: "A short description of your workflow is enough. In the initial consultation we settle what can be automated.",
				ctaButton: "Arrange an initial consultation"
			}
		}
	},
	{
		id: "web-presence",
		number: "05",
		cmsKey: "service_web_presence",
		slug: {
			de: "webauftritt",
			en: "web-presence"
		},
		seoTitle: {
			de: "Individuelle Website erstellen lassen | Tracht Digital",
			en: "Custom Websites Built Around Each Business | Tracht Digital"
		},
		seoDescription: {
			de: "Website und Onlineshop erstellen lassen, entworfen für Ihre Kunden und Ihr Firmenbild. Tracht Digital Solutions mit Sitz in Schwarzenbek bei Hamburg.",
			en: "Websites and online shops designed for your customers and your brand, with copy of their own. Tracht Digital Solutions based in Schwarzenbek near Hamburg."
		},
		updatedAt: "2026-12-02",
		keywords: {
			de: [
				"Individuelle Websites",
				"Onlineshops",
				"Passend zum Firmenbild",
				"SEO & KI-Suche"
			],
			en: [
				"Custom websites",
				"Online shops",
				"True to the brand",
				"SEO & AI search"
			]
		},
		tagline: {
			de: "Websites nach Maß statt Vorlage",
			en: "Made-to-measure websites, not templates"
		},
		image: "/images/services/04-webauftritt-editorial.webp",
		fallback: {
			de: {
				label: "Alle Leistungen",
				title: "Webauftritt",
				summary: "Websites und Onlineshops, entworfen für Ihre Kunden und Ihr Firmenbild, mit eigenen Texten statt Baukasten-Vorlage.",
				intro: "Am Anfang steht die Frage, *wer Ihre Kunden sind* und was sie auf Ihrer Seite suchen. Daraus folgen Aufbau, Texte und Gestaltung, passend zu Ihrem Firmenbild. Eine bestehende Seite kann übernommen werden; ersetzt wird nur, was nicht funktioniert.",
				situationsTitle: "Wann lohnt sich eine neue Website?",
				situations: [
					"Ihre Website sieht aus wie viele andere: Texte und Bilder wirken austauschbar.",
					"Ihre Seite ist veraltet oder Ihr Shop macht Ärger.",
					"Ihre Seite sieht gut aus, aber kaum jemand fragt an."
				],
				responsibilitiesTitle: "Was gehört zu Website und Onlineshop?",
				responsibilities: [
					"Gestaltung passend zum Firmenbild, für Handy und Bildschirm",
					"Aufbau und Texte aus Sicht der Kunden, nicht aus einer Vorlage",
					"Onlineshops einrichten oder reparieren, z. B. WooCommerce oder Shopware 6",
					"Übernahme bestehender Seiten auf WordPress, TYPO3 oder bei STRATO",
					"Marketing: Auffindbarkeit bei Google und in KI-Antworten (SEO und GEO), Google Ads und Unternehmensprofil"
				],
				outcomesTitle: "Was bringt Ihnen die neue Website?",
				outcomes: [
					"Eine Website, die auf den ersten Blick zu Ihrem Betrieb gehört",
					"Besucher sehen auf der Startseite, was Sie anbieten und wie sie Sie erreichen",
					"Ihre Seite ist für Google und KI-Antworten technisch und inhaltlich vorbereitet"
				],
				boundariesTitle: "Was ist nicht enthalten?",
				boundaries: [
					"Ihr Werbebudget für Anzeigen geht direkt an Google.",
					"Texte, Fotos und Rechtstexte brauchen Zuarbeit von Ihnen.",
					"Platzierungen bei Google lassen sich nicht kaufen, in KI-Antworten genauso wenig."
				],
				processTitle: "Wie entsteht Ihre Website?",
				process: [
					"Kunden, Ziele und Firmenbild kennenlernen",
					"Gestaltung und Texte entwerfen und gemeinsam abstimmen",
					"Bauen, online stellen und sichtbar machen"
				],
				priceLabel: "Preis",
				priceText: "Die Preise stehen im Shop, jedes Projekt bekommt ein schriftliches Angebot.",
				referencesLabel: "Veröffentlicht nur mit Freigabe der Kunden.",
				referencesHeadline: "Einblicke aus der Praxis",
				references: [],
				ctaTitle: "Website anfragen",
				ctaText: "Im Erstgespräch geht es um Ihren Betrieb, Ihre Kunden und den sinnvollen Umfang.",
				ctaButton: "Erstgespräch vereinbaren"
			},
			en: {
				label: "All services",
				title: "Web Presence",
				summary: "Websites and online shops designed for your customers and your brand, with copy of their own instead of a site-builder template.",
				intro: "It starts with *who your customers are* and what they look for on your site. Structure, copy and design follow from that, in line with your brand. An existing site can be taken over; only what does not work is replaced.",
				situationsTitle: "When is a new website worth it?",
				situations: [
					"Your website looks like many others, copy and images feel interchangeable.",
					"Your site is outdated or your shop is causing problems.",
					"Your site looks good, but hardly anyone gets in touch."
				],
				responsibilitiesTitle: "What does a website or shop project include?",
				responsibilities: [
					"Design true to the brand, for phones and screens",
					"Structure and copy from the customers' point of view, not a template",
					"Set up or repair online shops, e.g. WooCommerce or Shopware 6",
					"Take over existing sites on WordPress, TYPO3 or at STRATO",
					"Marketing: findability on Google and in AI answers (SEO and GEO), Google Ads and business profile"
				],
				outcomesTitle: "What does the new website give you?",
				outcomes: [
					"A website that recognisably belongs to your business",
					"Visitors see on the home page what you offer and how to reach you",
					"Your site is prepared for Google and AI answers, technically and in its content"
				],
				boundariesTitle: "What is not included?",
				boundaries: [
					"Your ad budget goes to Google directly.",
					"Copy, photos and legal texts need input from you.",
					"Google rankings cannot be bought, nor can a mention in an AI answer."
				],
				processTitle: "How is your website built?",
				process: [
					"Get to know customers, goals and brand",
					"Draft design and copy and agree on them together",
					"Build, put online and make visible"
				],
				priceLabel: "Price",
				priceText: "Prices are listed in the shop, every project gets a written quote.",
				referencesLabel: "Published only with the client's approval.",
				referencesHeadline: "Examples from practice",
				references: [],
				ctaTitle: "Ask about a website",
				ctaText: "The initial consultation covers your business, your customers and a sensible scope.",
				ctaButton: "Arrange an initial consultation"
			}
		}
	}
];
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function requiredString(value) {
	return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}
/**
* Validate the special empty-by-default reference collection.
*
* `cmsFor()` deliberately refuses to infer a schema from an empty fallback
* list. References need an empty local default (publishing invented examples
* is not acceptable), so this boundary validates the raw CMS field instead.
* One malformed item rejects the complete collection, matching `cmsFor()`'s
* safe list-boundary fallback behaviour.
*/
function validateServiceReferences(value) {
	if (!Array.isArray(value) || value.length === 0) return [];
	const references = [];
	for (const candidate of value) {
		if (!isRecord(candidate)) return [];
		const title = requiredString(candidate.title);
		const context = requiredString(candidate.context);
		const challenge = requiredString(candidate.challenge);
		const solution = requiredString(candidate.solution);
		const result = requiredString(candidate.result);
		const metric = candidate.metric === void 0 || candidate.metric === null || candidate.metric === "" ? "" : requiredString(candidate.metric);
		if (!title || !context || !challenge || !solution || !result || metric === null) return [];
		references.push({
			title,
			context,
			challenge,
			solution,
			result,
			metric
		});
	}
	return references;
}
function getServiceById(id) {
	const service = serviceDefinitions.find((candidate) => candidate.id === id);
	if (!service) throw new Error(`Unknown service id: ${id}`);
	return service;
}
function getServiceBySlug(lang, slug) {
	if (!slug) return void 0;
	return serviceDefinitions.find((service) => service.slug[lang] === slug);
}
function serviceHref(service, lang) {
	return lang === "de" ? `/leistungen/${service.slug.de}` : `/en/services/${service.slug.en}`;
}
/**
* Services that were published and then withdrawn, and where their visitors
* should land instead.
*
* These slugs were indexed and linked, so answering them with the 404 the
* route would otherwise produce throws that away — and for Marketing it would
* be wrong as well as wasteful: the content did not disappear, it moved into
* Web Presence. Contract development moved into Tailored Solutions the same
* way. Complete IT has no successor, so it points at the overview rather than
* at a service that would have to pretend to cover it.
*
* Keyed by the retired slug, per language, because the pair is what a visitor
* actually typed. `retiredServiceTarget` is called by both `[slug]` routes
* BEFORE they give up and 404 — the dynamic route still matches these paths,
* which is the only reason no new redirect mechanism is needed.
*/
var retiredServiceTargets = {
	de: {
		auftragsprogrammierung: "/leistungen/individuelle-loesungen",
		marketing: "/leistungen/webauftritt",
		"komplette-it": "/#services"
	},
	en: {
		"contract-development": "/en/services/tailored-solutions",
		marketing: "/en/services/web-presence",
		"complete-it": "/en/#services"
	}
};
function retiredServiceTarget(lang, slug) {
	if (!slug) return void 0;
	return retiredServiceTargets[lang][slug];
}
/**
* Merge CMS reference text onto the committed cases, position by position.
*
* The committed list is the base and owns **every destination**; the CMS owns
* the words. An editor rewriting the first card rewrites the first committed
* case and keeps its links. A CMS entry past the end of the committed list is
* an editor-authored case and simply has none — there is nowhere for it to
* point that this repo could vouch for.
*
* Every destination is stripped off the override before anything is restored,
* rather than only overwritten where a committed one exists. `validateService
* References` already drops them upstream, so this is belt and braces — but
* the old form leaned entirely on that: at any position whose committed case
* lacks a link, a CMS-supplied one passed straight through.
*/
function mergeReferences(committed, fromCms) {
	if (fromCms.length === 0) return [...committed];
	return fromCms.map((override, i) => {
		const base = committed[i];
		const { articleUrl: _article, siteUrl: _site, ...text } = override;
		return {
			...text,
			...base?.articleUrl ? { articleUrl: base.articleUrl } : {},
			...base?.siteUrl ? { siteUrl: base.siteUrl } : {}
		};
	});
}
/**
* Resolve the editable CMS block over the committed localized fallback.
*
* References do not go through `cmsFor` — it infers its schema from the
* fallback and cannot describe this list — so they are resolved here, in three
* cases that are deliberately distinct:
*
*  - **No `references` key**, or a malformed one: the committed cases render.
*    That is the normal state; nobody has to retype a published case into the
*    panel for it to appear.
*  - **An explicitly empty array**: the section disappears entirely. This is
*    the documented way to pull a reference off the site without a deploy, and
*    a committed base would have silently taken it away — hence the key check
*    rather than a length check on the validated result.
*  - **A valid non-empty array**: it overrides the text, position by position,
*    and never the links (see {@link mergeReferences}).
*/
async function resolveServiceContent(service, lang) {
	const { references: _references, ...fallback } = service.fallback[lang];
	const resolved = await cmsFor(service.cmsKey, lang, fallback);
	const block = (await fetchBlocks(lang))[service.cmsKey];
	const committed = referencesForService(service.id, lang);
	const references = isRecord(block) && "references" in block && Array.isArray(block.references) && block.references.length === 0 ? [] : mergeReferences(committed, isRecord(block) ? validateServiceReferences(block.references) : []);
	return {
		...resolved,
		references
	};
}
// src/lib/sitemapSections.ts
/**
* The sections of the sitemap (2026-10-06): the general pages, the services
* and the platform pages, one child sitemap each, listed by
* `/sitemap-index.xml` with each child's own newest date. A crawler re-reads
* only the section that moved, and Search Console reports coverage per section.
*
* No imports — `cache.ts` needs the paths without the content modules.
*/
var sections = defineSitemapSections([
	"pages",
	"services",
	"platforms"
]);
var SITEMAP_SECTIONS = sections.sections;
var isSitemapSection = sections.isSection;
/** `/sitemap-<section>.xml`. */
var sectionPath = sections.sectionPath;
/** Every sitemap document the page cache rebuilds: index, legacy `sitemap-0.xml`, each section. */
var SITEMAP_PATHS = sections.paths;
export { credentialsHref as $, JOURNAL_ARTICLES as A, normalizeLink as B, caseEntry as C, projectsHref as D, projectsCopy as E, NETWORK_SLUG as F, getFaqPageCopy as G, FAQ_PAGE_UPDATED_AT as H, NETWORK_UPDATED_AT as I, CREDENTIALS_SLUG as J, groupedFaqItems as K, getNetworkCopy as L, platformDefinitions as M, platformHref as N, selectHomeProjects as O, LIMITS as P, credentials as Q, isWebLink as R, PROJECTS_UPDATED_AT as S, projectEntry as T, faqPageHref as U, FAQ_PAGE_SLUG as V, getFaqContent as W, CREDENTIAL_GROUPS as X, CREDENTIALS_UPDATED_AT as Y, CREDENTIAL_GROUP_ORDER as Z, renderSectionedSitemapIndex as _, REGION_UPDATED_AT as _t, getServiceById as a, CREDENTIAL_IMAGE as at, tdsPlaceholder as b, regionHref as bt, retiredServiceTarget as c, BUSINESS_CARD_QR_PATH as ct, articleUrl as d, businessCardHref as dt, credentialsInGroup as et, referenceCases as f, businessCardLinks as ft, newestDay as g, REGION_SLUG as gt, fetchBlocks as h, REGION_PLACES as ht, sectionPath as i, shortTitle as it, getPlatformBySlug as j, studyEntry as k, serviceDefinitions as l, BUSINESS_CARD_SLUG as lt, cmsFor as m, REGION_AREAS as mt, SITEMAP_SECTIONS as n, formatCompleted as nt, getServiceBySlug as o, credentialImageSrc as ot, referencesForPlatform as p, siteConfig as pt, homeFaqItems as q, isSitemapSection as r, formatDuration as rt, resolveServiceContent as s, BUSINESS_CARD_PREVIEW as st, SITEMAP_PATHS as t, featuredCredentials as tt, serviceHref as u, businessCardCopy as ut, renderUrlset as v, areaSentence as vt, demoEntry as w, PROJECTS_SLUG as x, serializeJsonLd as y, getRegionCopy as yt, networkHref as z };
