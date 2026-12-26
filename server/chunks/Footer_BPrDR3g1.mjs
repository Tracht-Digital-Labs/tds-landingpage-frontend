import { E as Fragment, I as addAttribute, L as unescapeHTML, N as renderTemplate, P as maybeRenderHead, T as renderComponent } from "./sequence_DeT31YPP.mjs";
import { t as createComponent } from "./astro-component_BOToPd1q.mjs";
import { t as createAstro } from "./compiler_DT1nWyU4.mjs";
import { C as localizePath, D as renderScript, T as tFor, a as seasonHatMarkup, b as sectionLinks, c as seasonWishMarkup, i as seasonEdgeMarkup, l as canonicalUrl, u as shareTargets, w as resolveLang, x as $$Arrow, y as propertyLinks } from "./Layout_C4jB5OF5.mjs";
import { B as platformHref, St as siteConfig, kt as regionHref, q as networkHref, t as SITEMAP_PAGE_SLUG, z as platformDefinitions } from "./siteMapPage_CkFtlGxo.mjs";
import { t as cmsFor } from "./cms_CsPzPCxB.mjs";
import { n as hreflangGroup } from "./sitemap_D3pqWohc.mjs";
import { a as logoSrc, d as themeToggleMarkup, o as logoSrcset, t as LOGO, u as consentLinkMarkup } from "./imageVariants_CAXcZFs_.mjs";
import { t as legalCopy } from "./legal_Cpd-65Lh.mjs";
// src/lib/languageSwitch.ts
/**
* Where the header's language switch may point on this page — or `null`, in
* which case the switch is not rendered at all.
*
* The target comes from the route inventory (`hreflangGroup` in `sitemap.ts`),
* the same pairing the sitemap and the `hreflang` tags are built from. That is
* the only source that knows `/leistungen/webauftritt` pairs with
* `/en/services/web-presence`; no prefix rule can derive it.
*
* What this replaced is the reason it exists. The old toggle read
* `<link rel="alternate">` from the head and, when there was none, glued `/en`
* onto the path. A page served `noindex` (sitemap exclusion) carries no
* alternates, so a service page sent visitors to `/en/leistungen/…` — a 404.
* Offering a language that does not exist is worse than not offering one.
*
* The inventory is the FULL list, not the panel-filtered one: a page merely
* hidden from search still has its twin, and the switch should still find it.
*/
function alternatePath(pathname, target) {
	const group = hreflangGroup(pathname);
	if (group.length !== 2) return null;
	const [de, en] = group;
	return (target === "de" ? de : en) ?? null;
}
// src/components/LanguageSwitch.astro
createAstro("https://tracht-digital.de");
var $$LanguageSwitch = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$LanguageSwitch;
	const target = resolveLang(Astro.currentLocale) === "de" ? "en" : "de";
	const href = alternatePath(Astro.url.pathname, target);
	const label = target === "en" ? {
		code: "EN",
		name: "English version"
	} : {
		code: "DE",
		name: "Deutsche Version"
	};
	return renderTemplate`${href && renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(href, "href")}${addAttribute(target, "hreflang")}${addAttribute(target, "lang")} class="lang-switch" data-lang-switch data-astro-cid-34uxj53s><span class="lang-switch__flag" aria-hidden="true" data-astro-cid-34uxj53s>${target === "en" ? renderTemplate`<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" focusable="false" data-astro-cid-34uxj53s><clipPath id="lang-switch-gb-clip" data-astro-cid-34uxj53s><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" data-astro-cid-34uxj53s></path></clipPath><path d="M0,0 v30 h60 v-30 z" fill="#012169" data-astro-cid-34uxj53s></path><path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" stroke-width="6" data-astro-cid-34uxj53s></path><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#lang-switch-gb-clip)" stroke="#C8102E" stroke-width="4" data-astro-cid-34uxj53s></path><path d="M30,0 v30 M0,15 h60" stroke="#ffffff" stroke-width="10" data-astro-cid-34uxj53s></path><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6" data-astro-cid-34uxj53s></path></svg>` : renderTemplate`<svg viewBox="0 0 5 3" preserveAspectRatio="xMidYMid slice" focusable="false" data-astro-cid-34uxj53s><rect width="5" height="1" y="0" fill="#000000" data-astro-cid-34uxj53s></rect><rect width="5" height="1" y="1" fill="#DD0000" data-astro-cid-34uxj53s></rect><rect width="5" height="1" y="2" fill="#FFCE00" data-astro-cid-34uxj53s></rect></svg>`}</span><span data-astro-cid-34uxj53s>${label.code}</span><span class="sr-only" data-astro-cid-34uxj53s>: ${label.name}</span></a>`}${renderScript($$result, "/src/components/LanguageSwitch.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/LanguageSwitch.astro", void 0);
