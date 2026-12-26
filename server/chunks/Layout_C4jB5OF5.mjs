import { A as renderSlot, E as Fragment$2, F as renderHead, I as addAttribute, L as unescapeHTML, N as renderTemplate, P as maybeRenderHead, R as createRenderInstruction, S as templateExit, T as renderComponent, x as templateEnter } from "./sequence_DeT31YPP.mjs";
import { t as createComponent } from "./astro-component_BOToPd1q.mjs";
import { t as createAstro } from "./compiler_DT1nWyU4.mjs";
import { St as siteConfig, h as referenceCases, x as serializeJsonLd } from "./siteMapPage_CkFtlGxo.mjs";
import { n as propertyHome, r as propertyLabel } from "./chunk-EVVIZ3BW_CHJ-avFt.mjs";
import { r as isExcluded } from "./sitemap_D3pqWohc.mjs";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// node_modules/@fontsource/lato/files/lato-latin-400-normal.woff2?url
var lato_latin_400_normal_default = "/_astro/lato-latin-400-normal.BEhtfm5r.woff2";
// src/lib/groundShapes.ts
var GROUND_KINDS = [
	"capsule",
	"quarter-tl",
	"quarter-tr",
	"quarter-br",
	"quarter-bl",
	"half",
	"rect"
];
/** Navy is the structure, so it is drawn most often. */
var COLOURS = [
	"navy",
	"navy",
	"navy",
	"bordeaux",
	"bordeaux",
	"coral",
	"gold"
];
var PLANES = [
	{
		id: "far",
		speed: .14,
		count: 2,
		size: [6, 8.5],
		bands: [[-4, 16], [74, 92]]
	},
	{
		id: "mid",
		speed: .3,
		count: 2,
		size: [11, 14],
		bands: [[-10, 8], [80, 92]]
	},
	{
		id: "near",
		speed: .5,
		count: 1,
		size: [17, 22],
		bands: [[-14, 4], [84, 94]]
	}
];
var GROUND_SEED = 2005;
/** mulberry32 — small, fast, and the same numbers on every runtime. */
function seededRandom(seed) {
	let a = seed >>> 0;
	return () => {
		a = a + 0x6d2b79f5 >>> 0;
		let t = a;
		t = Math.imul(t ^ t >>> 15, t | 1);
		t ^= t + Math.imul(t ^ t >>> 7, t | 61);
		return ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
var round$1 = (value, places = 2) => Number(value.toFixed(places));
function proportions(kind, size) {
	if (kind === "capsule") return [size, size * .4];
	if (kind === "half") return [size, size / 2];
	if (kind === "rect") return [size, size * .72];
	return [size, size];
}
/** Minimum distance between two bodies of a plane, in the % space. */
var MIN_GAP = 26;
function generateGround(seed = GROUND_SEED) {
	const random = seededRandom(seed);
	const pick = (list) => list[Math.floor(random() * list.length)];
	const between = (min, max) => min + random() * (max - min);
	const sign = () => random() < .5 ? -1 : 1;
	return PLANES.map((spec) => {
		const shapes = [];
		const slice = 100 / spec.count;
		for (let index = 0; index < spec.count; index += 1) {
			let x = 0;
			let y = 0;
			for (let attempt = 0; attempt < 24; attempt += 1) {
				const [left, right] = spec.bands;
				x = (index + Math.floor(random() * 2)) % 2 === 0 ? between(...left) : between(...right);
				y = index * slice + between(slice * .1, slice * .8);
				if (shapes.every((other) => Math.hypot(other.x - x, other.y - y) >= MIN_GAP)) break;
			}
			const kind = pick(GROUND_KINDS);
			const [width, height] = proportions(kind, between(spec.size[0], spec.size[1]));
			shapes.push({
				kind,
				colour: pick(COLOURS),
				x: round$1(x),
				y: round$1(y),
				width: round$1(width),
				height: round$1(height),
				rx: round$1(sign() * between(10, 22), 1),
				ry: round$1(sign() * between(18, 30), 1),
				vx: round$1(sign() * between(.025, .05), 4),
				vy: round$1(sign() * between(.035, .07), 4)
			});
		}
		return {
			id: spec.id,
			speed: spec.speed,
			shapes
		};
	});
}
// src/components/PageGround.astro
createAstro("https://tracht-digital.de");
var $$PageGround = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PageGround;
	const { bare = false } = Astro.props;
	const planes = bare ? [] : generateGround();
	const RINGS = 3;
	const COPIES = [
		0,
		1,
		2
	];
	return renderTemplate`${maybeRenderHead($$result)}<div class="page-ground" aria-hidden="true" data-astro-cid-lkflsutq>${planes.map((plane) => renderTemplate`<div${addAttribute(`page-ground__plane page-ground__plane--${plane.id}`, "class")}${addAttribute(`--speed: ${plane.speed}`, "style")} data-astro-cid-lkflsutq>${COPIES.map((copy) => renderTemplate`<div class="page-ground__tile"${addAttribute(`--copy: ${copy}`, "style")} data-astro-cid-lkflsutq>${plane.shapes.map((shape) => renderTemplate`<span class="page-ground__shape"${addAttribute(`left: ${shape.x}%; top: ${shape.y}%; --w: ${shape.width}; --h: ${shape.height}; --rx: ${shape.rx}; --ry: ${shape.ry}; --vx: ${shape.vx}; --vy: ${shape.vy}`, "style")} data-astro-cid-lkflsutq><span class="page-ground__body" data-astro-cid-lkflsutq>${Array.from({ length: RINGS }, (_, index) => renderTemplate`<span${addAttribute(`page-ground__layer tds-shape tds-shape--outline tds-shape--${shape.kind} tds-shape--${shape.colour}`, "class")}${addAttribute(`--z: ${RINGS - index}`, "style")} data-astro-cid-lkflsutq></span>`)}<span${addAttribute(`page-ground__layer page-ground__face tds-shape tds-shape--${shape.kind} tds-shape--${shape.colour}`, "class")} data-astro-cid-lkflsutq></span></span></span>`)}</div>`)}</div>`)}</div>`;
}, "/src/components/PageGround.astro", void 0);
// src/components/PageScrollbar.astro
var $$PageScrollbar = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="page-scrollbar" data-page-scrollbar-rail data-state="hidden" aria-hidden="true" data-astro-cid-cbovbbeu><button type="button" tabindex="-1" class="page-scrollbar__arrow" data-scrollbar-up data-astro-cid-cbovbbeu><svg data-scrollbar-arrow width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-cbovbbeu><path d="M2 8 6 4l4 4" data-astro-cid-cbovbbeu></path></svg></button><div class="page-scrollbar__track" data-scrollbar-track data-astro-cid-cbovbbeu><div class="page-scrollbar__thumb" data-scrollbar-thumb data-astro-cid-cbovbbeu><span class="page-scrollbar__pill" data-scrollbar-pill data-astro-cid-cbovbbeu></span></div></div><button type="button" tabindex="-1" class="page-scrollbar__arrow" data-scrollbar-down data-astro-cid-cbovbbeu><svg data-scrollbar-arrow width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-cbovbbeu><path d="M2 4l4 4 4-4" data-astro-cid-cbovbbeu></path></svg></button></div>${renderScript($$result, "/src/components/PageScrollbar.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/PageScrollbar.astro", void 0);
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-ACLT4QON.js
var translations = {
	de: {
		nav: {
			about: "Über mich",
			services: "Leistungen",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Prozess",
			blog: "Ratgeber",
			contact: "Kontakt",
			cta: "Unverbindlich anfragen",
			pricing: "Preise"
		},
		blog: {
			label: "Ratgeber",
			headline: "Ratgeber für",
			headlineAccent: "Betriebe",
			readMore: "Weiterlesen",
			allPosts: "Alle Artikel",
			posts: [
				{
					category: "Digitalisierung",
					title: "Digitalisierung fängt nicht beim Großprojekt an.",
					excerpt: "Sie fängt bei dem einen Ablauf an, der Sie jede Woche Stunden kostet, und den außer Ihnen niemand sieht.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "Handgeschriebene Liste auf einem Klemmbrett neben einem Laptop, warmes Morgenlicht, Werkstatt im Hintergrund."
				},
				{
					category: "Webshop",
					title: "Lohnt sich ein Webshop für mein Ladengeschäft?",
					excerpt: "Nicht für jedes Sortiment. Vier Fragen, die die Antwort meist schon vorwegnehmen.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "Ladentheke von oben, Produkte, ein Notizblock und ein Smartphone mit offener Produktliste."
				},
				{
					category: "Werkzeuge",
					title: "Excel-Tabelle oder eigenes Werkzeug?",
					excerpt: "Eine Tabelle ist erstaunlich weit tragfähig. Es gibt aber drei Punkte, an denen sie zuverlässig kippt.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "Bildschirm mit einer weit gescrollten Tabelle, daneben ein Notizzettel mit Formelfragment."
				}
			]
		},
		contact: {
			label: "Kontakt",
			headline: "Kontakt",
			headlineAccent: "",
			sub: "Zwei Sätze dazu, wo es hakt, genügen. Antwort in der Regel innerhalb von 24 Stunden.",
			form: {
				name: "Name",
				namePlaceholder: "Hanna Schmidt",
				email: "E-Mail",
				emailPlaceholder: "hanna@manufaktur.de",
				company: "Unternehmen (optional)",
				companyPlaceholder: "Schmidt Manufaktur",
				message: "Nachricht",
				messagePlaceholder: "Wir pflegen unsere Preise noch in drei Listen gleichzeitig. Das kostet jede Woche einen halben Tag.",
				consent: "Ich willige in die Verarbeitung meiner Daten gemäß der",
				consentLink: "Datenschutzerklärung",
				consentSuffix: "ein.",
				submit: "Nachricht senden",
				submitting: "Wird gesendet …",
				successTitle: "Nachricht erhalten!",
				successMessage: "Danke für Ihre Nachricht. Ich melde mich in der Regel innerhalb von 24 Stunden.",
				errorMessage: "Etwas ist schiefgelaufen. Bitte versuchen Sie es noch einmal."
			},
			info: {
				emailLabel: "E-Mail",
				phoneLabel: "Handy",
				locationLabel: "Standort",
				socialLabel: "Social",
				email: "kontakt@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · nähe Hamburg"
			}
		},
		footer: {
			slogan: "Websites, Software und Digitalisierung für Betriebe.",
			tagline: "Aus der Nähe von Hamburg.",
			nav: "Navigation",
			contactTitle: "Kontakt",
			copyright: "© 2026 Tracht Digital Solutions. Alle Rechte vorbehalten.",
			impressum: "Impressum",
			datenschutz: "Datenschutz",
			pricing: "Preise"
		},
		errors: {
			name: "Bitte geben Sie Ihren Namen an.",
			email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
			message: "Mindestens 20 Zeichen, bitte.",
			consent: "Zustimmung erforderlich."
		},
		cookieNotice: {
			label: "Hinweis zu Cookies und Datenschutz",
			siteText: "Keine Tracking-Cookies: Nur technisch nötige Einstellungen wie das Farbschema bleiben lokal im Browser.",
			panelText: "Dieser Bereich verwendet ausschließlich ein technisch notwendiges Cookie für die sichere Anmeldung (Session-Cookie). Es findet kein Tracking statt.",
			privacy: "Mehr in der Datenschutzerklärung.",
			accept: "Verstanden",
			consentText: "Wir zeigen auf diesem Blog Werbung von Google AdSense. Dafür werden nur mit Ihrer Einwilligung Cookies und ähnliche Technologien zu Werbezwecken gesetzt. Ihre Wahl ist freiwillig und jederzeit änderbar.",
			consentAccept: "Akzeptieren",
			consentDecline: "Ablehnen"
		},
		consent: {
			label: "Datenschutz-Einstellungen",
			title: "Ihre Auswahl",
			intro: "Notwendige Speicherung ist immer aktiv, alles Weitere nur mit Zustimmung.",
			privacy: "Datenschutzerklärung",
			imprint: "Impressum",
			acceptAll: "Alle akzeptieren",
			necessaryOnly: "Nur notwendige",
			settings: "Einstellungen",
			save: "Auswahl speichern",
			close: "Schließen",
			manage: "Cookie-Einstellungen",
			alwaysOn: "Immer aktiv",
			categories: {
				necessary: {
					label: "Notwendig",
					description: "Speichert, was die Seite zum Betrieb braucht: Ihr Farbschema, Ihre Sprache, den Inhalt Ihres Warenkorbs und diese Auswahl selbst. Ohne diese Speicherung funktioniert die Seite nicht, deshalb ist sie nicht abwählbar (§ 25 Abs. 2 Nr. 2 TDDDG)."
				},
				functional: {
					label: "Komfort",
					description: "Merkt sich, was die Bedienung angenehmer macht, für den Betrieb aber nicht nötig ist: die zuletzt gewählte Ansicht, dass Sie die Startanimation schon gesehen haben, und im Journal, welche Themen Sie gelesen haben, um passende Artikel vorzuschlagen. Gespeichert nur in Ihrem Browser, höchstens 180 Tage."
				},
				analytics: {
					label: "Statistik",
					description: "Eigene Reichweitenmessung: welche Seiten gelesen werden, woher Besucher kommen, welche Schaltflächen sie nutzen und wo sie abbrechen. Dafür speichert Ihr Browser eine zufällige Kennung für 30 Tage. Ihre IP-Adresse wird nicht gespeichert, die Daten liegen auf unserem Server in Deutschland und gehen an niemanden weiter."
				},
				marketing: {
					label: "Werbung",
					description: "Erlaubt Werbeanzeigen und die dafür nötigen Cookies unserer Werbepartner. Ohne Ihre Einwilligung wird kein Werbeskript geladen."
				}
			},
			placeholder: {
				title: "Externer Inhalt",
				body: "Dieser Inhalt wird von {provider} geladen. Dabei werden Ihre IP-Adresse und Angaben zu Ihrem Gerät an {provider} übertragen.",
				load: "Inhalt laden",
				settings: "Dauerhaft entscheiden"
			}
		},
		season: {
			greeting: {
				christmas: "Frohe Weihnachten und erholsame Feiertage",
				newyear: "Einen guten Start ins neue Jahr",
				easter: "Frohe Ostern",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Frohe Weihnachten! Ein kleiner Tipp: Tippen Sie auf der Seite „schnee“.",
				newyear: "Einen guten Start ins neue Jahr! Ein kleiner Tipp: Tippen Sie auf der Seite „prost“.",
				easter: "Frohe Ostern! Ein kleiner Tipp: Tippen Sie auf der Seite „hase“.",
				halloween: "Happy Halloween! Ein kleiner Tipp: Tippen Sie auf der Seite „buh“."
			},
			/** Beside the logo: "[Logo] wünscht Ihnen …". */
			wish: {
				christmas: "wünscht Ihnen frohe Weihnachten",
				newyear: "wünscht Ihnen einen guten Rutsch",
				easter: "wünscht Ihnen frohe Ostern",
				halloween: "wünscht Ihnen ein schaurig-schönes Halloween"
			},
			/** A hidden figure's accessible name (`mountSeasonFinds`); nothing visible. */
			find: "Versteckte Figur"
		},
		a11y: { skipToContent: "Zum Inhalt springen" },
		toast: { dismiss: "Schließen" }
	},
	en: {
		nav: {
			about: "About",
			services: "Services",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Process",
			blog: "Ratgeber",
			contact: "Contact",
			cta: "Get in touch",
			pricing: "Pricing"
		},
		blog: {
			label: "Guides",
			headline: "Guides for",
			headlineAccent: "businesses",
			readMore: "Read more",
			allPosts: "All articles",
			posts: [
				{
					category: "Digitalization",
					title: "Digitalization doesn't start with a big project.",
					excerpt: "It starts with the one routine that costs you hours every week, the one nobody but you can see.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "A handwritten list on a clipboard beside a laptop, warm morning light, workshop in the background."
				},
				{
					category: "Online shop",
					title: "Is an online shop worth it for my local business?",
					excerpt: "Not for every range of products. Four questions that usually answer it for you.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "A shop counter from above, products, a notepad and a phone showing an open product list."
				},
				{
					category: "Tools",
					title: "Spreadsheet or a tool of your own?",
					excerpt: "A spreadsheet carries you surprisingly far. There are three points, though, where it reliably tips over.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "A screen showing a spreadsheet scrolled far down, next to a sticky note with a fragment of a formula."
				}
			]
		},
		contact: {
			label: "Contact",
			headline: "Contact",
			headlineAccent: "",
			sub: "Two sentences on where things are stuck are enough. Replies usually within 24 hours.",
			form: {
				name: "Name",
				namePlaceholder: "Alex Marlow",
				email: "Email",
				emailPlaceholder: "alex@marlow.studio",
				company: "Company (optional)",
				companyPlaceholder: "Marlow Studios",
				message: "Message",
				messagePlaceholder: "We still keep our prices in three separate lists. It costs us half a day every week.",
				consent: "I consent to the processing of my data in accordance with the",
				consentLink: "Privacy Policy",
				consentSuffix: ".",
				submit: "Send message",
				submitting: "Sending …",
				successTitle: "Message received!",
				successMessage: "Thank you for your message. I'll get back to you within 24 hours.",
				errorMessage: "Something went wrong. Please try again."
			},
			info: {
				emailLabel: "Email",
				phoneLabel: "Mobile",
				locationLabel: "Location",
				socialLabel: "Social",
				email: "contact@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · near Hamburg"
			}
		},
		footer: {
			slogan: "Websites, software and digitalization for businesses.",
			tagline: "From near Hamburg.",
			nav: "Navigation",
			contactTitle: "Contact",
			copyright: "© 2026 Tracht Digital Solutions. All rights reserved.",
			impressum: "Legal Notice",
			datenschutz: "Privacy Policy",
			pricing: "Pricing"
		},
		errors: {
			name: "Please enter your name.",
			email: "Please enter a valid email address.",
			message: "At least 20 characters, please.",
			consent: "Consent required."
		},
		cookieNotice: {
			label: "Cookie and privacy notice",
			siteText: "No tracking cookies: only necessary preferences such as your colour scheme stay local in your browser.",
			panelText: "This area only uses one technically necessary cookie for secure sign-in (session cookie). No tracking takes place.",
			privacy: "More in the privacy policy.",
			accept: "Got it",
			consentText: "This blog shows advertising from Google AdSense. Cookies and similar technologies are set for advertising only with your consent. Your choice is free and can be changed at any time.",
			consentAccept: "Accept",
			consentDecline: "Decline"
		},
		consent: {
			label: "Privacy settings",
			title: "Your choice",
			intro: "Necessary storage is always on; anything else only with consent.",
			privacy: "Privacy policy",
			imprint: "Legal notice",
			acceptAll: "Accept all",
			necessaryOnly: "Necessary only",
			settings: "Settings",
			save: "Save choice",
			close: "Close",
			manage: "Cookie settings",
			alwaysOn: "Always on",
			categories: {
				necessary: {
					label: "Necessary",
					description: "Stores what the site needs to operate: your colour scheme, your language, the contents of your basket and this choice itself. The site does not work without it, which is why it cannot be switched off (sec. 25(2) no. 2 TDDDG)."
				},
				functional: {
					label: "Convenience",
					description: "Remembers what makes the site nicer to use but is not required to operate it: the view you last picked, that you have already seen the opening animation, and in the journal which topics you read, so it can suggest matching articles. Stored only in your browser, for at most 180 days."
				},
				analytics: {
					label: "Statistics",
					description: "Our own audience measurement: which pages get read, where visitors come from, which buttons they use and where they drop off. Your browser stores a random identifier for 30 days. Your IP address is not stored; the data stays on our server in Germany and is shared with no one."
				},
				marketing: {
					label: "Advertising",
					description: "Allows advertisements and the cookies our advertising partners need for them. Without your consent no advertising script is loaded."
				}
			},
			placeholder: {
				title: "External content",
				body: "This content is loaded from {provider}. Doing so transmits your IP address and details about your device to {provider}.",
				load: "Load content",
				settings: "Decide permanently"
			}
		},
		season: {
			greeting: {
				christmas: "Merry Christmas and happy holidays",
				newyear: "A happy start to the new year",
				easter: "Happy Easter",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Merry Christmas! A small tip: type “snow” anywhere on the page.",
				newyear: "A happy new year! A small tip: type “cheers” anywhere on the page.",
				easter: "Happy Easter! A small tip: type “bunny” anywhere on the page.",
				halloween: "Happy Halloween! A small tip: type “boo” anywhere on the page."
			},
			/** Beside the logo: "[Logo] wishes you …". */
			wish: {
				christmas: "wishes you a merry Christmas",
				newyear: "wishes you a happy new year",
				easter: "wishes you a happy Easter",
				halloween: "wishes you a spooky Halloween"
			},
			find: "Hidden figure"
		},
		a11y: { skipToContent: "Skip to content" },
		toast: { dismiss: "Dismiss" }
	}
};
// src/lib/i18n.ts
function resolveLang(currentLocale) {
	return currentLocale === "en" ? "en" : "de";
}
function tFor(currentLocale) {
	return translations[resolveLang(currentLocale)];
}
/** Prefix a site-internal path with the EN locale segment when needed. */
function localizePath(path, lang) {
	if (lang === "de") return path;
	if (path.startsWith("/en/") || path === "/en") return path;
	if (path === "/") return "/en/";
	return `/en${path.startsWith("/") ? "" : "/"}${path}`;
}
// src/components/A11yTools.astro
createAstro("https://tracht-digital.de");
var $$A11yTools = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$A11yTools;
	const copy = resolveLang(Astro.currentLocale) === "en" ? {
		open: "Accessibility settings",
		title: "Accessibility",
		text: "Larger text",
		contrast: "Higher contrast",
		motion: "Motion off",
		close: "Close"
	} : {
		open: "Einstellungen zur Barrierefreiheit",
		title: "Barrierefreiheit",
		text: "Größere Schrift",
		contrast: "Hoher Kontrast",
		motion: "Bewegung aus",
		close: "Schließen"
	};
	const toggles = [
		{
			pref: "text",
			label: copy.text
		},
		{
			pref: "contrast",
			label: copy.contrast
		},
		{
			pref: "motion",
			label: copy.motion
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<button type="button" class="a11y-toggle" popovertarget="a11y-panel"${addAttribute(copy.open, "aria-label")} data-a11y-open hidden data-astro-cid-jzswpfjk><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-jzswpfjk><circle cx="12" cy="4.5" r="1.75" data-astro-cid-jzswpfjk></circle><path d="M5 8.5l7 1.5 7-1.5" data-astro-cid-jzswpfjk></path><path d="M12 10v4.5" data-astro-cid-jzswpfjk></path><path d="M9 21l3-6.5 3 6.5" data-astro-cid-jzswpfjk></path></svg></button><div id="a11y-panel" popover class="a11y-panel" role="dialog" aria-labelledby="a11y-panel-title" data-astro-cid-jzswpfjk><div class="a11y-panel__head" data-astro-cid-jzswpfjk><p id="a11y-panel-title" class="a11y-panel__title" data-astro-cid-jzswpfjk>${copy.title}</p><button type="button" class="a11y-panel__close" popovertarget="a11y-panel" popovertargetaction="hide" data-astro-cid-jzswpfjk><span class="sr-only" data-astro-cid-jzswpfjk>${copy.close}</span><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-jzswpfjk><line x1="6" y1="6" x2="18" y2="18" data-astro-cid-jzswpfjk></line><line x1="18" y1="6" x2="6" y2="18" data-astro-cid-jzswpfjk></line></svg></button></div><ul class="a11y-panel__list" data-astro-cid-jzswpfjk>${toggles.map((toggle) => renderTemplate`<li data-astro-cid-jzswpfjk><button type="button" class="a11y-switch" aria-pressed="false"${addAttribute(toggle.pref, "data-a11y-pref")} data-astro-cid-jzswpfjk><span class="a11y-switch__label" data-astro-cid-jzswpfjk>${toggle.label}</span><span class="a11y-switch__track" aria-hidden="true" data-astro-cid-jzswpfjk><span class="a11y-switch__thumb" data-astro-cid-jzswpfjk></span></span></button></li>`)}</ul></div>${renderScript($$result, "/src/components/A11yTools.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/A11yTools.astro", void 0);
// src/components/FloatingCta.astro
createAstro("https://tracht-digital.de");
var $$FloatingCta = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FloatingCta;
	const lang = resolveLang(Astro.currentLocale);
	const home = localizePath("/", lang);
	const href = `${home === "/" ? "" : home.replace(/\/$/, "")}/#contact`;
	const label = lang === "de" ? "Zum Kontaktformular" : "Go to the contact form";
	const topLabel = lang === "en" ? "Back to top" : "Nach oben";
	const regionLabel = lang === "en" ? "Quick access" : "Schnellzugriff";
	return renderTemplate`${maybeRenderHead($$result)}<aside class="floating-cta-group"${addAttribute(regionLabel, "aria-label")} data-scrolled-down="false" data-astro-cid-72f5watn><div class="tree-slot tree-slot--top" data-astro-cid-72f5watn><div class="tree-slot__inner" data-astro-cid-72f5watn><button type="button" class="floating-cta-top"${addAttribute(topLabel, "aria-label")} data-astro-cid-72f5watn><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="tree-icon" data-astro-cid-72f5watn><line x1="12" y1="19" x2="12" y2="5" data-astro-cid-72f5watn></line><polyline points="5 12 12 5 19 12" data-astro-cid-72f5watn></polyline></svg></button></div></div><div class="tree-slot tree-slot--a11y" data-astro-cid-72f5watn><div class="tree-slot__inner" data-astro-cid-72f5watn>${renderComponent($$result, "A11yTools", $$A11yTools, { "data-astro-cid-72f5watn": true })}</div></div><div class="tree-slot tree-slot--trunk" data-astro-cid-72f5watn><div class="tree-slot__inner" data-astro-cid-72f5watn><span class="floating-cta-track" aria-hidden="true" data-astro-cid-72f5watn><svg class="floating-cta-track__chevrons" width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-72f5watn><polyline points="8 3 2 9 8 15" data-astro-cid-72f5watn></polyline><polyline points="18 3 12 9 18 15" data-astro-cid-72f5watn></polyline></svg></span><a${addAttribute(href, "href")} class="floating-cta"${addAttribute(label, "aria-label")} draggable="false" data-track="floating-cta" data-astro-cid-72f5watn><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="tree-icon floating-cta__icon" data-astro-cid-72f5watn><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" data-astro-cid-72f5watn></path></svg></a></div></div></aside><script>
  (function () {
    var group = document.currentScript && document.currentScript.previousElementSibling;
    if (group && document.getElementById("hero")) group.setAttribute("data-hero-start", "");
  })();
<\/script>${renderScript($$result, "/src/components/FloatingCta.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/FloatingCta.astro", void 0);
// src/lib/arrowPaths.ts
var ARROW_PATHS = {
	right: "m9 6 6 6-6 6",
	left: "m15 6-6 6 6 6",
	"up-right": "M8.5 7.5h8v8",
	down: "m6 9 6 6 6-6"
};
// src/components/ui/Arrow.astro
createAstro("https://tracht-digital.de");
var $$Arrow = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Arrow;
	const { dir = "right", class: className } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(["lp-arrow", className], "class:list")} viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path${addAttribute(ARROW_PATHS[dir], "d")}></path></svg>`;
}, "/src/components/ui/Arrow.astro", void 0);
// src/lib/navigation.ts
function sectionLinks(lang) {
	const de = lang === "de";
	return [
		{
			id: "services",
			label: de ? "Leistungen" : "Services"
		},
		...referenceCases.length > 0 ? [{
			id: "cases",
			label: de ? "Projekte" : "Projects"
		}] : [],
		{
			id: "process",
			label: de ? "Vorgehen" : "Process"
		}
	];
}
function propertyLinks(lang) {
	return [
		{
			id: "journal",
			label: propertyLabel("journal", lang),
			href: propertyHome("journal", lang)
		},
		{
			id: "tools",
			label: propertyLabel("tools", lang),
			href: propertyHome("tools", lang)
		},
		{
			id: "portal",
			label: lang === "de" ? "Kundenportal" : "Customer portal",
			href: siteConfig.portalUrl
		},
		{
			id: "shop",
			label: propertyLabel("shop", lang),
			href: propertyHome("shop", lang)
		}
	];
}
// src/components/PropertyTabs.astro
createAstro("https://tracht-digital.de");
var $$PropertyTabs = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PropertyTabs;
	const lang = resolveLang(Astro.currentLocale);
	const links = propertyLinks(lang);
	const navLabel = lang === "de" ? "Weitere Angebote" : "More from Tracht Digital";
	const external = lang === "de" ? "(öffnet eine andere Website)" : "(opens another website)";
	const ICONS = {
		journal: ["M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z", "M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"],
		tools: ["M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"],
		portal: ["M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
		shop: [
			"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z",
			"M3 6h18",
			"M16 10a4 4 0 0 1-8 0"
		]
	};
	return renderTemplate`${maybeRenderHead($$result)}<nav class="property-tabs"${addAttribute(navLabel, "aria-label")} data-property-tabs data-astro-cid-f3l3wxva><template data-property-tabs-src data-astro-cid-f3l3wxva>${templateEnter($$result)}<ul class="property-tabs__list" data-astro-cid-f3l3wxva>${links.map((link) => renderTemplate`<li data-astro-cid-f3l3wxva><a${addAttribute(link.href, "data-to")} class="property-tab"${addAttribute(link.id, "data-property-tab")} rel="noopener" data-astro-cid-f3l3wxva><span class="property-tab__label" data-astro-cid-f3l3wxva>${link.label}<span class="sr-only" data-astro-cid-f3l3wxva> ${external}</span></span><span aria-hidden="true" class="property-tab__arrow" data-astro-cid-f3l3wxva>${renderComponent($$result, "Arrow", $$Arrow, {
		"dir": "up-right",
		"data-astro-cid-f3l3wxva": true
	})}</span><svg aria-hidden="true" class="property-tab__icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-f3l3wxva>${ICONS[link.id].map((d) => renderTemplate`<path${addAttribute(d, "d")} data-astro-cid-f3l3wxva></path>`)}</svg></a></li>`)}</ul>${templateExit($$result)}</template><script>
    (function (t) {
      var q = matchMedia("(min-width: 64rem) and (hover: hover) and (pointer: fine)");
      function show() {
        if (!t.isConnected || !q.matches) return;
        var list = t.content.cloneNode(true);
        list.querySelectorAll("[data-to]").forEach(function (a) {
          a.setAttribute("href", a.getAttribute("data-to"));
        });
        t.replaceWith(list);
      }
      show();
      if (t.isConnected) q.addEventListener("change", show);
    })(document.currentScript.previousElementSibling);
  <\/script></nav>${renderScript($$result, "/src/components/PropertyTabs.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/PropertyTabs.astro", void 0);
// src/components/JsonLd.astro
createAstro("https://tracht-digital.de");
var $$JsonLd = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$JsonLd;
	const { data } = Astro.props;
	return renderTemplate`${(Array.isArray(data) ? data : [data]).map((graph) => renderTemplate`<script type="application/ld+json">${unescapeHTML(serializeJsonLd(graph))}<\/script>`)}`;
}, "/src/components/JsonLd.astro", void 0);
var STATE_KEY = /* @__PURE__ */ Symbol.for("@tracht-digital-labs/tds-shared:api-state");
var state = (() => {
	const host = globalThis;
	const existing = host[STATE_KEY];
	if (existing !== void 0) return existing;
	const fresh = {
		cached: null,
		runtimePromise: null,
		runtimeValue: null,
		onUnauthorized: null,
		headersProvider: null
	};
	host[STATE_KEY] = fresh;
	return fresh;
})();
var trimEnd = (value) => value.replace(/\/+$/, "");
var RUNTIME_CONFIG_PATH = "/tds-runtime.json";
async function runtimeConfig() {
	if (state.runtimePromise !== null) return state.runtimePromise;
	if (typeof document === "undefined" || typeof fetch !== "function") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	let declared = "";
	try {
		declared = document.querySelector(`meta[name="tds-api-base"]`)?.getAttribute("content") ?? "";
	} catch {}
	if (declared.trim() !== "") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	state.runtimePromise = (async () => {
		try {
			const res = await fetch(RUNTIME_CONFIG_PATH, {
				credentials: "same-origin",
				headers: { Accept: "application/json" },
				signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(3e3) : void 0
			});
			if (!res.ok) return null;
			if (!(res.headers.get("content-type") ?? "").includes("json")) return null;
			const parsed = await res.json();
			if (parsed === null || typeof parsed !== "object") return null;
			const config = parsed;
			if (typeof config.apiBase === "string" && config.apiBase !== "") state.cached = trimEnd(config.apiBase);
			state.runtimeValue = config;
			return config;
		} catch {
			return null;
		}
	})();
	return state.runtimePromise;
}
async function runtimeSetting(key, fallback) {
	const value = (await runtimeConfig())?.[key];
	return typeof value === "string" && value !== "" ? value : fallback;
}
function apiBase() {
	if (state.cached !== null) return state.cached;
	const env = typeof import.meta !== "undefined" ? Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"PUBLIC_DEMO_MODE": "false",
		"SITE": "https://tracht-digital.de",
		"SSR": true
	}, {
		_: "/opt/hostedtoolcache/node/22.24.0/x64/bin/npm",
		PATH: "/home/runner/work/tds-landingpage-frontend/tds-landingpage-frontend/node_modules/.bin:/home/runner/work/tds-landingpage-frontend/node_modules/.bin:/home/runner/work/node_modules/.bin:/home/runner/node_modules/.bin:/home/node_modules/.bin:/node_modules/.bin:/opt/hostedtoolcache/node/22.24.0/x64/lib/node_modules/npm/node_modules/@npmcli/run-script/lib/node-gyp-bin:/opt/hostedtoolcache/node/22.24.0/x64/bin:/snap/bin:/home/runner/.local/bin:/opt/pipx_bin:/home/runner/.cargo/bin:/home/runner/.config/composer/vendor/bin:/usr/local/.ghcup/bin:/home/runner/.dotnet/tools:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin"
	})?.PUBLIC_API_BASE ?? "" : "";
	if (typeof document === "undefined") return trimEnd(env || "https://api.tracht-digital.de");
	let meta = "";
	try {
		meta = document.querySelector(`meta[name="tds-api-base"]`)?.getAttribute("content") ?? "";
	} catch {}
	state.cached = trimEnd(meta.trim() || env || "https://api.tracht-digital.de");
	return state.cached;
}
function apiUrl(path) {
	if (/^(https?:)?\/\//i.test(path)) return path;
	return `${apiBase()}${path.startsWith("/") ? "" : "/"}${path}`;
}
async function apiFetch(path, init = {}) {
	await runtimeConfig();
	const url = apiUrl(path);
	let extra = {};
	if (state.headersProvider !== null) try {
		extra = state.headersProvider(url);
	} catch {}
	const res = await fetch(url, {
		credentials: "include",
		...init,
		headers: {
			...extra,
			...init.headers
		}
	});
	if (res.status === 401 && state.onUnauthorized !== null) try {
		await state.onUnauthorized(url);
	} catch {}
	return res;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-6NUK6EOF.js
var STR = {
	de: {
		close: "Schließen",
		hide: "Ausblenden",
		chat: "Chat",
		faq: "FAQ",
		docs: "Hilfe",
		contact: "Kontakt",
		startPrompt: "Schreib uns, wir antworten so schnell wie möglich.",
		namePh: "Name (optional)",
		emailPh: "E-Mail (optional)",
		msgPh: "Nachricht …",
		send: "Senden",
		start: "Chat starten",
		subjectPh: "Betreff (optional)",
		contactMsgPh: "Deine Nachricht …",
		contactSend: "Absenden",
		contactOk: "Danke! Wir melden uns.",
		contactErr: "Bitte Name, gültige E-Mail und eine Nachricht (min. 20 Zeichen) angeben.",
		rate: "Zu viele Anfragen. Bitte später erneut versuchen.",
		empty: "Noch keine Nachrichten."
	},
	en: {
		close: "Close",
		hide: "Hide",
		chat: "Chat",
		faq: "FAQ",
		docs: "Help",
		contact: "Contact",
		startPrompt: "Message us, we reply as soon as we can.",
		namePh: "Name (optional)",
		emailPh: "Email (optional)",
		msgPh: "Message …",
		send: "Send",
		start: "Start chat",
		subjectPh: "Subject (optional)",
		contactMsgPh: "Your message …",
		contactSend: "Submit",
		contactOk: "Thanks! We'll be in touch.",
		contactErr: "Please provide a name, a valid email and a message (min. 20 chars).",
		rate: "Too many requests. Please try again later.",
		empty: "No messages yet."
	}
};
var POLL_MS = 4e3;
function sessionKey(frontend) {
	return `tds-live-chat-session:${frontend}`;
}
function ChatPane({ api, frontend, greeting, t }) {
	const [session, setSession] = useState(null);
	const [messages, setMessages] = useState([]);
	const [draft, setDraft] = useState("");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [busy, setBusy] = useState(false);
	const endRef = useRef(null);
	const cursor = useRef(0);
	useEffect(() => {
		try {
			const raw = localStorage.getItem(sessionKey(frontend));
			if (raw) setSession(JSON.parse(raw));
		} catch {}
	}, [frontend]);
	const poll = useCallback(async () => {
		if (!session) return;
		const res = await api(`/live-chat-cta/chat/${session.id}/messages?since=${cursor.current}`, { headers: { "X-Chat-Token": session.token } });
		if (res.ok) {
			const incoming = (await res.json()).messages ?? [];
			if (incoming.length > 0) {
				cursor.current = incoming[incoming.length - 1].id;
				setMessages((m) => [...m, ...incoming]);
			}
		}
	}, [api, session]);
	useEffect(() => {
		if (!session) return;
		poll();
		const timer = setInterval(() => void poll(), POLL_MS);
		return () => clearInterval(timer);
	}, [session, poll]);
	useEffect(() => {
		endRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [messages]);
	const start = async () => {
		const body = draft.trim();
		if (!body) return;
		setBusy(true);
		const res = await api("/live-chat-cta/chat", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				name,
				email,
				frontend,
				message: body
			})
		});
		setBusy(false);
		if (res.ok) {
			const d = await res.json();
			const s = {
				id: d.id,
				token: d.token
			};
			try {
				localStorage.setItem(sessionKey(frontend), JSON.stringify(s));
			} catch {}
			setSession(s);
			setDraft("");
		}
	};
	const send = async () => {
		if (!session) return;
		const body = draft.trim();
		if (!body) return;
		setBusy(true);
		const res = await api(`/live-chat-cta/chat/${session.id}/messages`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"X-Chat-Token": session.token
			},
			body: JSON.stringify({ body })
		});
		setBusy(false);
		if (res.ok) {
			setDraft("");
			await poll();
		}
	};
	if (!session) return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__chat",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "live-chat-cta__greeting",
				children: greeting
			}),
			/* @__PURE__ */ jsx("p", {
				className: "live-chat-cta__hint",
				children: t.startPrompt
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: name,
				onChange: (e) => setName(e.target.value),
				placeholder: t.namePh,
				"aria-label": t.namePh,
				autoComplete: "name"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "email",
				value: email,
				onChange: (e) => setEmail(e.target.value),
				placeholder: t.emailPh,
				"aria-label": t.emailPh,
				autoComplete: "email"
			}),
			/* @__PURE__ */ jsx("textarea", {
				value: draft,
				onChange: (e) => setDraft(e.target.value),
				placeholder: t.msgPh,
				"aria-label": t.msgPh,
				rows: 3
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: start,
				disabled: busy || !draft.trim(),
				children: t.start
			})
		]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__chat",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "live-chat-cta__messages",
			role: "log",
			"aria-live": "polite",
			children: [
				messages.length === 0 ? /* @__PURE__ */ jsx("p", {
					className: "live-chat-cta__hint",
					children: greeting
				}) : null,
				messages.map((m) => /* @__PURE__ */ jsx("div", {
					className: `live-chat-cta__msg live-chat-cta__msg--${m.author}`,
					children: m.body
				}, m.id)),
				/* @__PURE__ */ jsx("div", { ref: endRef })
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "live-chat-cta__compose",
			children: [/* @__PURE__ */ jsx("textarea", {
				value: draft,
				onChange: (e) => setDraft(e.target.value),
				placeholder: t.msgPh,
				"aria-label": t.msgPh,
				rows: 2,
				onKeyDown: (e) => {
					if (e.key === "Enter" && !e.shiftKey) {
						e.preventDefault();
						send();
					}
				}
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: send,
				disabled: busy || !draft.trim(),
				children: t.send
			})]
		})]
	});
}
function FaqPane({ faqs }) {
	const [open, setOpen] = useState(null);
	if (faqs.length === 0) return /* @__PURE__ */ jsx("p", {
		className: "live-chat-cta__hint",
		children: "—"
	});
	return /* @__PURE__ */ jsx("ul", {
		className: "live-chat-cta__faq",
		children: faqs.map((f) => /* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("button", {
			type: "button",
			"aria-expanded": open === f.id,
			onClick: () => setOpen(open === f.id ? null : f.id),
			children: f.question
		}), open === f.id ? /* @__PURE__ */ jsx(Prose, {
			text: f.answer,
			className: "live-chat-cta__faq-answer"
		}) : null] }, f.id))
	});
}
function DocsPane({ docs }) {
	const [active, setActive] = useState(null);
	if (docs.length === 0) return /* @__PURE__ */ jsx("p", {
		className: "live-chat-cta__hint",
		children: "—"
	});
	const current = docs.find((d) => d.id === active) ?? null;
	if (current) return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__doc",
		children: [
			/* @__PURE__ */ jsx("button", {
				type: "button",
				className: "live-chat-cta__back",
				onClick: () => setActive(null),
				children: "← "
			}),
			/* @__PURE__ */ jsx("h4", { children: current.title }),
			/* @__PURE__ */ jsx(Prose, {
				text: current.body_markdown,
				className: "live-chat-cta__doc-body"
			})
		]
	});
	return /* @__PURE__ */ jsx("ul", {
		className: "live-chat-cta__docs",
		children: docs.map((d) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", {
			type: "button",
			onClick: () => setActive(d.id),
			children: d.title
		}) }, d.id))
	});
}
function ContactPane({ api, frontend, t }) {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");
	const [website, setWebsite] = useState("");
	const [busy, setBusy] = useState(false);
	const [status, setStatus] = useState(null);
	const [done, setDone] = useState(false);
	const submit = async () => {
		setBusy(true);
		setStatus(null);
		const res = await api("/live-chat-cta/contact", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				name,
				email,
				subject,
				message,
				frontend,
				website
			})
		});
		setBusy(false);
		if (res.ok) setDone(true);
		else if (res.status === 429) setStatus(t.rate);
		else setStatus(t.contactErr);
	};
	if (done) return /* @__PURE__ */ jsx("p", {
		className: "live-chat-cta__ok",
		role: "status",
		children: t.contactOk
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta__contact",
		children: [
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: name,
				onChange: (e) => setName(e.target.value),
				placeholder: t.namePh,
				"aria-label": t.namePh,
				autoComplete: "name"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "email",
				value: email,
				onChange: (e) => setEmail(e.target.value),
				placeholder: t.emailPh,
				"aria-label": t.emailPh,
				autoComplete: "email"
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: subject,
				onChange: (e) => setSubject(e.target.value),
				placeholder: t.subjectPh,
				"aria-label": t.subjectPh
			}),
			/* @__PURE__ */ jsx("textarea", {
				value: message,
				onChange: (e) => setMessage(e.target.value),
				placeholder: t.contactMsgPh,
				"aria-label": t.contactMsgPh,
				rows: 4
			}),
			/* @__PURE__ */ jsx("input", {
				type: "text",
				value: website,
				onChange: (e) => setWebsite(e.target.value),
				tabIndex: -1,
				autoComplete: "off",
				"aria-hidden": "true",
				style: {
					position: "absolute",
					left: "-9999px",
					width: 1,
					height: 1,
					opacity: 0
				}
			}),
			status ? /* @__PURE__ */ jsx("p", {
				className: "live-chat-cta__err",
				role: "alert",
				children: status
			}) : null,
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: submit,
				disabled: busy,
				children: t.contactSend
			})
		]
	});
}
function Prose({ text, className }) {
	const paragraphs = text.split(/\n{2,}/);
	return /* @__PURE__ */ jsx("div", {
		className,
		children: paragraphs.map((p, i) => /* @__PURE__ */ jsx("p", { children: p.split("\n").map((line, j) => /* @__PURE__ */ jsxs("span", { children: [line, j < p.split("\n").length - 1 ? /* @__PURE__ */ jsx("br", {}) : null] }, j)) }, i))
	});
}
var HIDDEN_KEY = "tds-live-chat-hidden";
function LiveChatCta({ frontend, apiBase, lang = "de" }) {
	const t = STR[lang === "en" ? "en" : "de"];
	const [config, setConfig] = useState(null);
	const [hidden, setHidden] = useState(true);
	const [open, setOpen] = useState(false);
	const [tab, setTab] = useState("chat");
	const launcherRef = useRef(null);
	const launcherButtonRef = useRef(null);
	const closeRef = useRef(null);
	const tabListRef = useRef(null);
	const wasOpen = useRef(false);
	const idPrefix = useId();
	useEffect(() => {
		if (open) closeRef.current?.focus();
		else if (wasOpen.current) launcherButtonRef.current?.focus();
		wasOpen.current = open;
	}, [open]);
	const api = useCallback((path, init) => apiBase ? fetch(`${apiBase}${path}`, {
		credentials: "include",
		...init
	}) : apiFetch(path, init), [apiBase]);
	useEffect(() => {
		let alive = true;
		let dismissed = false;
		try {
			dismissed = localStorage.getItem(`${HIDDEN_KEY}:${frontend}`) === "1";
		} catch {}
		api(`/live-chat-cta/config?frontend=${encodeURIComponent(frontend)}&lang=${lang}`).then((r) => r.ok ? r.json() : null).then((d) => {
			if (!alive || !d || !d.enabled) return;
			setConfig(d);
			setHidden(dismissed);
			const first = [
				"chat",
				"faq",
				"docs",
				"contact"
			].find((k) => d.tabs[k]);
			if (first) setTab(first);
		}).catch(() => {});
		return () => {
			alive = false;
		};
	}, [
		api,
		frontend,
		lang
	]);
	useEffect(() => {
		const el = launcherRef.current;
		const root = typeof document === "undefined" ? null : document.documentElement;
		if (!root) return;
		if (!el || open || hidden || !config) {
			root.style.removeProperty("--tds-right-lane");
			return;
		}
		const publish = () => {
			root.style.setProperty("--tds-right-lane", `${Math.ceil(el.getBoundingClientRect().height)}px`);
		};
		publish();
		const ro = typeof ResizeObserver === "function" ? new ResizeObserver(publish) : null;
		ro?.observe(el);
		window.addEventListener("resize", publish);
		return () => {
			ro?.disconnect();
			window.removeEventListener("resize", publish);
			root.style.removeProperty("--tds-right-lane");
		};
	}, [
		config,
		hidden,
		open
	]);
	const hide = () => {
		setHidden(true);
		setOpen(false);
		try {
			localStorage.setItem(`${HIDDEN_KEY}:${frontend}`, "1");
		} catch {}
	};
	const onTabKey = (event, keys) => {
		const index = keys.indexOf(tab);
		let next = -1;
		if (event.key === "ArrowRight") next = (index + 1) % keys.length;
		else if (event.key === "ArrowLeft") next = (index - 1 + keys.length) % keys.length;
		else if (event.key === "Home") next = 0;
		else if (event.key === "End") next = keys.length - 1;
		if (next < 0) return;
		event.preventDefault();
		const key = keys[next];
		setTab(key);
		tabListRef.current?.querySelector(`#${CSS.escape(`${idPrefix}-tab-${key}`)}`)?.focus();
	};
	if (!config || hidden) return null;
	const enabledTabs = [
		"chat",
		"faq",
		"docs",
		"contact"
	].filter((k) => config.tabs[k]);
	if (enabledTabs.length === 0) return null;
	const accent = config.cta.accent || "#050f68";
	if (!open) return /* @__PURE__ */ jsxs("div", {
		ref: launcherRef,
		className: "live-chat-cta live-chat-cta--closed",
		style: { "--lc-accent": accent },
		children: [/* @__PURE__ */ jsxs("button", {
			ref: launcherButtonRef,
			type: "button",
			className: "live-chat-cta__launcher",
			"aria-haspopup": "dialog",
			"aria-expanded": "false",
			onClick: () => setOpen(true),
			children: [/* @__PURE__ */ jsx("span", {
				className: "live-chat-cta__launcher-icon",
				"aria-hidden": "true",
				children: "💬"
			}), /* @__PURE__ */ jsx("span", {
				className: "live-chat-cta__launcher-label",
				children: config.cta.label
			})]
		}), /* @__PURE__ */ jsx("button", {
			type: "button",
			className: "live-chat-cta__hide",
			onClick: hide,
			"aria-label": t.hide,
			title: t.hide,
			children: "×"
		})]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "live-chat-cta live-chat-cta--open",
		style: { "--lc-accent": accent },
		role: "dialog",
		"aria-label": config.cta.label,
		onKeyDown: (e) => {
			if (e.key === "Escape") {
				e.stopPropagation();
				setOpen(false);
			}
		},
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "live-chat-cta__head",
				children: [/* @__PURE__ */ jsx("span", {
					className: "live-chat-cta__title",
					children: config.cta.label
				}), /* @__PURE__ */ jsx("button", {
					ref: closeRef,
					type: "button",
					className: "live-chat-cta__close",
					onClick: () => setOpen(false),
					"aria-label": t.close,
					title: t.close,
					children: "−"
				})]
			}),
			enabledTabs.length > 1 ? /* @__PURE__ */ jsx("div", {
				ref: tabListRef,
				className: "live-chat-cta__tabs",
				role: "tablist",
				"aria-label": config.cta.label,
				onKeyDown: (e) => onTabKey(e, enabledTabs),
				children: enabledTabs.map((k) => /* @__PURE__ */ jsx("button", {
					type: "button",
					role: "tab",
					id: `${idPrefix}-tab-${k}`,
					"aria-selected": tab === k,
					"aria-controls": `${idPrefix}-panel`,
					tabIndex: tab === k ? 0 : -1,
					className: tab === k ? "is-active" : "",
					onClick: () => setTab(k),
					children: t[k]
				}, k))
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "live-chat-cta__body",
				id: `${idPrefix}-panel`,
				role: enabledTabs.length > 1 ? "tabpanel" : void 0,
				"aria-labelledby": enabledTabs.length > 1 ? `${idPrefix}-tab-${tab}` : void 0,
				children: [
					tab === "chat" && config.tabs.chat ? /* @__PURE__ */ jsx(ChatPane, {
						api,
						frontend,
						greeting: config.cta.greeting,
						t
					}) : null,
					tab === "faq" && config.tabs.faq ? /* @__PURE__ */ jsx(FaqPane, { faqs: config.faqs }) : null,
					tab === "docs" && config.tabs.docs ? /* @__PURE__ */ jsx(DocsPane, { docs: config.docs }) : null,
					tab === "contact" && config.tabs.contact ? /* @__PURE__ */ jsx(ContactPane, {
						api,
						frontend,
						t
					}) : null
				]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-CKIWAE4V.js
var PREFS_COOKIE = "tds_prefs";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-JQBEG2B3.js
var SEMANTIC_CHIP_VARIANTS = [
	"neutral",
	"success",
	"warning",
	"danger",
	"info"
];
var CATEGORICAL_CHIP_VARIANTS = [
	"cat-violet",
	"cat-teal",
	"cat-amber",
	"cat-rose",
	"cat-cyan"
];
var CHIP_VARIANTS = [...SEMANTIC_CHIP_VARIANTS, ...CATEGORICAL_CHIP_VARIANTS];
new Set(CHIP_VARIANTS);
var TOAST_VARIANT_SET = /* @__PURE__ */ new Set([
	"success",
	"warning",
	"danger",
	"info"
]);
function resolveToastVariant(variant, fallback = "info") {
	const key = (variant ?? "").trim().toLowerCase();
	return TOAST_VARIANT_SET.has(key) ? key : fallback;
}
var THEME_STORAGE_KEY = "tds-theme";
var THEME_ATTRIBUTE = "data-theme";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-BFQILDHK.js
var AD_CONSENT_KEY = "tds-ad-consent";
var AD_CONSENT_EVENT = "tds-ad-consent";
function getAdConsent() {
	if (typeof window === "undefined") return null;
	try {
		const v = window.localStorage.getItem(AD_CONSENT_KEY);
		return v === "granted" || v === "denied" ? v : null;
	} catch {
		return null;
	}
}
function setAdConsent(value) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(AD_CONSENT_KEY, value);
	} catch {}
	try {
		window.dispatchEvent(new CustomEvent(AD_CONSENT_EVENT, { detail: value }));
	} catch {}
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-QA2JLIZJ.js
var CONSENT_CATEGORIES = [
	"necessary",
	"functional",
	"analytics",
	"marketing"
];
var OPTIONAL_CATEGORIES = [
	"functional",
	"analytics",
	"marketing"
];
var isOptionalCategory = (v) => typeof v === "string" && OPTIONAL_CATEGORIES.includes(v);
var necessaryOnly = () => ({
	necessary: true,
	functional: false,
	analytics: false,
	marketing: false
});
var isConsentCategory = (v) => typeof v === "string" && CONSENT_CATEGORIES.includes(v);
var CONSENT_KEY = "tds-consent";
var CONSENT_EVENT = "tds:consent-change";
var CONSENT_OPEN_EVENT = "tds:consent-open";
function readConsent() {
	if (typeof window === "undefined") return null;
	let raw = null;
	try {
		raw = window.localStorage.getItem(CONSENT_KEY);
	} catch {
		return null;
	}
	if (raw === null) return migrateLegacy();
	let parsed;
	try {
		parsed = JSON.parse(raw);
	} catch {
		return null;
	}
	const record = coerce(parsed);
	if (record === null) return null;
	if (record.v !== 2) return null;
	return record;
}
function migrateLegacy() {
	const legacy = getAdConsent();
	if (legacy === null) return null;
	return {
		v: 2,
		ts: null,
		lang: "de",
		choices: {
			...necessaryOnly(),
			marketing: legacy === "granted"
		}
	};
}
function coerce(value) {
	if (typeof value !== "object" || value === null) return null;
	const o = value;
	if (typeof o.v !== "number") return null;
	if (typeof o.choices !== "object" || o.choices === null) return null;
	const src = o.choices;
	const choices = necessaryOnly();
	for (const [k, v] of Object.entries(src)) if (isConsentCategory(k) && typeof v === "boolean") choices[k] = v;
	choices.necessary = true;
	return {
		v: o.v,
		ts: typeof o.ts === "string" ? o.ts : null,
		lang: typeof o.lang === "string" ? o.lang : "de",
		choices,
		...Array.isArray(o.shown) ? { shown: o.shown.filter(isOptionalCategory) } : {}
	};
}
function writeConsent(choices, lang, shown) {
	const record = {
		v: 2,
		ts: (/* @__PURE__ */ new Date()).toISOString(),
		lang,
		choices: {
			...choices,
			necessary: true
		},
		...shown ? { shown: [...shown] } : {}
	};
	if (typeof window === "undefined") return record;
	try {
		window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
	} catch {}
	setAdConsent(record.choices.marketing ? "granted" : "denied");
	try {
		window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: record }));
	} catch {}
	return record;
}
function consentGranted(category) {
	if (category === "necessary") return true;
	return readConsent()?.choices[category] === true;
}
function openConsentSettings() {
	if (typeof window === "undefined") return;
	window[OPEN_PENDING] = true;
	try {
		window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
	} catch {}
}
var OPEN_PENDING = /* @__PURE__ */ Symbol.for("tds.consent.open-pending");
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-J7OBMTKV.js
var BOUNCE_KEYFRAMES = [
	{ translate: "0px 0px" },
	{
		translate: "-7px 0px",
		offset: .16
	},
	{
		translate: "6px 0px",
		offset: .36
	},
	{
		translate: "-4px 0px",
		offset: .56
	},
	{
		translate: "2px 0px",
		offset: .76
	},
	{ translate: "0px 0px" }
];
var BOUNCE_OPTIONS = {
	duration: 420,
	easing: "ease-out",
	composite: "add"
};
// node_modules/@tracht-digital-labs/tds-shared/dist/astro/index.js
var themeBootstrapScript = `(function () {
  /* The cross-site preference cookie (tds-shared/prefs), parsed once and
     published as window.__tdsPrefs for the other pre-paint scripts of a site
     (reader zoom, sidebar state) \u2014 so none of them re-implements the parse. */
  var prefs = {};
  try {
    var m = document.cookie.match(/(?:^|;\\s*)${PREFS_COOKIE}=([^;]*)/);
    if (m) prefs = JSON.parse(decodeURIComponent(m[1])) || {};
  } catch (e) { prefs = {}; }
  window.__tdsPrefs = prefs;
  function apply(root) {
    try {
      var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
      if (saved === "light" || saved === "dark") {
        root.setAttribute("${THEME_ATTRIBUTE}", saved);
        return;
      }
    } catch (e) { /* storage disabled \u2014 fall through to the cookie / OS */ }
    if (prefs.theme === "light" || prefs.theme === "dark") {
      root.setAttribute("${THEME_ATTRIBUTE}", prefs.theme);
      return;
    }
    var dark = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.setAttribute("${THEME_ATTRIBUTE}", dark ? "dark" : "light");
  }
  apply(document.documentElement);
  document.addEventListener("astro:before-swap", function (event) {
    apply(event.newDocument.documentElement);
  });
})();`;
var errorBounceScript = `(function () {
  if (window.__tdsBounce) return;
  var KF = ${JSON.stringify(BOUNCE_KEYFRAMES)};
  var OPT = ${JSON.stringify(BOUNCE_OPTIONS)};
  var ERR = '[role="alert"], .form-alert, .tds-toast--error, .tds-alert--danger, [data-error]';
  function still() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function bounce(el) {
    if (!el || !el.animate || still()) return;
    if (el.closest && el.closest("[inert], .tds-theme-preview")) return;
    var running = el.getAnimations ? el.getAnimations() : [];
    for (var i = 0; i < running.length; i++) if (running[i].id === "tds-bounce") running[i].cancel();
    try { el.animate(KF, OPT).id = "tds-bounce"; } catch (e) { /* no Web Animations */ }
  }
  window.__tdsBounce = bounce;

  var last = null, lastAt = 0;
  function remember(el) { if (el) { last = el; lastAt = Date.now(); } }
  function blame() {
    if (last && last.isConnected && Date.now() - lastAt < 4000) bounce(last);
    last = null;
  }
  document.addEventListener("submit", function (e) { remember(e.submitter); }, true);
  document.addEventListener("click", function (e) {
    var t = e.target;
    remember(t && t.closest ? t.closest('button, [role="button"], input[type="submit"], input[type="button"]') : null);
  }, true);
  document.addEventListener("invalid", function (e) { bounce(e.target); blame(); }, true);

  var live = document.readyState !== "loading";
  if (!live) document.addEventListener("DOMContentLoaded", function () { live = true; });
  document.addEventListener("astro:before-swap", function () { live = false; });
  document.addEventListener("astro:after-swap", function () {
    requestAnimationFrame(function () { live = true; });
  });

  function errorIn(node) {
    if (node.nodeType !== 1) return null;
    if (node.matches(ERR)) return node;
    return node.firstElementChild ? node.querySelector(ERR) : null;
  }
  new MutationObserver(function (records) {
    if (!live) return;
    var hits = [];
    function add(el) {
      if (!el || el.getAttribute("data-bounce") === "off" || hits.indexOf(el) >= 0) return;
      if (!(el.textContent || "").trim() && !el.matches("[aria-invalid]")) return;
      hits.push(el);
    }
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "attributes") {
        if (r.target.getAttribute("aria-invalid") === "true" && r.oldValue !== "true") add(r.target);
        continue;
      }
      var found = false;
      for (var j = 0; j < r.addedNodes.length; j++) {
        var n = r.addedNodes[j];
        var err = errorIn(n);
        if (err) { add(err); found = true; }
        if (n.nodeType === 1 && n.matches('[aria-invalid="true"]')) { add(n); found = true; }
      }
      if (!found) {
        var host = r.target.nodeType === 1 ? r.target : r.target.parentElement;
        var owner = host && host.closest ? host.closest(ERR) : null;
        if (owner && (r.type === "characterData" || r.addedNodes.length)) add(owner);
      }
    }
    if (!hits.length) return;
    for (var k = 0; k < hits.length; k++) {
      var nested = false;
      for (var m = 0; m < hits.length; m++) if (m !== k && hits[m].contains(hits[k])) nested = true;
      if (!nested) bounce(hits[k]);
    }
    blame();
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-invalid"],
    attributeOldValue: true,
  });
})();`;
var offscreenAnimationScript = `(function () {
  if (window.__tdsOffscreen || !window.IntersectionObserver || !document.getAnimations) return;
  window.__tdsOffscreen = true;
  var ATTR = "data-tds-offscreen";
  var watched = new WeakSet();
  var ours = new WeakSet();
  function endless(a) {
    var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
    return !!t && t.iterations === Infinity;
  }
  function isCss(a) { return typeof a.animationName === "string"; }
  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var el = entries[i].target, off = !entries[i].isIntersecting;
      if (off) el.setAttribute(ATTR, ""); else el.removeAttribute(ATTR);
      var list = el.getAnimations ? el.getAnimations() : [];
      for (var j = 0; j < list.length; j++) {
        var a = list[j];
        if (isCss(a) || !endless(a)) continue;
        if (off && a.playState === "running") { a.pause(); ours.add(a); }
        else if (!off && ours.has(a)) { ours.delete(a); a.play(); }
      }
    }
  }, { rootMargin: "128px" });
  function watch(el) {
    if (!el || el.nodeType !== 1 || watched.has(el)) return;
    watched.add(el);
    io.observe(el);
  }
  function scan() {
    var all = document.getAnimations();
    for (var i = 0; i < all.length; i++) {
      var a = all[i];
      var el = a.effect && a.effect.target;
      if (!el || !endless(a)) continue;
      watch(el);
      if (!isCss(a) && a.playState === "running" && el.hasAttribute(ATTR)) { a.pause(); ours.add(a); }
    }
  }
  document.addEventListener("animationstart", function (e) {
    var el = e.target;
    if (!el || !el.getAnimations) return;
    var list = el.getAnimations();
    for (var i = 0; i < list.length; i++) if (endless(list[i])) { watch(el); return; }
  }, true);
  var timer = 0;
  function later(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (window.requestIdleCallback) requestIdleCallback(scan, { timeout: 1000 }); else scan();
    }, ms);
  }
  new MutationObserver(function () { later(400); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "complete") later(0); else window.addEventListener("load", function () { later(0); setTimeout(scan, 3000); });
  document.addEventListener("astro:page-load", function () { later(200); });
})();`;
var hoverTipScript = `(function () {
  if (window.__tdsHoverTip || !window.matchMedia) return;
  window.__tdsHoverTip = true;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  var DELAY = 700, WARM = 400, GAP = 8, OFFSET = 16;
  var SEL = "button, [role=button], [role=tab], summary, input[type=submit], input[type=button], input[type=reset], [data-tip], .btn, a[class*=btn], a[class*=button], a[class*=cta], a[class*=action], a[aria-label]";
  var tip = null, current = null, timer = 0, warmUntil = 0, px = 0, py = 0;
  function de() { return (document.documentElement.lang || "de").toLowerCase().indexOf("en") !== 0; }
  function norm(s) { return (s || "").toLowerCase().split(/[^a-z0-9\xE4\xF6\xFC\xDF]+/).join(" ").trim(); }
  function linkHint(a) {
    var href = a.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#") return "";
    if (href.indexOf("mailto:") === 0) return (de() ? "E-Mail an " : "Email ") + decodeURIComponent(href.slice(7).split("?")[0]);
    if (href.indexOf("tel:") === 0) return (de() ? "Anrufen: " : "Call ") + decodeURIComponent(href.slice(4));
    if (a.hasAttribute("download")) return de() ? "Datei herunterladen" : "Download the file";
    var url;
    try { url = new URL(href, location.href); } catch (e) { return ""; }
    var tab = a.getAttribute("target") === "_blank";
    if (url.host && url.host !== location.host) {
      return (de() ? "\xD6ffnet " : "Opens ") + url.host.replace(/^www[.]/, "") + (tab ? (de() ? " in einem neuen Tab" : " in a new tab") : "");
    }
    return tab ? (de() ? "\xD6ffnet in einem neuen Tab" : "Opens in a new tab") : "";
  }
  function textFor(el) {
    var own = el.getAttribute("data-tip");
    if (own !== null) return own.trim();
    var visible = norm(el.textContent);
    var title = el.getAttribute("title");
    if (title) {
      if (!el.getAttribute("aria-label") && !visible) el.setAttribute("aria-label", title);
      el.setAttribute("data-tip", norm(title) === visible ? "" : title);
      el.removeAttribute("title");
      return norm(title) === visible ? "" : title.trim();
    }
    var label = el.getAttribute("aria-label");
    if (label && norm(label) !== visible) return label.trim();
    if (el.tagName === "A") return linkHint(el);
    if (el.tagName === "SUMMARY" && el.parentElement && el.parentElement.tagName === "DETAILS") {
      if (el.parentElement.open) return de() ? "Zuklappen" : "Collapse";
      return de() ? "Aufklappen" : "Expand";
    }
    return "";
  }
  function ensure() {
    if (tip && tip.isConnected) return tip;
    tip = document.createElement("div");
    tip.className = "tds-hover-tip";
    tip.setAttribute("aria-hidden", "true");
    if (tip.showPopover) tip.setAttribute("popover", "manual");
    document.body.appendChild(tip);
    return tip;
  }
  function place() {
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
    var left = px + OFFSET + w + GAP > vw ? px - OFFSET - w : px + OFFSET;
    var top = py + OFFSET + h + GAP > vh ? py - OFFSET - h : py + OFFSET;
    tip.style.left = Math.round(Math.max(GAP, left)) + "px";
    tip.style.top = Math.round(Math.max(GAP, top)) + "px";
    tip.setAttribute("data-side", top < py ? "top" : "bottom");
  }
  function show(el, text) {
    ensure();
    tip.textContent = text;
    if (tip.showPopover) {
      try { if (tip.matches(":popover-open")) tip.hidePopover(); tip.showPopover(); } catch (e) {}
    }
    tip.setAttribute("data-open", "");
    place();
  }
  function hide() {
    clearTimeout(timer);
    if (tip && tip.hasAttribute("data-open")) {
      warmUntil = Date.now() + WARM;
      tip.removeAttribute("data-open");
      if (tip.hidePopover) { try { tip.hidePopover(); } catch (e) {} }
    }
    current = null;
  }
  function dismiss() {
    if (!current && !(tip && tip.hasAttribute("data-open"))) return;
    hide();
    warmUntil = 0;
  }
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    px = e.clientX;
    py = e.clientY;
    if (tip && tip.hasAttribute("data-open")) place();
  }, { capture: true, passive: true });
  document.addEventListener("pointerover", function (e) {
    if (e.pointerType !== "mouse" || !fine.matches) return;
    px = e.clientX;
    py = e.clientY;
    var t = e.target;
    var el = t && t.closest ? t.closest(SEL) : null;
    if (el && el === current) return;
    hide();
    if (!el || el.closest("[data-no-tip]") || el.hasAttribute("disabled")) return;
    var text = textFor(el);
    if (!text) return;
    current = el;
    timer = setTimeout(function () {
      if (current === el && el.isConnected) show(el, text);
    }, Date.now() < warmUntil ? 0 : DELAY);
  }, true);
  document.addEventListener("pointerout", function (e) {
    if (!current) return;
    var to = e.relatedTarget;
    if (!to || !current.contains(to)) hide();
  }, true);
  ["pointerdown", "keydown", "wheel", "scroll"].forEach(function (type) {
    window.addEventListener(type, dismiss, { capture: true, passive: true });
  });
  document.addEventListener("astro:before-swap", dismiss);
})();`;
var SPLASH_SESSION_KEY = "tds-splash";
var SPLASH_MIN_MS = 1400;
var SPLASH_MAX_MS = 2400;
var EASE_OUT = "cubic-bezier(.16,1,.3,1)";
var EASE_CURTAIN = "cubic-bezier(.7,0,.2,1)";
var TILES = [
	[173, 151],
	[251, 233],
	[331, 307]
];
var SPOTS = [
	"31% 23%",
	"72% 61%",
	"13% 83%"
];
var SPLASH_SEASONS = {
	christmas: {
		dots: [
			["#fff", 2.2],
			["rgba(255,255,255,.85)", 3.4],
			["rgba(255,255,255,.7)", 4.6]
		],
		dir: [.1, 1],
		ms: 6e3
	},
	newyear: {
		dots: [
			["#e9b455", 2.6],
			["#ff7a9c", 3.2],
			["#fff3c4", 2]
		],
		dir: [0, -1],
		ms: 4600,
		trail: "#c99a3c"
	},
	easter: {
		dots: [
			["#f9c6d3", 3.6],
			["#cfe8b0", 4.2],
			["#fde7a0", 3.4]
		],
		dir: [.35, 1],
		ms: 7600,
		trail: "#5f8f45"
	},
	halloween: {
		dots: [
			["#ff9a3c", 2.6],
			["#b07cd8", 3.2],
			["#ffc06b", 2]
		],
		dir: [-.1, -1],
		ms: 5200,
		trail: "#d9661f"
	}
};
var layers = (season) => season.dots.map(([colour, r], i) => `radial-gradient(circle at ${SPOTS[i]},${colour} 0 ${r}px,transparent ${r + .6}px)`).join(",");
var drift = (season) => TILES.map(([w, h]) => `${Math.round(season.dir[0] * w)}px ${Math.round(season.dir[1] * h)}px`).join(",");
var SEASON_CSS = [
	"#tds-splash>u::before{content:\"\";position:absolute;inset:0;pointer-events:none;display:none;",
	`background-size:${TILES.map(([w, h]) => `${w}px ${h}px`).join(",")}}`,
	"html[data-season] #tds-splash>u::before{display:block}",
	...Object.entries(SPLASH_SEASONS).flatMap(([name, season]) => [
		`html[data-season=${name}] #tds-splash>u::before{background-image:${layers(season)};`,
		`animation:tds-splash-${name} ${season.ms}ms linear infinite}`,
		`@keyframes tds-splash-${name}{from{background-position:0 0,0 0,0 0}to{background-position:${drift(season)}}}`,
		...season.trail ? [`html[data-season=${name}] #tds-splash>s{background:${season.trail}}`] : []
	])
];
var CSS$1 = [
	"#tds-splash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;color:#fff}",
	"#tds-splash.is-out{pointer-events:none}",
	"#tds-splash>s,#tds-splash>u{position:absolute;inset:0;clip-path:inset(0 0 0 0);",
	`transition:clip-path 620ms ${EASE_CURTAIN}}`,
	"#tds-splash>s{background:#a4153f}",
	"#tds-splash>u{background:var(--color-surface-navy,#050f68)}",
	"#tds-splash.is-out>u{clip-path:inset(0 0 100% 0);transition-delay:80ms}",
	"#tds-splash.is-out>s{clip-path:inset(0 0 100% 0);transition-delay:150ms}",
	"#tds-splash>span{position:relative;display:grid;justify-items:center;gap:.6em;padding-inline:1.5rem;",
	"text-align:center;font-size:clamp(1.5rem,1rem + 1.5vw,2.5rem);",
	"transition:transform 300ms cubic-bezier(.4,0,1,1),opacity 300ms linear}",
	"#tds-splash.is-out>span{transform:translateY(-.5em);opacity:0}",
	"#tds-splash b{font:700 1em/1.15 var(--font-display,\"Lato\",\"Helvetica Neue\",Arial,sans-serif);letter-spacing:-.015em}",
	"#tds-splash b>span{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em}",
	`#tds-splash b>span>span{display:inline-block;animation:tds-splash-rise 700ms ${EASE_OUT} both}`,
	"#tds-splash b>span:nth-of-type(2)>span{animation-delay:90ms}",
	"#tds-splash b>span:nth-of-type(3)>span{animation-delay:180ms}",
	"@keyframes tds-splash-rise{from{transform:translateY(110%)}to{transform:none}}",
	"#tds-splash>span>i{display:flex;gap:.33em;height:.22em}",
	`#tds-splash>span>i>i{border-radius:999px;transform-origin:left;animation:tds-splash-draw 520ms ${EASE_OUT} both}`,
	"#tds-splash>span>i>i:nth-child(1){width:2.35em;background:#a4153f;animation-delay:480ms}",
	"#tds-splash>span>i>i:nth-child(2){width:1.1em;background:#ff7a9c;animation-delay:600ms}",
	"#tds-splash>span>i>i:nth-child(3){width:.68em;background:#e9b455;animation-delay:700ms}",
	"@keyframes tds-splash-draw{from{transform:scaleX(0)}to{transform:none}}",
	"html.tds-splash-lock{overflow:hidden}",
	...SEASON_CSS
].join("");
var splashScript = `(function () {
  try {
    var d = document, r = d.documentElement, w = window, KEY = ${JSON.stringify(SPLASH_SESSION_KEY)};
    var ss, ls = null;
    try { ss = w.sessionStorage; } catch (e) { return; }
    if (!ss) return;
    try { ls = w.localStorage; } catch (e) { ls = null; }

    var comfort = false;
    if (ls) {
      try {
        var c = JSON.parse(ls.getItem(${JSON.stringify(CONSENT_KEY)}) || "null");
        comfort = !!(c && c.v === 2 && c.choices && c.choices.functional === true);
      } catch (e) { comfort = false; }
      if (!comfort) ls.removeItem(KEY);
    }

    var now = Date.now(), seen = !!ss.getItem(KEY);
    if (comfort) {
      var at = Number(ls.getItem(KEY));
      if (at > 0 && now - at < 30 * 864e5) seen = true;
      else ls.setItem(KEY, String(now));
    }
    ss.setItem(KEY, "1");
    // A decision made on this page counts at once: granted, the splash this
    // tab has shown is remembered; withdrawn, the remembered time goes.
    if (ls) w.addEventListener(${JSON.stringify(CONSENT_EVENT)}, function (e) {
      try {
        var granted = !!(e.detail && e.detail.choices && e.detail.choices.functional === true);
        if (granted) { if (!ls.getItem(KEY)) ls.setItem(KEY, String(Date.now())); }
        else ls.removeItem(KEY);
      } catch (err) { /* storage refused: nothing to remember */ }
    });
    if (seen) return;
    if (r.hasAttribute("data-no-splash") || r.hasAttribute("data-a11y-motion")) return;
    if (w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var style = d.createElement("style");
    style.textContent = ${JSON.stringify(CSS$1)};
    var layer = d.createElement("div");
    layer.id = "tds-splash";
    layer.setAttribute("aria-hidden", "true");
    layer.appendChild(d.createElement("s"));
    layer.appendChild(d.createElement("u"));
    var mark = d.createElement("span");
    var name = d.createElement("b");
    ["Tracht", "Digital", "Solutions"].forEach(function (word, i) {
      if (i) name.appendChild(d.createTextNode(" "));
      var mask = d.createElement("span"), inner = d.createElement("span");
      inner.textContent = word;
      mask.appendChild(inner);
      name.appendChild(mask);
    });
    var bar = d.createElement("i");
    for (var k = 0; k < 3; k++) bar.appendChild(d.createElement("i"));
    mark.appendChild(name);
    mark.appendChild(bar);
    layer.appendChild(mark);
    (d.head || r).appendChild(style);
    r.appendChild(layer);
    r.classList.add("tds-splash-lock");

    var done = false;
    function leave() {
      if (done) return;
      done = true;
      setTimeout(function () {
        layer.classList.add("is-out");
        r.classList.remove("tds-splash-lock");
        setTimeout(function () {
          if (layer.parentNode) layer.parentNode.removeChild(layer);
          if (style.parentNode) style.parentNode.removeChild(style);
        }, 800);
      }, Math.max(0, ${SPLASH_MIN_MS} - (Date.now() - now)));
    }
    setTimeout(leave, ${SPLASH_MAX_MS});
    function ready() {
      var h = w.innerHeight, waits = [];
      d.querySelectorAll("img").forEach(function (img) {
        var b = img.getBoundingClientRect();
        if (b.bottom > 0 && b.top < h && b.width > 0 && !img.complete) {
          waits.push(new Promise(function (f) {
            img.addEventListener("load", f, { once: true });
            img.addEventListener("error", f, { once: true });
          }));
        }
      });
      if (d.fonts && d.fonts.ready) waits.push(d.fonts.ready);
      Promise.all(waits).then(leave, leave);
    }
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", ready, { once: true });
    else ready();
  } catch (e) { /* a splash must never break a page */ }
})();`;
// src/lib/motion/constants.ts
/**
* The page transition's hand-over values, in their own module so `boot.ts`
* and `Layout.astro` can read them without pulling `pageTransition.ts` out of
* its lazily loaded chunk.
*/
var PAGE_ENTER_ATTR = "data-page-enter";
var PAGE_EXIT_KEY = "lp-page-exit";
/**
* Runs inline as the first thing in `<head>` (see `Layout.astro`). Written as
* a string because it must run before the body parses, unbundled.
*/
var PAGE_ENTER_SCRIPT = `try{if(sessionStorage.getItem("${PAGE_EXIT_KEY}")){sessionStorage.removeItem("${PAGE_EXIT_KEY}");if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!document.documentElement.hasAttribute("data-a11y-motion"))document.documentElement.setAttribute("${PAGE_ENTER_ATTR}","")}}catch(e){}`;
// src/lib/share.ts
/**
* One spelling per page (public/.htaccess rule 0a): no trailing slash except
* on the two roots, so canonical, hreflang, sitemap and share links agree.
*/
function canonicalPath(pathname) {
	return pathname.replace(/(.)\/+$/, "$1").replace(/^\/en$/, "/en/");
}
function canonicalUrl(pathname, origin) {
	return new URL(canonicalPath(pathname), origin).toString();
}
/**
* Share links for one page (2026-11-13). Plain links, so they work without
* JavaScript and SEO checkers recognise them; the native share sheet and
* "copy link" are buttons added by `ShareLinks.astro`. Nothing is loaded from
* the networks themselves: no widget, no tracking pixel, no consent needed.
*/
function shareTargets(url, lang) {
	const subject = "Tracht Digital Solutions";
	const encoded = encodeURIComponent(url);
	return [
		{
			id: "linkedin",
			label: "LinkedIn",
			href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`
		},
		{
			id: "whatsapp",
			label: "WhatsApp",
			href: `https://wa.me/?text=${encoded}`
		},
		{
			id: "email",
			label: lang === "de" ? "E-Mail" : "Email",
			href: `mailto:?subject=${encodeURIComponent(subject)}&body=${encoded}`
		}
	];
}
// src/lib/a11yPrefs.ts
/**
* The visitor's own accessibility settings, from the tools in the floating
* CTA menu (`components/A11yTools.astro`, 2026-09-21).
*
* Three switches, each a boolean attribute on `<html>` that CSS in
* `styles/global.css` answers:
*
* - `data-a11y-text`     — larger text: the root size grows, and everything
*   sized in `rem` (which is nearly everything) grows with it.
* - `data-a11y-contrast` — muted text becomes full-strength ink and links are
*   underlined, so no information rides on a pale grey or on colour alone.
* - `data-a11y-motion`   — motion off, the same as the operating system's
*   `prefers-reduced-motion: reduce`, for visitors who cannot or do not know
*   how to set that. Every JS motion path asks `lessMotion()` rather than the
*   media query alone.
*
* Stored in localStorage and applied by `A11Y_BOOT_SCRIPT`, inline and first
* in `<head>`, so a page never paints at the wrong size and then jumps. Storage
* may be blocked (private mode); the switches then last for the page.
*/
var A11Y_STORAGE_KEY = "lp-a11y";
var A11Y_PREFS = [
	"text",
	"contrast",
	"motion"
];
var a11yAttr = (pref) => `data-a11y-${pref}`;
/** Inline in `<head>`, before anything paints. No imports — it is a string. */
var A11Y_BOOT_SCRIPT = `try{var p=JSON.parse(localStorage.getItem("${A11Y_STORAGE_KEY}")||"{}"),r=document.documentElement;${A11Y_PREFS.map((pref) => `if(p.${pref}===true)r.setAttribute("${a11yAttr(pref)}","");`).join("")}}catch(e){}`;
// node_modules/@tracht-digital-labs/tds-shared/dist/seasons/index.js
var SEASONS = [
	"christmas",
	"newyear",
	"easter",
	"halloween"
];
function isSeason(value) {
	return SEASONS.includes(value);
}
var pad = (n) => String(n).padStart(2, "0");
var day = (year, month, date) => `${year}-${pad(month)}-${pad(date)}`;
function easterSunday(year) {
	const a = year % 19;
	const b = Math.floor(year / 100);
	const c = year % 100;
	const d = Math.floor(b / 4);
	const e = b % 4;
	const f = Math.floor((b + 8) / 25);
	const g = Math.floor((b - f + 1) / 3);
	const h = (19 * a + b - d - g + 15) % 30;
	const i = Math.floor(c / 4);
	const k = c % 4;
	const l = (32 + 2 * e + 2 * i - h - k) % 7;
	const m = Math.floor((a + 11 * h + 22 * l) / 451);
	return {
		month: Math.floor((h + l - 7 * m + 114) / 31),
		day: (h + l - 7 * m + 114) % 31 + 1
	};
}
var shift = (year, month, date, offset) => {
	const at = new Date(Date.UTC(year, month - 1, date + offset));
	return day(at.getUTCFullYear(), at.getUTCMonth() + 1, at.getUTCDate());
};
function seasonWindows(year) {
	const easter = easterSunday(year);
	return [
		{
			season: "easter",
			from: shift(year, easter.month, easter.day, -2),
			to: shift(year, easter.month, easter.day, 1)
		},
		{
			season: "halloween",
			from: day(year, 10, 24),
			to: day(year, 10, 31)
		},
		{
			season: "christmas",
			from: day(year, 12, 1),
			to: day(year, 12, 26)
		},
		{
			season: "newyear",
			from: day(year, 12, 27),
			to: day(year + 1, 1, 6)
		}
	];
}
var SEASON_PREVIEW = {
	christmas: "christmas",
	weihnachten: "christmas",
	newyear: "newyear",
	jahreswechsel: "newyear",
	silvester: "newyear",
	easter: "easter",
	ostern: "easter",
	halloween: "halloween",
	off: "off",
	aus: "off"
};
function seasonBootScript(now = /* @__PURE__ */ new Date()) {
	const year = now.getFullYear();
	const windows = [
		year - 1,
		year,
		year + 1
	].flatMap(seasonWindows).map((w) => [
		w.season,
		w.from,
		w.to
	]);
	return `try{var w=${JSON.stringify(windows)},p=${JSON.stringify(SEASON_PREVIEW)},q=new URLSearchParams(location.search).get("season"),s=null;if(q&&p[q.toLowerCase()]){s=p[q.toLowerCase()]}else{var d=new Date(),t=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);for(var i=0;i<w.length;i++)if(w[i][1]<=t&&t<=w[i][2]){s=w[i][0];break}}if(s&&s!=="off")document.documentElement.setAttribute("data-season",s)}catch(e){}`;
}
var COUNT = 32;
var PHI = .618033988749895;
var frac = (n) => n - Math.floor(n);
var round = (n, places = 2) => Math.round(n * 10 ** places) / 10 ** places;
function particles() {
	return Array.from({ length: COUNT }, (_, i) => {
		const a = frac((i + 1) * PHI);
		const depth = frac((i + 1) * PHI * PHI);
		return `<span class="tds-season-scene__p" style="${[
			`--x: ${round(a * 100, 1)}%`,
			`--y: ${round(frac((i + 1) * .381966 + .13) * 100, 1)}%`,
			`--z: ${round(depth)}`,
			`--fall: ${round(26 - depth * 12, 1)}s`,
			`--sway: ${round(3.2 + a * 2.6, 1)}s`,
			`--delay: ${-round(frac((i + 1) * .7548776662) * 26, 1)}s`
		].join("; ")}"></span>`;
	}).join("");
}
function seasonSceneMarkup({ local = false, sky = false } = {}) {
	return `<div class="${local ? "tds-season-scene tds-season-scene--local" : "tds-season-scene"}" aria-hidden="true">${particles()}${sky ? seasonSkyMarkup() : ""}</div>`;
}
function seasonSkyMarkup() {
	return `<div class="tds-season-sky"><svg class="tds-season-sky__art tds-season-sky__art--christmas" viewBox="0 0 120 40"><path d="M34 23 80 19" class="tds-season-sky__rein"/><g class="tds-season-sky__deer"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="tds-season-sky__leg tds-season-sky__leg--back tds-season-sky__leg--far" d="M83 22l-2 6 1 6" stroke="#4e3520"/><path class="tds-season-sky__leg tds-season-sky__leg--front tds-season-sky__leg--far" d="M97 21l2 6-1 6" stroke="#4e3520"/><path class="tds-season-sky__leg tds-season-sky__leg--back" d="M79 22l-2 6 1 6" stroke="#6b4a2b"/><path class="tds-season-sky__leg tds-season-sky__leg--front" d="M93 22l2 6-1 6" stroke="#6b4a2b"/></g><ellipse cx="88" cy="19" rx="12" ry="5.5" fill="#6b4a2b"/><path d="M77 16l-4-3" stroke="#6b4a2b" stroke-width="2.6" stroke-linecap="round"/><g class="tds-season-sky__head"><path d="M96 17l5-6" stroke="#6b4a2b" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="104" cy="10" rx="5.2" ry="3.3" fill="#6b4a2b"/><path d="M102 7l-2-5M100.5 4l-4-1M105 7l2-5M106.5 3.5l4-1" stroke="#6b4a2b" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="109" cy="10.5" r="2" fill="#d7263d"/></g></g><g class="tds-season-sky__sleigh"><path d="M4 22h32l-4 10H10z" fill="#d7263d"/><path d="M2 34h38" stroke="#f2b84b" stroke-width="2.4" stroke-linecap="round"/><rect x="12" y="14" width="16" height="9" rx="3" fill="#4fbf7b"/></g></svg><svg class="tds-season-sky__art tds-season-sky__art--newyear" viewBox="0 0 120 40"><path d="M6 30 96 12" stroke="#f2b84b" stroke-width="2" stroke-linecap="round" opacity="0.6"/><path d="M100 4l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#f2b84b"/></svg><svg class="tds-season-sky__art tds-season-sky__art--easter" viewBox="0 0 120 40"><g class="tds-season-sky__wing"><path d="M60 20C48 4 36 8 40 18c-8 2-6 14 6 10 4-2 10-6 14-8z" fill="#ffc2d1"/><path d="M60 20c12-16 24-12 20-2 8 2 6 14-6 10-4-2-10-6-14-8z" fill="#ffc2d1"/></g><path d="M60 12v18" stroke="#2a2140" stroke-width="2.4" stroke-linecap="round"/></svg><svg class="tds-season-sky__art tds-season-sky__art--halloween" viewBox="0 0 120 40"><path d="M22 30 110 24" stroke="#6b4a2b" stroke-width="3" stroke-linecap="round"/><path d="M24 30c-6-4-14-5-20-1 6 3 14 5 20 1z" fill="#c9a26b"/><path d="M44 28c-2-8 2-14 8-16l4 14z" fill="#2a2140"/><circle cx="54" cy="10" r="4.5" fill="#9fd48a"/><path d="M47 8l9-10 3 10z" fill="#2a2140"/><path d="M44 8h18" stroke="#2a2140" stroke-width="2.4" stroke-linecap="round"/></svg></div>`;
}
function seasonHatMarkup() {
	return `<span class="tds-season-hat" aria-hidden="true"><svg class="tds-season-hat__art tds-season-hat__art--christmas" viewBox="0 0 32 28"><path d="M4 22C8 10 16 3 26 6l-4 6c2 3 2 6 1 10z" fill="#d7263d"/><rect x="2" y="20" width="23" height="6" rx="3" fill="#fff"/><circle cx="26" cy="7" r="3.6" fill="#fff"/></svg><svg class="tds-season-hat__art tds-season-hat__art--newyear" viewBox="0 0 32 28"><path d="M6 25 16 3l10 22z" fill="#8f9cff"/><path d="m8.8 19 3.4-7.6 7.6 3.8 2.4 5.4zM14 7.4l2-4.4 2.3 5z" fill="#f2b84b"/><rect x="4" y="23" width="24" height="3" rx="1.5" fill="#ff6f9c"/><circle cx="16" cy="3" r="2.6" fill="#ff6f9c"/></svg><svg class="tds-season-hat__art tds-season-hat__art--easter" viewBox="0 0 32 28"><ellipse cx="10" cy="13" rx="4.5" ry="12" fill="#efe6da" transform="rotate(-14 10 13)"/><ellipse cx="10" cy="14" rx="2.2" ry="8.5" fill="#ffc2d1" transform="rotate(-14 10 14)"/><ellipse cx="22" cy="13" rx="4.5" ry="12" fill="#efe6da" transform="rotate(12 22 13)"/><ellipse cx="22" cy="14" rx="2.2" ry="8.5" fill="#ffc2d1" transform="rotate(12 22 14)"/></svg><svg class="tds-season-hat__art tds-season-hat__art--halloween" viewBox="0 0 32 28"><path d="M9 21 15 4c3-2 7-2 9 1-3 0-5 1-6 4l4 12z" fill="#2a2140"/><rect x="1" y="20" width="30" height="5" rx="2.5" fill="#2a2140"/><rect x="10" y="17" width="12.5" height="3.2" fill="#ff8a2a"/></svg></span>`;
}
var BULBS = 18;
var STREAMERS = [
	6,
	19,
	33,
	52,
	67,
	81,
	94
];
function seasonEdgeMarkup() {
	const w = 1e3 / BULBS;
	return `<div class="tds-season-edge" aria-hidden="true"><div class="tds-season-edge__art tds-season-edge__art--christmas"><svg class="tds-season-edge__wire" viewBox="0 0 1000 30" preserveAspectRatio="none"><path d="M0 4 ${Array.from({ length: BULBS }, (_, i) => `Q${round((i + .5) * w)} 26 ${round((i + 1) * w)} 4`).join(" ")}"/></svg>${Array.from({ length: BULBS }, (_, i) => `<span class="tds-season-edge__bulb" style="--x: ${round((i + .5) / BULBS * 100, 1)}%"></span>`).join("")}</div><div class="tds-season-edge__art tds-season-edge__art--newyear">${STREAMERS.map((x) => `<svg class="tds-season-edge__streamer" style="--x: ${x}%" viewBox="0 0 16 64"><path d="M8 0c-8 6 8 10 0 16s8 10 0 16 8 10 0 16 8 10 0 16"/></svg>`).join("")}</div><div class="tds-season-edge__art tds-season-edge__art--easter"><svg class="tds-season-edge__nest" viewBox="0 0 64 40"><rect class="tds-season-hit" x="14" y="0" width="40" height="40"/><g class="tds-season-edge__chick"><circle cx="34" cy="18" r="7" fill="#ffd84d"/><circle cx="31.5" cy="16.5" r="1.1" fill="#2a2140"/><circle cx="36.5" cy="16.5" r="1.1" fill="#2a2140"/><path d="m32.5 19.5 1.5 2 1.5-2z" fill="#ff8a2a"/></g><path d="M23 22q0 16 11 16t11-16l-3.5 3-3.7-3-3.8 3-3.8-3-3.7 3z" fill="#ffd3de"/><g class="tds-season-edge__shell"><path d="M23 22c0-9 5-12 11-12s11 3 11 12l-3.5 3-3.7-3-3.8 3-3.8-3-3.7 3z" fill="#ffd3de"/><path d="M24.5 17h19v3.6h-19z" fill="#ff8fab"/><circle cx="29" cy="14" r="1.6" fill="#fff"/><circle cx="38" cy="13" r="1.6" fill="#fff"/></g><path d="M0 40V28l5-10 4 12 5-14 5 14 6-11 4 11 6-13 5 13 6-10 5 10 5-12 4 12 4-9v18z" fill="#4fbf7b"/></svg></div><div class="tds-season-edge__art tds-season-edge__art--halloween"><svg class="tds-season-edge__web" viewBox="0 0 80 80"><path d="M0 0l78 22M0 0l60 60M0 0l22 78M0 18q9 -4 12 -14M0 36q19 -9 26 -28M0 54q28 -14 38 -40M8 64q20 -20 44 -24M30 70q8 -24 34 -30"/></svg><svg class="tds-season-edge__eyes" viewBox="0 0 30 10"><ellipse cx="6" cy="5" rx="3.2" ry="3.6" fill="#ff9b3d"/><ellipse cx="22" cy="5" rx="3.2" ry="3.6" fill="#ff9b3d"/></svg><span class="tds-season-edge__spider"><svg viewBox="0 0 24 40"><path d="M12 -80v102" class="tds-season-edge__thread"/><path d="M5 22l-4-3M5 26l-5 0M5 30l-4 3M19 22l4-3M19 26l5 0M19 30l4 3" class="tds-season-edge__legs"/><ellipse cx="12" cy="27" rx="6.5" ry="7.5" fill="#9d8fd6"/><circle cx="10" cy="25" r="1.4" fill="#ff8a2a"/><circle cx="14" cy="25" r="1.4" fill="#ff8a2a"/></svg></span></div></div>`;
}
var escapeAttr = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
function seasonWishMarkup(lang) {
	const words = translations[lang].season.wish;
	return `<span class="tds-season-wish" aria-hidden="true" ${SEASONS.map((s) => `data-${s}="${escapeAttr(words[s])}"`).join(" ")}></span>`;
}
Math.max(...Object.values({
	christmas: ["schnee", "snow"],
	newyear: ["prost", "cheers"],
	easter: ["hase", "bunny"],
	halloween: ["buh", "boo"]
}).flat().map((w) => w.length));
var svg = (body) => `<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">${body}</svg>`;
svg("<circle cx=\"16\" cy=\"22\" r=\"8\" fill=\"#fff\" stroke=\"#9fb3d1\"/><circle cx=\"16\" cy=\"11\" r=\"5.5\" fill=\"#fff\" stroke=\"#9fb3d1\"/><rect x=\"11\" y=\"3\" width=\"10\" height=\"3\" fill=\"#1d2a52\"/><rect x=\"13\" y=\"0\" width=\"6\" height=\"4\" fill=\"#1d2a52\"/><path d=\"M16 12l4 1-4 1z\" fill=\"#f08a24\"/><circle cx=\"14\" cy=\"10\" r=\"0.9\" fill=\"#1d2a52\"/><circle cx=\"18\" cy=\"10\" r=\"0.9\" fill=\"#1d2a52\"/>"), svg("<path d=\"M16 1v5\" stroke=\"#c9a227\" stroke-width=\"1.5\"/><rect x=\"13\" y=\"5\" width=\"6\" height=\"4\" rx=\"1\" fill=\"#c9a227\"/><circle cx=\"16\" cy=\"19\" r=\"11\" fill=\"#c8102e\"/><path d=\"M6 17q10 5 20 0\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\"/>"), svg("<circle cx=\"16\" cy=\"8\" r=\"6\" fill=\"#b5651d\"/><path d=\"M8 14h16l4 5-4 1-1 3 3 8h-6l-4-6-4 6H6l3-8-1-3-4-1z\" fill=\"#b5651d\"/><path d=\"M13 7h.1M19 7h.1\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M13 10q3 2 6 0\" stroke=\"#fff\" fill=\"none\"/><circle cx=\"16\" cy=\"17\" r=\"1\" fill=\"#fff\"/><circle cx=\"16\" cy=\"21\" r=\"1\" fill=\"#fff\"/>"), svg("<path d=\"M12 30V11a6 6 0 0 1 12 0v3\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M12 30V11a6 6 0 0 1 12 0v3\" stroke=\"#c8102e\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/>"), svg("<ellipse cx=\"16\" cy=\"18\" rx=\"9\" ry=\"12\" fill=\"#1d2a52\"/><ellipse cx=\"16\" cy=\"20\" rx=\"6\" ry=\"9\" fill=\"#fff\"/><circle cx=\"13.5\" cy=\"11\" r=\"1\" fill=\"#fff\"/><circle cx=\"18.5\" cy=\"11\" r=\"1\" fill=\"#fff\"/><path d=\"M14 14h4l-2 2z\" fill=\"#f08a24\"/><path d=\"M11 30h4M17 30h4\" stroke=\"#f08a24\" stroke-width=\"2\" stroke-linecap=\"round\"/>"), svg("<path d=\"M16 2l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4L16 23.6 7.6 28l1.6-9.4L2.4 12l9.4-1.4z\" fill=\"#f2c230\" stroke=\"#c9a227\"/>"), svg("<circle cx=\"11\" cy=\"11\" r=\"5.5\" fill=\"#2e9e4f\"/><circle cx=\"21\" cy=\"11\" r=\"5.5\" fill=\"#2e9e4f\"/><circle cx=\"11\" cy=\"21\" r=\"5.5\" fill=\"#2e9e4f\"/><circle cx=\"21\" cy=\"21\" r=\"5.5\" fill=\"#2e9e4f\"/><path d=\"M16 16q4 8 9 14\" stroke=\"#1e7a3a\" stroke-width=\"2\" fill=\"none\"/>"), svg("<circle cx=\"16\" cy=\"18\" r=\"11\" fill=\"#f4a6b7\"/><path d=\"M7 10l2-7 5 5zM25 10l-2-7-5 5z\" fill=\"#e57f98\"/><ellipse cx=\"16\" cy=\"21\" rx=\"5\" ry=\"3.5\" fill=\"#e57f98\"/><circle cx=\"14.2\" cy=\"21\" r=\"1\" fill=\"#8a3049\"/><circle cx=\"17.8\" cy=\"21\" r=\"1\" fill=\"#8a3049\"/><circle cx=\"12\" cy=\"14\" r=\"1\" fill=\"#3b1f2a\"/><circle cx=\"20\" cy=\"14\" r=\"1\" fill=\"#3b1f2a\"/>"), svg("<path d=\"M8 28V15a8 8 0 0 1 16 0v13\" stroke=\"#8a8f99\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"8\" cy=\"18\" r=\"1\" fill=\"#3a3f48\"/><circle cx=\"24\" cy=\"18\" r=\"1\" fill=\"#3a3f48\"/><circle cx=\"10\" cy=\"11\" r=\"1\" fill=\"#3a3f48\"/><circle cx=\"22\" cy=\"11\" r=\"1\" fill=\"#3a3f48\"/>"), svg("<path d=\"M16 2L6 29h20z\" fill=\"#7b4bd6\"/><path d=\"M11 16l9 4M8.6 23l13 5M13.5 9l5 2.5\" stroke=\"#f2c230\" stroke-width=\"2.4\"/><circle cx=\"16\" cy=\"3\" r=\"2.6\" fill=\"#ec5e8f\"/>"), svg("<circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"#fff\" stroke=\"#1d2a52\" stroke-width=\"2\"/><path d=\"M16 16V6M16 16l1 0\" stroke=\"#1d2a52\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M16 4.5v2M27.5 16h-2M16 27.5v-2M4.5 16h2\" stroke=\"#1d2a52\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"16\" r=\"1.6\" fill=\"#c8102e\"/>"), svg("<path d=\"M6 30L18 14\" stroke=\"#8a8f99\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M20 12l-4-6M20 12l6-4M20 12l7 2M20 12l2 8M20 12l-7 0M20 12l1-9\" stroke=\"#f2c230\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"12\" r=\"2.4\" fill=\"#fff4c2\"/>"), svg("<ellipse cx=\"12\" cy=\"7\" rx=\"2.6\" ry=\"7\" fill=\"#f5f0ea\" stroke=\"#c9bfb4\"/><ellipse cx=\"20\" cy=\"7\" rx=\"2.6\" ry=\"7\" fill=\"#f5f0ea\" stroke=\"#c9bfb4\"/><circle cx=\"16\" cy=\"20\" r=\"9\" fill=\"#f5f0ea\" stroke=\"#c9bfb4\"/><circle cx=\"13\" cy=\"18\" r=\"1\" fill=\"#3b2f2a\"/><circle cx=\"19\" cy=\"18\" r=\"1\" fill=\"#3b2f2a\"/><path d=\"M15 21h2l-1 1.2z\" fill=\"#ec8fa8\"/>"), svg("<circle cx=\"16\" cy=\"18\" r=\"10\" fill=\"#f7d33c\"/><path d=\"M14 4q2-3 3 1\" stroke=\"#e0a800\" fill=\"none\" stroke-width=\"1.5\"/><circle cx=\"13\" cy=\"15\" r=\"1.1\" fill=\"#3b2f2a\"/><circle cx=\"19\" cy=\"15\" r=\"1.1\" fill=\"#3b2f2a\"/><path d=\"M14.5 18h3l-1.5 2z\" fill=\"#f08a24\"/>"), svg("<path d=\"M16 2c6 0 11 9 11 17a11 11 0 0 1-22 0C5 11 10 2 16 2z\" fill=\"#9ad0f5\"/><path d=\"M6 15q5 3 10 0t10 0\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\"/><path d=\"M5.6 22q5 3 10.4 0t10.4 0\" stroke=\"#ec8fa8\" stroke-width=\"2\" fill=\"none\"/>"), svg("<path d=\"M10 13l13-2-12 19z\" fill=\"#f08a24\"/><path d=\"M19 11l3-9M20 11l7-5M21 12l8 0\" stroke=\"#2e9e4f\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"), svg("<path d=\"M16 30V16\" stroke=\"#2e9e4f\" stroke-width=\"2\"/><path d=\"M16 24q-7-1-8-7 6 0 8 5z\" fill=\"#2e9e4f\"/><path d=\"M9 5l3.5 4L16 3l3.5 6L23 5v8a7 7 0 0 1-14 0z\" fill=\"#ec5e8f\"/>"), svg("<circle cx=\"11\" cy=\"16\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><circle cx=\"21\" cy=\"16\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><circle cx=\"16\" cy=\"12\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><circle cx=\"16\" cy=\"20\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><ellipse cx=\"25\" cy=\"12\" rx=\"4\" ry=\"3.4\" fill=\"#3b2f2a\"/><circle cx=\"26\" cy=\"11.4\" r=\"0.8\" fill=\"#fff\"/><path d=\"M12 26v4M20 26v4\" stroke=\"#3b2f2a\" stroke-width=\"2\"/>"), svg("<path d=\"M6 30V14a10 10 0 0 1 20 0v16l-3.4-3-3.3 3-3.3-3-3.3 3-3.4-3z\" fill=\"#f5f5f7\" stroke=\"#c7c3d6\"/><ellipse cx=\"12.5\" cy=\"14\" rx=\"1.6\" ry=\"2.4\" fill=\"#24173a\"/><ellipse cx=\"19.5\" cy=\"14\" rx=\"1.6\" ry=\"2.4\" fill=\"#24173a\"/>"), svg("<path d=\"M16 12c-2-4-7-6-14-4 3 2 3 5 2 8 3-2 6-1 7 2 1-3 3-4 5-4s4 1 5 4c1-3 4-4 7-2-1-3-1-6 2-8-7-2-12 0-14 4z\" fill=\"#2a1f3d\"/><circle cx=\"14.6\" cy=\"13.5\" r=\"0.8\" fill=\"#f2c230\"/><circle cx=\"17.4\" cy=\"13.5\" r=\"0.8\" fill=\"#f2c230\"/>"), svg("<path d=\"M7 14l1-9 6 5h4l6-5 1 9v6a9 9 0 0 1-18 0z\" fill=\"#1c1626\"/><ellipse cx=\"12.5\" cy=\"17\" rx=\"1.6\" ry=\"2.2\" fill=\"#9bdc4b\"/><ellipse cx=\"19.5\" cy=\"17\" rx=\"1.6\" ry=\"2.2\" fill=\"#9bdc4b\"/><path d=\"M15 21h2l-1 1z\" fill=\"#ec8fa8\"/>"), svg("<path d=\"M16 0v10\" stroke=\"#8a8f99\"/><circle cx=\"16\" cy=\"18\" r=\"6\" fill=\"#1c1626\"/><path d=\"M10 16L3 11M10 18H2M10 20l-7 5M22 16l7-5M22 18h8M22 20l7 5\" stroke=\"#1c1626\" stroke-width=\"1.6\"/><circle cx=\"14\" cy=\"17\" r=\"1\" fill=\"#f08a24\"/><circle cx=\"18\" cy=\"17\" r=\"1\" fill=\"#f08a24\"/>"), svg("<path d=\"M4 9l6 5-6 4zM28 9l-6 5 6 4z\" fill=\"#f08a24\"/><ellipse cx=\"16\" cy=\"14\" rx=\"7\" ry=\"5.5\" fill=\"#7b4bd6\"/><path d=\"M11 11q5 6 10 0\" stroke=\"#f2c230\" stroke-width=\"1.6\" fill=\"none\"/>"), svg("<path d=\"M2 26q14-6 28 0-14 4-28 0z\" fill=\"#2a1f3d\"/><path d=\"M9 24l5-15 9-7-3 9 3 12z\" fill=\"#2a1f3d\"/><path d=\"M10 21q7-2 13 0\" stroke=\"#f08a24\" stroke-width=\"3\" fill=\"none\"/>");
// src/layouts/Layout.astro
createAstro("https://tracht-digital.de");
var $$Layout = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title, description: givenDescription, lang = "de", canonical, alternates, ogImage = siteConfig.defaultOgImage, noindex = false, jsonLd, ogType = "website", bare = false } = Astro.props;
	const description = givenDescription ?? siteConfig.description[lang];
	const site = Astro.site?.origin ?? siteConfig.url;
	const pathname = canonicalPath(Astro.url.pathname);
	const url = canonical ?? new URL(pathname, site).toString();
	const ogImageAbs = ogImage.startsWith("http") ? ogImage : new URL(ogImage, site).toString();
	const ogLocale = lang === "de" ? "de_DE" : "en_GB";
	const altOgLocale = lang === "de" ? "en_GB" : "de_DE";
	const hidden = noindex || await isExcluded(pathname);
	const neutralPath = pathname.replace(/^\/en\/?/, "/") || "/";
	const absoluteUrl = (value) => value.startsWith("http") ? value : new URL(value, site).toString();
	const deAltUrl = alternates ? absoluteUrl(alternates.de) : new URL(neutralPath, site).toString();
	const enAltUrl = alternates ? absoluteUrl(alternates.en) : new URL(neutralPath === "/" ? "/en/" : `/en${neutralPath}`, site).toString();
	const showCookieNotice = !bare;
	return renderTemplate`<!-- data-surface selects the geometry layer from tds-shared's design
     library (surfaces/marketing.css): round pills, 6px lifted cards, the
     700 display voice. Do not author radii locally. --><html${addAttribute(lang, "lang")} data-surface="marketing"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><script>${unescapeHTML(A11Y_BOOT_SCRIPT)}<\/script><script>${unescapeHTML(PAGE_ENTER_SCRIPT)}<\/script>${!bare && renderTemplate`<script>${unescapeHTML(seasonBootScript())}<\/script>`}${!bare && renderTemplate`<script>${unescapeHTML(splashScript)}<\/script>`}<link rel="preload"${addAttribute(lato_latin_400_normal_default, "href")} as="font" type="font/woff2" crossorigin><meta name="description"${addAttribute(description, "content")}><meta name="generator"${addAttribute(Astro.generator, "content")}><meta name="theme-color" content="#050f68" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0b0a07" media="(prefers-color-scheme: dark)"><script>${unescapeHTML(themeBootstrapScript)}<\/script><script>${unescapeHTML(errorBounceScript)}<\/script><script>${unescapeHTML(offscreenAnimationScript)}<\/script><script>${unescapeHTML(hoverTipScript)}<\/script>${!bare && renderTemplate`<script>${unescapeHTML("try{if(matchMedia(\"(hover: hover) and (pointer: fine)\").matches)document.documentElement.setAttribute(\"data-page-scrollbar\",\"\")}catch(e){}")}<\/script>`}<meta name="robots"${addAttribute(hidden ? "noindex,nofollow,max-image-preview:large" : "index,follow,max-image-preview:large", "content")}><link rel="icon" type="image/png" href="/favicon-tds-2026.png" sizes="64x64"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="canonical"${addAttribute(url, "href")}><!-- Resource hints, connect to the API origins we know we'll
         hit (the contact form on submit, the content API on every
         page that has a Journal section). \`preconnect\`
         opens the TLS handshake early; \`dns-prefetch\` is the cheap
         fallback for browsers that ignore preconnect on a different
         origin. --><link rel="preconnect" href="https://api.tracht-digital.de" crossorigin><link rel="dns-prefetch" href="https://api.tracht-digital.de"><link rel="preconnect" href="https://blog.tracht-digital.de" crossorigin><link rel="dns-prefetch" href="https://blog.tracht-digital.de"><!-- i18n alternates, only emitted when the page is indexable.
         Legal pages opt out of both search and hreflang. -->${!hidden && renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`<link rel="alternate" hreflang="de"${addAttribute(deAltUrl, "href")}><link rel="alternate" hreflang="en"${addAttribute(enAltUrl, "href")}><link rel="alternate" hreflang="x-default"${addAttribute(deAltUrl, "href")}>` })}`}<!-- Cross-property: sibling blog at blog.tracht-digital.de --><link rel="alternate" type="application/rss+xml"${addAttribute(lang === "en" ? "Tracht Digital | Ratgeber" : "Tracht Digital | Ratgeber (Feed)", "title")}${addAttribute(`${siteConfig.blogUrl}/rss.xml`, "href")}><link rel="me"${addAttribute(siteConfig.blogUrl, "href")}><title>${title}</title><!-- Open Graph --><meta property="og:type"${addAttribute(ogType, "content")}><meta property="og:url"${addAttribute(url, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:image"${addAttribute(ogImageAbs, "content")}><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"${addAttribute(title, "content")}><meta property="og:locale"${addAttribute(ogLocale, "content")}>${!hidden && renderTemplate`<meta property="og:locale:alternate"${addAttribute(altOgLocale, "content")}>`}<meta property="og:site_name"${addAttribute(siteConfig.name, "content")}><!-- Twitter Card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(title, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(ogImageAbs, "content")}><meta name="twitter:image:alt"${addAttribute(title, "content")}>${jsonLd && renderTemplate`${renderComponent($$result, "JsonLd", $$JsonLd, { "data": jsonLd })}`}${renderSlot($$result, $$slots["head"])}${renderHead($$result)}</head><body${addAttribute(bare ? "" : void 0, "data-bare")}>${renderComponent($$result, "PageGround", $$PageGround, { "bare": bare })}${!bare && renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(seasonSceneMarkup())}` })}`}${!bare && renderTemplate`${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts")}`}<a href="#main" class="absolute -top-full left-3 z-50 rounded-full px-6 py-3 bg-[var(--color-surface-navy)] text-white text-sm font-semibold focus:top-3 transition-all">${tFor(lang).a11y.skipToContent}</a>${!bare && renderTemplate`<div aria-hidden="true" hidden data-scroll-progress class="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none"><div data-scroll-progress-bar class="h-full origin-left bg-[var(--color-accent)]" style="transform: scaleX(0)"></div></div>`}${!bare && renderTemplate`${renderComponent($$result, "PageScrollbar", $$PageScrollbar, {})}`}${renderSlot($$result, $$slots["default"])}${!bare && renderTemplate`${renderComponent($$result, "FloatingCta", $$FloatingCta, {})}`}${!bare && renderTemplate`${renderComponent($$result, "PropertyTabs", $$PropertyTabs, {})}`}${showCookieNotice && renderTemplate`<div data-consent-host style="display: contents"></div>`}${!bare && renderTemplate`${renderComponent($$result, "LiveChatCta", LiveChatCta, {
		"client:when": `chat:landingpage:${lang}`,
		"frontend": "landingpage",
		"lang": lang,
		"client:component-hydration": "when",
		"client:component-path": "@tracht-digital-labs/tds-shared/islands/live-chat",
		"client:component-export": "LiveChatCta"
	})}`}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=1&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=2&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=3&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=4&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=5&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=6&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=7&lang.ts")}</body></html>`;
}, "/src/layouts/Layout.astro", void 0);
export { localizePath as C, renderScript as D, translations as E, ARROW_PATHS as S, tFor as T, apiBase as _, seasonHatMarkup as a, sectionLinks as b, seasonWishMarkup as c, consentGranted as d, necessaryOnly as f, resolveToastVariant as g, writeConsent as h, seasonEdgeMarkup as i, canonicalUrl as l, readConsent as m, SEASONS as n, seasonSceneMarkup as o, openConsentSettings as p, isSeason as r, seasonWindows as s, $$Layout as t, shareTargets as u, runtimeSetting as v, resolveLang as w, $$Arrow as x, propertyLinks as y };