// src/components/Header.astro
createAstro("https://tracht-digital.de");
var $$Header = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Header;
	const lang = resolveLang(Astro.currentLocale);
	const items = sectionLinks(lang);
	const properties = propertyLinks(lang);
	const homeHref = localizePath("/", lang);
	const menuLabel = lang === "en" ? "Menu" : "Menü";
	const logoAlt = lang === "en" ? {
		mark: "Tracht Digital Solutions logo mark",
		letters: "Tracht Digital Solutions wordmark"
	} : {
		mark: "Bildmarke von Tracht Digital Solutions",
		letters: "Schriftzug Tracht Digital Solutions"
	};
	const navLabel = lang === "en" ? "Main navigation" : "Hauptnavigation";
	const homeLabel = lang === "en" ? "Tracht Digital Solutions, home" : "Tracht Digital Solutions: Startseite";
	const sectionHref = (id) => `${homeHref}#${id}`;
	return renderTemplate`${maybeRenderHead($$result)}<header id="site-header" class="site-header fixed top-3 left-3 right-3 z-40" data-scrolled="false" data-astro-cid-nen7h5rs><nav${addAttribute(navLabel, "aria-label")} class="flex items-center justify-between gap-2 text-sm lg:gap-5" data-astro-cid-nen7h5rs><div class="site-island site-island--brand" data-astro-cid-nen7h5rs><a id="logo-link"${addAttribute(homeHref, "href")} class="tds-season-hat-host relative flex items-center gap-2 px-2 lg:px-2.5 py-1 lg:py-1 text-[var(--color-primary)] hover:opacity-90 transition-opacity rounded-full [@media(pointer:coarse)]:min-h-11"${addAttribute(homeLabel, "aria-label")} data-astro-cid-nen7h5rs><img${addAttribute(logoSrc("mark", LOGO.mark.widths[1]), "src")}${addAttribute(logoSrcset("mark"), "srcset")} sizes="(min-width: 1024px) 72px, 48px"${addAttribute(logoAlt.mark, "alt")}${addAttribute(LOGO.mark.width, "width")}${addAttribute(LOGO.mark.height, "height")} class="site-logo h-6 lg:h-7 w-auto" data-astro-cid-nen7h5rs><img${addAttribute(logoSrc("letters", LOGO.letters.widths[1]), "src")}${addAttribute(logoSrcset("letters"), "srcset")} sizes="(min-width: 1024px) 100px, 66px"${addAttribute(logoAlt.letters, "alt")}${addAttribute(LOGO.letters.width, "width")}${addAttribute(LOGO.letters.height, "height")} class="site-logo h-6 lg:h-7 w-auto" data-astro-cid-nen7h5rs>${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(seasonHatMarkup())}` })}</a>${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(seasonWishMarkup(lang))}` })}</div><div class="site-island flex items-center gap-1 lg:gap-3" data-astro-cid-nen7h5rs><div class="hidden lg:flex items-center gap-1 relative" data-nav-links data-astro-cid-nen7h5rs><span class="nav-pill" data-nav-pill aria-hidden="true" data-astro-cid-nen7h5rs></span>${items.map((item) => renderTemplate`<a${addAttribute(sectionHref(item.id), "href")}${addAttribute(item.id, "data-section")} class="relative inline-flex items-center px-3 py-1.5 text-[var(--lp-nav-ink)] hover:text-[var(--color-primary)] focus-visible:text-[var(--color-primary)] rounded-full transition-colors [@media(pointer:coarse)]:min-h-11" data-astro-cid-nen7h5rs>${item.label}</a>`)}</div>${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(themeToggleMarkup({
		labelToDark: lang === "en" ? "Switch to dark mode" : "Auf Dunkel umschalten",
		labelToLight: lang === "en" ? "Switch to light mode" : "Auf Hell umschalten"
	}))}` })}${renderComponent($$result, "LanguageSwitch", $$LanguageSwitch, { "data-astro-cid-nen7h5rs": true })}<button id="menu-toggle" type="button" class="btn btn-ghost tds-menu-toggle" aria-controls="mobile-menu" aria-expanded="false"${addAttribute(menuLabel, "aria-label")} data-astro-cid-nen7h5rs><span class="tds-menu-bar tds-menu-bar-top" aria-hidden="true" data-astro-cid-nen7h5rs></span><span class="tds-menu-bar tds-menu-bar-mid" aria-hidden="true" data-astro-cid-nen7h5rs></span><span class="tds-menu-bar tds-menu-bar-bot" aria-hidden="true" data-astro-cid-nen7h5rs></span></button></div></nav></header><div id="mobile-menu" class="tds-mobile-menu inset-x-3 top-[5.25rem]" style="--tds-mobile-menu-inset: 5.25rem" aria-hidden="true" data-astro-cid-nen7h5rs><nav${addAttribute(navLabel, "aria-label")} data-astro-cid-nen7h5rs><ul class="space-y-0.5" data-astro-cid-nen7h5rs>${items.map((item) => renderTemplate`<li data-astro-cid-nen7h5rs><a${addAttribute(sectionHref(item.id), "href")} data-menu-link class="tds-mobile-menu__link" data-astro-cid-nen7h5rs>${item.label}</a></li>`)}</ul><div class="h-4" aria-hidden="true" data-astro-cid-nen7h5rs></div><ul class="space-y-0.5" data-astro-cid-nen7h5rs>${properties.map((property) => renderTemplate`<li data-astro-cid-nen7h5rs><a${addAttribute(property.href, "href")}${addAttribute(property.id === "journal" ? "me noopener" : "noopener", "rel")} data-menu-link class="tds-mobile-menu__link justify-between" data-astro-cid-nen7h5rs><span data-astro-cid-nen7h5rs>${property.label}</span><span aria-hidden="true" class="text-sm text-[var(--color-muted)]" data-astro-cid-nen7h5rs>${renderComponent($$result, "Arrow", $$Arrow, {
		"dir": "up-right",
		"data-astro-cid-nen7h5rs": true
	})}</span></a></li>`)}</ul></nav></div>${renderScript($$result, "/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/Header.astro", void 0);
// src/lib/phone.ts
/** A `tel:` href from a displayed number: the dialer wants it without spaces. */
function telHref(number) {
	return `tel:${number.replace(/\s+/g, "")}`;
}
// src/lib/socials.ts
var ICONS = {
	linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
	xing: "M18.188 0c-.517 0-.741.325-.927.66 0 0-7.455 13.224-7.702 13.657.015.024 4.919 9.023 4.919 9.023.17.308.436.66.967.66h3.454c.211 0 .375-.078.463-.22.089-.151.089-.346-.009-.536l-4.879-8.916c-.004-.006-.004-.016 0-.022L22.139.756c.095-.191.097-.387.006-.535C22.056.078 21.894 0 21.686 0h-3.498zM3.648 4.74c-.211 0-.385.074-.473.216-.09.149-.078.339.02.531l2.34 4.05c.004.01.004.016 0 .021L1.86 16.051c-.099.188-.093.381 0 .529.085.142.239.234.45.234h3.461c.518 0 .766-.348.945-.667l3.734-6.609-2.378-4.155c-.172-.315-.434-.659-.962-.659H3.648v.016z",
	github: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
	/** The "f/" of the Freelancermap wordmark, scaled from its logo into 24×24. */
	freelancermap: "M9.97 8.76h-3v-2.27c0 -1.32 0.62 -2.07 1.76 -2.07 0.86 0 1.77 0.31 2.46 0.69l0.85 -2.56c-0.94 -0.51 -2.05 -0.88 -3.51 -0.88C5.4 1.68 4.05 3.82 4.05 6.51v2.27H1.36v2.66h2.69v10.75h2.94v-10.75h2.12l0.88 -2.66ZM19.11 1.5L12.16 22.45L15.7 22.48L22.64 1.5Z",
	google: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",
	whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
};
/** wa.me wants E.164 digits without the leading "+". */
function whatsappHref(phone) {
	return `https://wa.me/${phone.replace(/\s/g, "").replace(/^\+/, "")}`;
}
function socialLinks(phone) {
	const links = [];
	if (siteConfig.socials.linkedin) links.push({
		id: "linkedin",
		label: "LinkedIn",
		href: siteConfig.socials.linkedin,
		brand: "#0A66C2",
		icon: ICONS.linkedin
	});
	if (siteConfig.socials.xing) links.push({
		id: "xing",
		label: "Xing",
		href: siteConfig.socials.xing,
		brand: "#006567",
		icon: ICONS.xing
	});
	if (siteConfig.socials.github) links.push({
		id: "github",
		label: "GitHub",
		href: siteConfig.socials.github,
		brand: "#181717",
		icon: ICONS.github
	});
	if (siteConfig.socials.freelancermap) links.push({
		id: "freelancermap",
		label: "Freelancermap",
		href: siteConfig.socials.freelancermap,
		brand: "#1D1D1D",
		icon: ICONS.freelancermap
	});
	if (siteConfig.socials.google) links.push({
		id: "google",
		label: "Google-Unternehmensprofil",
		short: "Google",
		href: siteConfig.socials.google,
		brand: "#4285F4",
		icon: ICONS.google
	});
	links.push({
		id: "whatsapp",
		label: "WhatsApp",
		href: whatsappHref(phone),
		brand: "#25D366",
		icon: ICONS.whatsapp
	});
	return links;
}
// src/lib/cardActions.ts
/**
* The bar's own words — this site talking about its own controls, so they
* follow the page's locale and are not editable copy. A mislabelled control is
* an accessibility defect, not a matter of tone.
*
* `newTab` says the same thing as `demoUi.newTab` and `ReferenceCard`'s own
* copy of it, and that repetition is deliberate: the bar is used by card
* families that are kept apart on purpose, and reaching into one of their
* vocabularies for one string would couple all of them to it.
*/
var cardActionUi = {
	de: {
		service: "Leistung",
		newTab: "öffnet in neuem Tab"
	},
	en: {
		service: "Service",
		newTab: "opens in a new tab"
	}
};
// src/lib/heroGround.ts
/**
* The hero's ground (2026-12-20, asked for): the key colour of the
* screenshot in front of the carousel (`scripts/media-colours.mjs`), and the
* type that stays readable on it.
*
* The type follows the ground (2026-12-21, asked for): the text is a deep
* shade of the ground's own hue (a pale one on a dark ground) at 7:1, WCAG AAA,
* where the ground allows it, else at 92 % of the contrast black or white
* would give (never under 4.5:1), pure black or white only as the last
* resort; the accent of the
* H1's topic line is a stronger shade of the same hue at 4.5:1, else the text
* colour. Which side the type takes is chosen, not themed: of black and white
* the one with more contrast wins, at worst 4.58:1 (relative luminance ≈ 0.18).
* The dark theme gets its own ground (`darkGround`) and its own pale type.
*
* No imports: the carousel's browser script uses it as the wheel turns, the
* server for the first frame.
*/
/** The ground when a picture has no measured colour: light paper. */
var HERO_GROUND_FALLBACK = "#fafaf7";
/** The copy's contrast goal (WCAG AAA body text) and the accent's (AA). */
var TEXT_RATIO = 7;
var ACCENT_RATIO = 4.5;
/** Where 7:1 is out of reach, the share of black's or white's contrast the text keeps. */
var NEAR_BEST = .92;
/** How far the primary button's fill stands from the ground, so it reads as a shape. */
var SET_APART = 2.2;
/** OKLab lightness of the dark-theme stage, and the most chroma it keeps. */
var DARK_L = .27;
var DARK_C = .06;
var HEX = /^#[0-9a-f]{6}$/i;
var channel = (hex, offset) => {
	const c = parseInt(hex.slice(offset, offset + 2), 16) / 255;
	return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
};
/** WCAG relative luminance of `#rrggbb`. */
function luminance(hex) {
	return .2126 * channel(hex, 1) + .7152 * channel(hex, 3) + .0722 * channel(hex, 5);
}
/** WCAG contrast ratio of two `#rrggbb` colours, 1 to 21. */
function contrast(a, b) {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + .05) / (lo + .05);
}
/** OKLab a/b of `#rrggbb`. */
var hueOf = (hex) => {
	const [r, g, b] = [
		1,
		3,
		5
	].map((offset) => channel(hex, offset));
	const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b);
	const m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b);
	const s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
	return [1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
};
/**
* `hex`'s hue at OKLab lightness `lightness`, its chroma capped at
* `maxChroma`, as `#rrggbb` (clipped into sRGB). Computed here, not with CSS
* relative colours: those give a near-grey a powerless hue, and `none` turned
* blue-greys pink.
*/
function shade(hex, lightness, maxChroma) {
	const [A, B] = hueOf(hex);
	const chroma = Math.hypot(A, B);
	const scale = chroma > maxChroma ? maxChroma / chroma : 1;
	const [a, b] = [A * scale, B * scale];
	const l = (lightness + .3963377774 * a + .2158037573 * b) ** 3;
	const m = (lightness - .1055613458 * a - .0638541728 * b) ** 3;
	const s = (lightness - .0894841775 * a - 1.291485548 * b) ** 3;
	return `#${[
		4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
		-.0041960863 * l - .7034186147 * m + 1.707614701 * s
	].map((c) => {
		const v = Math.min(1, Math.max(0, c));
		const e = v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055;
		return Math.round(e * 255).toString(16).padStart(2, "0");
	}).join("")}`;
}
/**
* The same colour at night: its hue and (capped) chroma at a fixed dark
* lightness. Screenshots are mostly light, and a light stage on the dark page
* glared.
*/
function darkGround(hex) {
	return shade(hex, DARK_L, DARK_C);
}
/**
* The first shade of `ground`'s hue, walking OKLab lightness from `from`
* toward `to`, that reaches `ratio` against `ground`; `fallback` when none does.
*/
function shadeAgainst(ground, from, to, maxChroma, ratio, fallback) {
	const steps = Math.round(Math.abs(to - from) / .02);
	for (let i = 0; i <= steps; i++) {
		const colour = shade(ground, from + (to - from) * i / steps, maxChroma);
		if (contrast(colour, ground) >= ratio) return colour;
	}
	return fallback;
}
/** Text and accent for `ink` on `ground`, in the ground's hue. */
function typeOn(ground, ink) {
	const pure = ink === "dark" ? "#000000" : "#ffffff";
	const goal = Math.max(ACCENT_RATIO, Math.min(TEXT_RATIO, contrast(pure, ground) * NEAR_BEST));
	const text = ink === "dark" ? shadeAgainst(ground, .32, 0, .06, goal, pure) : shadeAgainst(ground, .94, 1, .03, goal, pure);
	return {
		text,
		accent: ink === "dark" ? shadeAgainst(ground, .46, .15, .16, ACCENT_RATIO, text) : shadeAgainst(ground, .8, 1, .12, ACCENT_RATIO, text)
	};
}
/**
* The primary button's fill and label (2026-12-21, asked for: in the
* picture's colour, not plain black). On a light ground a full-bodied shade
* of the hue under white, at the first lightness where white reads at 4.5:1
* and the fill stands 2.2:1 apart from the ground;
* on a dark one a pale shade under the ground's own colour.
*/
function actionOn(ground, ink) {
	if (ink === "dark") {
		for (let lightness = .52; lightness >= .2; lightness -= .02) {
			const fill = shade(ground, lightness, .16);
			if (contrast("#ffffff", fill) >= ACCENT_RATIO && contrast(fill, ground) >= SET_APART) return {
				fill,
				label: "#ffffff"
			};
		}
		return {
			fill: "#000000",
			label: "#ffffff"
		};
	}
	for (let lightness = .84; lightness <= 1; lightness += .02) {
		const fill = shade(ground, lightness, .1);
		if (contrast(fill, ground) >= ACCENT_RATIO) return {
			fill,
			label: ground
		};
	}
	return {
		fill: "#ffffff",
		label: ground
	};
}
/** The ground and its readable type; an unusable colour falls back to paper. */
function heroTone(colour) {
	const ground = colour && HEX.test(colour) ? colour.toLowerCase() : HERO_GROUND_FALLBACK;
	const ink = contrast(ground, "#000000") >= contrast(ground, "#ffffff") ? "dark" : "light";
	const { text, accent } = typeOn(ground, ink);
	const groundDark = darkGround(ground);
	const night = typeOn(groundDark, "light");
	const day = actionOn(ground, ink);
	const nightAction = actionOn(groundDark, "light");
	return {
		ink,
		ground,
		text,
		accent,
		groundDark,
		textDark: night.text,
		accentDark: night.accent,
		action: day.fill,
		onAction: day.label,
		actionDark: nightAction.fill,
		onActionDark: nightAction.label
	};
}
var PROPERTIES = {
	"--hero-ground": "ground",
	"--hero-text": "text",
	"--hero-accent": "accent",
	"--hero-ground-dark": "groundDark",
	"--hero-text-dark": "textDark",
	"--hero-accent-dark": "accentDark",
	"--hero-action": "action",
	"--hero-on-action": "onAction",
	"--hero-action-dark": "actionDark",
	"--hero-on-action-dark": "onActionDark"
};
/** The custom properties `Hero.astro` paints with, as an inline style. */
function heroToneStyle(tone) {
	return Object.entries(PROPERTIES).map(([property, key]) => `${property}: ${tone[key]}`).join("; ");
}
// src/components/ui/SocialLinks.astro
createAstro("https://tracht-digital.de");
var $$SocialLinks = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SocialLinks;
	const { links, tiles = false, class: className } = Astro.props;
	const { newTab } = cardActionUi[resolveLang(Astro.currentLocale)];
	const inkOn = (brand) => contrast(brand, "#000000") >= contrast(brand, "#ffffff") ? "#000000" : "#ffffff";
	return renderTemplate`${maybeRenderHead($$result)}<ul${addAttribute([
		"social-links",
		{ "social-links--tiles": tiles },
		className
	], "class:list")} data-astro-cid-iupex2mz>${links.map((link) => renderTemplate`<li data-astro-cid-iupex2mz><a${addAttribute(link.href, "href")}${addAttribute(`${link.label} (${newTab})`, "aria-label")} rel="noopener noreferrer" target="_blank" class="social-link tds-hover-hold"${addAttribute(tiles ? `--social-brand: ${link.brand}; --social-ink: ${inkOn(link.brand)}` : `--social-brand: ${link.brand}`, "style")}${addAttribute(link.id, "data-social")} data-astro-cid-iupex2mz><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-astro-cid-iupex2mz><path${addAttribute(link.icon, "d")} data-astro-cid-iupex2mz></path></svg>${tiles && renderTemplate`<span class="social-link__name" data-astro-cid-iupex2mz>${link.short ?? link.label}</span>`}</a></li>`)}</ul>`;
}, "/src/components/ui/SocialLinks.astro", void 0);
// src/components/ui/ShareLinks.astro
createAstro("https://tracht-digital.de");
var $$ShareLinks = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ShareLinks;
	const lang = resolveLang(Astro.currentLocale);
	const url = canonicalUrl(Astro.url.pathname, Astro.site?.origin ?? siteConfig.url);
	const targets = shareTargets(url, lang);
	const { newTab } = cardActionUi[lang];
	const ui = lang === "de" ? {
		label: "Seite teilen",
		via: "Teilen über",
		native: "Teilen",
		copy: "Link kopieren",
		copied: "Link kopiert"
	} : {
		label: "Share this page",
		via: "Share via",
		native: "Share",
		copy: "Copy link",
		copied: "Link copied"
	};
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["share-links", Astro.props.class], "class:list")} data-share${addAttribute(url, "data-url")} data-astro-cid-jmxeip37><p class="share-links__label" data-astro-cid-jmxeip37>${ui.label}</p><ul class="share-links__row" data-astro-cid-jmxeip37>${targets.map((target) => renderTemplate`<li data-astro-cid-jmxeip37><a class="share-links__item"${addAttribute(target.href, "href")}${addAttribute(target.id === "email" ? void 0 : "_blank", "target")}${addAttribute(target.id === "email" ? void 0 : "noopener noreferrer nofollow", "rel")} data-astro-cid-jmxeip37><span class="sr-only" data-astro-cid-jmxeip37>${ui.via} </span>${target.label}${target.id !== "email" && renderTemplate`<span class="sr-only" data-astro-cid-jmxeip37> (${newTab})</span>`}</a></li>`)}<li hidden data-share-native-row data-astro-cid-jmxeip37><button type="button" class="share-links__item" data-share-native data-astro-cid-jmxeip37>${ui.native}</button></li><li hidden data-share-copy-row data-astro-cid-jmxeip37><button type="button" class="share-links__item" data-share-copy${addAttribute(ui.copied, "data-copied-label")} data-astro-cid-jmxeip37>${ui.copy}</button></li></ul><p class="sr-only" aria-live="polite" data-share-status data-astro-cid-jmxeip37></p></div>${renderScript($$result, "/src/components/ui/ShareLinks.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/ui/ShareLinks.astro", void 0);
// src/components/ui/PhoneIcon.astro
createAstro("https://tracht-digital.de");
var $$PhoneIcon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PhoneIcon;
	const { kind, size = 18 } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(size, "width")}${addAttribute(size, "height")} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${kind === "landline" ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<path d="M3 9.5C3 6.9 7 5 12 5s9 1.9 9 4.5v1a1 1 0 0 1-1 1h-2.5a1 1 0 0 1-1-1V9.3A13 13 0 0 0 12 8.6a13 13 0 0 0-4.5.7v1.2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"></path><path d="M7.5 12.5 5 19h14l-2.5-6.5"></path><circle cx="12" cy="15.5" r="1.5"></circle>` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<rect x="6" y="2" width="12" height="20" rx="2.5"></rect><path d="M11 18h2"></path>` })}`}</svg>`;
}, "/src/components/ui/PhoneIcon.astro", void 0);
// src/components/ui/PlaceMap.astro
createAstro("https://tracht-digital.de");
var $$PlaceMap = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PlaceMap;
	const { lang, class: className } = Astro.props;
	const label = lang === "de" ? "Karte: Schwarzenbek, östlich von Hamburg zwischen Bergedorf, Mölln und Lauenburg an der Elbe" : "Map: Schwarzenbek, east of Hamburg between Bergedorf, Mölln and Lauenburg on the Elbe";
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(["place-map", className], "class:list")} viewBox="0 0 320 240" role="img"${addAttribute(label, "aria-label")} data-astro-cid-kc3yt4gz><rect class="place-map__ground" x="0" y="0" width="320" height="240" rx="6" data-astro-cid-kc3yt4gz></rect><path class="place-map__river" d="M0 110.6 L7.1 113.5 L28.4 131.5 L39.1 158.4 L53.3 179.3 L81.8 197.2 L124.5 188.2 L160 186.5 L188.5 200.2 L219.4 216.3 L273.8 212.1 L320 236" data-astro-cid-kc3yt4gz></path><path class="place-map__canal" d="M219.4 214 L238.3 149.4 L263.1 65.7 L273.8 0" data-astro-cid-kc3yt4gz></path><path class="place-map__road" d="M0 101.6 L71.1 104.6 L135.1 104.6 L195.6 116.5 L266.7 119.5 L320 125.5" data-astro-cid-kc3yt4gz></path><g aria-hidden="true" data-astro-cid-kc3yt4gz><text class="place-map__note" x="96" y="211" data-astro-cid-kc3yt4gz>Elbe</text><text class="place-map__note" x="112" y="99" data-astro-cid-kc3yt4gz>A24</text>${[
		{
			name: "Hamburg",
			x: 15,
			y: 107,
			r: 3.5,
			dx: 7,
			dy: -10,
			anchor: "start"
		},
		{
			name: "Ahrensburg",
			x: 103,
			y: 33,
			r: 2,
			dx: 6,
			dy: 3,
			anchor: "start"
		},
		{
			name: "Bergedorf",
			x: 93,
			y: 145,
			r: 2,
			dx: 0,
			dy: 13,
			anchor: "middle"
		},
		{
			name: "Geesthacht",
			x: 150,
			y: 176,
			r: 2,
			dx: -5,
			dy: -4,
			anchor: "end"
		},
		{
			name: "Lauenburg",
			x: 219,
			y: 213,
			r: 2,
			dx: -6,
			dy: -4,
			anchor: "end"
		},
		{
			name: "Mölln",
			x: 263,
			y: 62,
			r: 2,
			dx: 7,
			dy: 3,
			anchor: "start"
		},
		{
			name: "Büchen",
			x: 237,
			y: 149,
			r: 2,
			dx: 7,
			dy: 3,
			anchor: "start"
		}
	].map((town) => renderTemplate`<g data-astro-cid-kc3yt4gz><circle class="place-map__town"${addAttribute(town.x, "cx")}${addAttribute(town.y, "cy")}${addAttribute(town.r, "r")} data-astro-cid-kc3yt4gz></circle><text class="place-map__label"${addAttribute(town.x + town.dx, "x")}${addAttribute(town.y + town.dy, "y")}${addAttribute(town.anchor, "text-anchor")} data-astro-cid-kc3yt4gz>${town.name}</text></g>`)}<circle class="place-map__halo" cx="188" cy="135" r="98" data-astro-cid-kc3yt4gz></circle><path class="place-map__area" d="M180 126 L190 123.5 L198.5 128.5 L199.5 139 L192.5 146 L182 145.5 L176.5 137.5 Z" data-astro-cid-kc3yt4gz></path><circle class="place-map__pin" cx="188" cy="135" r="3.5" data-astro-cid-kc3yt4gz></circle><text class="place-map__label place-map__label--home" x="188" y="174" text-anchor="middle" data-astro-cid-kc3yt4gz>Schwarzenbek</text></g></svg>`;
}, "/src/components/ui/PlaceMap.astro", void 0);
// src/components/ui/PlaceBubble.astro
createAstro("https://tracht-digital.de");
var $$PlaceBubble = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PlaceBubble;
	const { lang, id, anchor = "start", inline = false, class: className } = Astro.props;
	const inlineLabel = lang === "de" ? "Karte: Schwarzenbek und Umgebung. Berühren oder fokussieren lädt die interaktive Karte." : "Map: Schwarzenbek and surroundings. Touch or focus it to load the interactive map.";
	const placeCaption = lang === "de" ? "Schwarzenbek · Kreis Herzogtum Lauenburg" : "Schwarzenbek · District of Herzogtum Lauenburg";
	return renderTemplate`${inline ? renderTemplate`${maybeRenderHead($$result)}<span${addAttribute(`place place--inline${className ? ` ${className}` : ""}`, "class")} data-place data-place-inline${addAttribute(id, "id")} tabindex="0" role="group"${addAttribute(inlineLabel, "aria-label")} data-astro-cid-q2hagz3p><span class="place__map" data-astro-cid-q2hagz3p>${renderComponent($$result, "PlaceMap", $$PlaceMap, {
		"lang": lang,
		"data-astro-cid-q2hagz3p": true
	})}<span class="place__live" data-place-live data-astro-cid-q2hagz3p></span></span></span>` : renderTemplate`<span${addAttribute(`place place--${anchor}${className ? ` ${className}` : ""}`, "class")} data-place data-astro-cid-q2hagz3p><button type="button" class="place__trigger footer-link" aria-expanded="false"${addAttribute(id, "aria-controls")} data-astro-cid-q2hagz3p>${siteConfig.address.postalCode} ${siteConfig.address.addressLocality}</button><span class="place__bubble"${addAttribute(id, "id")} data-astro-cid-q2hagz3p><span class="place__card" data-astro-cid-q2hagz3p><span class="place__map" data-astro-cid-q2hagz3p>${renderComponent($$result, "PlaceMap", $$PlaceMap, {
		"lang": lang,
		"data-astro-cid-q2hagz3p": true
	})}<span class="place__live" data-place-live data-astro-cid-q2hagz3p></span></span><span class="place__caption" data-astro-cid-q2hagz3p>${placeCaption}</span></span></span></span>`}${renderScript($$result, "/src/components/ui/PlaceBubble.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/ui/PlaceBubble.astro", void 0);
// src/components/Footer.astro
createAstro("https://tracht-digital.de");
var $$Footer = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Footer;
	const lang = resolveLang(Astro.currentLocale);
	const t = tFor(Astro.currentLocale);
	const footer = await cmsFor("footer", lang, t.footer);
	const contact = await cmsFor("contact", lang, {
		label: t.contact.label,
		headline: t.contact.headline,
		headlineAccent: t.contact.headlineAccent,
		sub: t.contact.sub,
		email: t.contact.info.email,
		phone: t.contact.info.phone,
		location: t.contact.info.location
	});
	const agbHref = localizePath("/legal/agb", lang);
	const homeHref = localizePath("/", lang);
	const mobileHref = telHref(contact.phone);
	const landlineHref = telHref(siteConfig.telephone);
	const navItems = [...sectionLinks(lang).map((item) => ({
		href: `${homeHref}#${item.id}`,
		label: item.label
	})), {
		href: `${homeHref}#contact`,
		label: lang === "de" ? "Kontakt" : "Contact"
	}];
	const systemsTitle = lang === "de" ? "Shopsysteme & CMS" : "Shop systems & CMS";
	return renderTemplate`${maybeRenderHead($$result)}<footer class="site-footer tds-tone-ink relative pt-16 tds-season-edge-host" data-astro-cid-jo6i4kqk>${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(seasonEdgeMarkup())}` })}<div class="lp-container" data-astro-cid-jo6i4kqk><div class="grid md:grid-cols-2 lg:grid-cols-4 gap-9 md:gap-12 mb-9 md:mb-12" data-astro-cid-jo6i4kqk><div data-astro-cid-jo6i4kqk><p class="brand-wordmark text-2xl mb-3" data-astro-cid-jo6i4kqk>Tracht <span class="italic text-[var(--color-accent-pink)]" data-astro-cid-jo6i4kqk>Digital</span> Solutions</p><span aria-hidden="true" class="tds-brandbar tds-brandbar--sm tds-brandbar--on-dark mb-4" data-astro-cid-jo6i4kqk></span><p class="font-[var(--font-display)] italic text-[var(--color-accent-pink)] text-base mb-4" data-astro-cid-jo6i4kqk>${footer.slogan}</p></div><nav aria-labelledby="footer-nav-title" data-astro-cid-jo6i4kqk><p id="footer-nav-title" class="eyebrow text-white/60 mb-4" data-astro-cid-jo6i4kqk>${footer.nav}</p><ul class="footer-list text-sm" data-astro-cid-jo6i4kqk>${navItems.map((item) => renderTemplate`<li data-astro-cid-jo6i4kqk><a${addAttribute(item.href, "href")} class="footer-link text-white/80 hover:text-white" data-astro-cid-jo6i4kqk>${item.label}</a></li>`)}<li data-astro-cid-jo6i4kqk><a${addAttribute(`${siteConfig.freelanceUrl}${lang === "en" ? "/en/" : "/"}`, "href")} class="footer-link text-white/80 hover:text-white" data-astro-cid-jo6i4kqk>${lang === "de" ? "Freelancer-Portfolio" : "Freelance portfolio"}</a></li><li data-astro-cid-jo6i4kqk><a${addAttribute(regionHref(lang), "href")} class="footer-link text-white/80 hover:text-white" data-astro-cid-jo6i4kqk>${lang === "de" ? "Termine vor Ort in der Region" : "Meetings on site in the region"}</a></li><li data-astro-cid-jo6i4kqk><a${addAttribute(networkHref(lang), "href")} class="footer-link text-white/80 hover:text-white" data-astro-cid-jo6i4kqk>${lang === "de" ? "Freelancer-Netzwerk" : "Freelancer network"}</a></li></ul></nav><nav aria-labelledby="footer-systems-title" data-astro-cid-jo6i4kqk><p id="footer-systems-title" class="eyebrow text-white/60 mb-4" data-astro-cid-jo6i4kqk>${systemsTitle}</p><ul class="footer-list text-sm" data-astro-cid-jo6i4kqk>${platformDefinitions.map((platform) => renderTemplate`<li data-astro-cid-jo6i4kqk><a${addAttribute(platformHref(platform, lang), "href")} class="footer-link text-white/80 hover:text-white" data-astro-cid-jo6i4kqk>${platform.name}</a></li>`)}</ul><p id="footer-projects-title" class="eyebrow text-white/60 mt-8 mb-4" data-astro-cid-jo6i4kqk>${lang === "de" ? "Weitere Projekte" : "More projects"}</p><ul class="footer-list text-sm" aria-labelledby="footer-projects-title" data-astro-cid-jo6i4kqk><li data-astro-cid-jo6i4kqk><a${addAttribute(`https://wparted.tracht-digital.de${lang === "en" ? "/en/" : "/"}`, "href")} class="footer-link text-white/80 hover:text-white" data-astro-cid-jo6i4kqk>WParted</a></li></ul></nav><div data-astro-cid-jo6i4kqk><p class="eyebrow text-white/60 mb-4" data-astro-cid-jo6i4kqk>${footer.contactTitle}</p><ul class="footer-contact text-sm" data-astro-cid-jo6i4kqk><li class="footer-contact__row" data-astro-cid-jo6i4kqk><span class="footer-contact__icon" aria-hidden="true" data-astro-cid-jo6i4kqk><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-jo6i4kqk><rect x="2" y="4" width="20" height="16" rx="2" data-astro-cid-jo6i4kqk></rect><path d="m2 7 10 6 10-6" data-astro-cid-jo6i4kqk></path></svg></span><span class="footer-contact__text" data-astro-cid-jo6i4kqk><a${addAttribute(`mailto:${contact.email}`, "href")} class="footer-link text-white/85 hover:text-white" data-astro-cid-jo6i4kqk>${contact.email}</a></span></li><li class="footer-contact__row" data-astro-cid-jo6i4kqk><span class="footer-contact__icon" aria-hidden="true" data-astro-cid-jo6i4kqk>${renderComponent($$result, "PhoneIcon", $$PhoneIcon, {
		"kind": "landline",
		"size": 16,
		"data-astro-cid-jo6i4kqk": true
	})}</span><span class="footer-contact__text" data-astro-cid-jo6i4kqk><a${addAttribute(landlineHref, "href")} class="footer-link text-white/85 hover:text-white" data-astro-cid-jo6i4kqk>${siteConfig.telephone}</a></span></li><li class="footer-contact__row" data-astro-cid-jo6i4kqk><span class="footer-contact__icon" aria-hidden="true" data-astro-cid-jo6i4kqk>${renderComponent($$result, "PhoneIcon", $$PhoneIcon, {
		"kind": "mobile",
		"size": 16,
		"data-astro-cid-jo6i4kqk": true
	})}</span><span class="footer-contact__text" data-astro-cid-jo6i4kqk><a${addAttribute(mobileHref, "href")} class="footer-link text-white/85 hover:text-white" data-astro-cid-jo6i4kqk>${contact.phone}</a></span></li><li class="footer-contact__row" data-astro-cid-jo6i4kqk><span class="footer-contact__icon" aria-hidden="true" data-astro-cid-jo6i4kqk><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-jo6i4kqk><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" data-astro-cid-jo6i4kqk></path><circle cx="12" cy="10" r="3" data-astro-cid-jo6i4kqk></circle></svg></span><span class="footer-contact__text" data-astro-cid-jo6i4kqk>${renderComponent($$result, "PlaceBubble", $$PlaceBubble, {
		"lang": lang,
		"id": "footer-place-bubble",
		"anchor": "end",
		"data-astro-cid-jo6i4kqk": true
	})}</span></li></ul></div></div>${renderComponent($$result, "ShareLinks", $$ShareLinks, {
		"class": "footer-share pt-10 text-xs text-white/70",
		"data-astro-cid-jo6i4kqk": true
	})}<div class="footer-bottom pt-8 text-xs text-white/70" data-astro-cid-jo6i4kqk><p class="footer-bottom__copy" data-astro-cid-jo6i4kqk>${footer.copyright}</p>${renderComponent($$result, "SocialLinks", $$SocialLinks, {
		"links": socialLinks(contact.phone).filter((link) => link.id !== "whatsapp"),
		"class": "footer-bottom__social",
		"data-astro-cid-jo6i4kqk": true
	})}<div class="footer-bottom__legal flex flex-wrap gap-x-6 gap-y-2" data-astro-cid-jo6i4kqk><a href="/legal/impressum" class="footer-link hover:text-white" data-astro-cid-jo6i4kqk>${footer.impressum}</a><a href="/legal/datenschutz" class="footer-link hover:text-white" data-astro-cid-jo6i4kqk>${footer.datenschutz}</a><a href="/legal/barrierefreiheit" class="footer-link hover:text-white" data-astro-cid-jo6i4kqk>${legalCopy[lang].accessibilityShort}</a><a${addAttribute(agbHref, "href")} class="footer-link hover:text-white" data-astro-cid-jo6i4kqk>${legalCopy[lang].agbShort}</a><a${addAttribute(SITEMAP_PAGE_SLUG[lang], "href")} class="footer-link hover:text-white" data-astro-cid-jo6i4kqk>${lang === "en" ? "Sitemap" : "Seitenübersicht"}</a>${renderComponent($$result, "Fragment", Fragment, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(consentLinkMarkup({
		lang,
		className: "footer-link hover:text-white"
	}))}` })}</div></div></div></footer>`;
}, "/src/components/Footer.astro", void 0);
export { $$SocialLinks as a, cardActionUi as c, $$Header as d, $$PhoneIcon as i, socialLinks as l, $$PlaceBubble as n, heroTone as o, $$PlaceMap as r, heroToneStyle as s, $$Footer as t, telHref as u };
