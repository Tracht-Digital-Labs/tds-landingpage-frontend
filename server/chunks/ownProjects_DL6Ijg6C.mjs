import { c as getServiceById, h as referenceCases, m as articleUrl, p as serviceHref } from "./siteMapPage_DmoAXeOY.mjs";
import { t as getReferencePreviews } from "./referencePreviews_DZYzzUy2.mjs";
// src/lib/designStudyMeta.ts
/**
* Constants shared by the design-study import script and the renderer.
*
* Split out for the same reason `demoCatalog.ts` is split from `demos.ts`:
* `scripts/design-studies.ts` runs under plain Node and must not drag the
* content cache, the i18n bundle or `import.meta.env` into a context that has
* none of them.
*
* **No imports.**
*/
/** Folder under `public/` the import script owns exclusively. */
var STUDY_ASSET_DIR = "designstudien";
/** `/designstudien/<id>.webp` — the one place this path is spelled. */
function studyImageSrc(id) {
	return `/${STUDY_ASSET_DIR}/${id}.webp`;
}
// src/lib/designStudies.ts
var VIEW_LABELS = {
	desktop: {
		de: "Am Rechner",
		en: "On a desktop"
	},
	mobile: {
		de: "Auf dem Telefon",
		en: "On a phone"
	},
	home: {
		de: "Startseite",
		en: "Home page"
	},
	advisor: {
		de: "Produktberater",
		en: "Product finder"
	}
};
var designStudies = [
	{
		id: "kinderarztpraxis-sonnengarten",
		kind: "website",
		title: "Kinderarztpraxis Sonnengarten",
		sector: {
			de: "Gesundheit · Arztpraxis",
			en: "Health · medical practice"
		},
		description: {
			de: "Eine Praxisseite für Eltern: Leistungen, Sprechzeiten, Anfahrt. Die zweite Ansicht zeigt dieselbe Seite auf dem Telefon.",
			en: "A practice page for parents: services, opening hours, directions. The second view shows the same page on a phone."
		},
		views: [{
			id: "desktop",
			label: VIEW_LABELS.desktop,
			src: studyImageSrc("kinderarztpraxis-sonnengarten"),
			width: 1024,
			height: 1536
		}, {
			id: "mobile",
			label: VIEW_LABELS.mobile,
			src: studyImageSrc("kinderarztpraxis-sonnengarten-mobil"),
			width: 862,
			height: 1825
		}]
	},
	{
		id: "mira-markt",
		kind: "shop",
		title: "Mira Markt",
		sector: {
			de: "Handel · Lebensmittelmarkt",
			en: "Retail · grocery store"
		},
		description: {
			de: "Ein Markt mit Onlinebestellung und Abholung vor Ort. Drei Sprachen im Kopf, die Kategorien als Bildkacheln.",
			en: "A grocery with online ordering and pickup in store. Three languages in the header, the categories as picture tiles."
		},
		views: [{
			id: "home",
			label: VIEW_LABELS.home,
			src: studyImageSrc("mira-markt"),
			width: 1440,
			height: 810
		}]
	},
	{
		id: "prisma-coat",
		kind: "website",
		title: "PRISMA COAT",
		sector: {
			de: "Industrie · Beschichtung",
			en: "Industry · coating"
		},
		description: {
			de: "Ein Industriebetrieb mit sechs Leistungen und fünf Branchen. Das Anfrageformular steht direkt neben der Vorstellung.",
			en: "An industrial supplier with six services and five sectors. The enquiry form sits right beside the introduction."
		},
		views: [{
			id: "home",
			label: VIEW_LABELS.home,
			src: studyImageSrc("prisma-coat"),
			width: 1254,
			height: 1254
		}]
	},
	{
		id: "serverspace24",
		kind: "website",
		title: "ServerSpace24",
		sector: {
			de: "IT · Hosting und Domains",
			en: "IT · hosting and domains"
		},
		description: {
			de: "Ein Hoster mit dichter Tarifübersicht und Domainsuche. Die zweite Ansicht ist der Produktberater.",
			en: "A hosting provider with a dense tariff table and a domain search. The second view is the product finder."
		},
		views: [{
			id: "home",
			label: VIEW_LABELS.home,
			src: studyImageSrc("serverspace24"),
			width: 1024,
			height: 1536
		}, {
			id: "advisor",
			label: VIEW_LABELS.advisor,
			src: studyImageSrc("serverspace24-produktberater"),
			width: 1024,
			height: 1536
		}]
	},
	{
		id: "jurisblick",
		kind: "website",
		title: "Jurisblick.de",
		sector: {
			de: "Recht · Informationsportal",
			en: "Law · information portal"
		},
		description: {
			de: "Ein Rechtsportal mit Seitennavigation nach Rechtsgebieten, Suche im Kopf und einer Liste aktueller Veröffentlichungen.",
			en: "A legal portal with a side navigation by area of law, a search in the header and a list of recent publications."
		},
		views: [{
			id: "home",
			label: VIEW_LABELS.home,
			src: studyImageSrc("jurisblick"),
			width: 1024,
			height: 1536
		}]
	}
];
/** The card's picture — `views[0]`, named so nothing indexes the array by hand. */
function coverView(study) {
	return study.views[0];
}
/** This site's own words about its own cards. Not editable copy. */
var studyUi = {
	de: {
		open: "Design ansehen",
		sectorLabel: "Branche",
		viewsLabel: "Ansichten"
	},
	en: {
		open: "View the design",
		sectorLabel: "Sector",
		viewsLabel: "Views"
	}
};
// src/lib/projectDetails.ts
var FREELANCE_ORIGIN = "https://freelance.tracht-digital.de";
var FREELANCE_PROJECT_IDS = {
	"case:product-data-pipeline": "produktdaten-automatisierung",
	"case:hof-meerheck": "hof-meerheck",
	"case:astera": "astera",
	"project:wparted": "wparted",
	"project:wparted-website": "wparted-website",
	"project:pi-imager-android": "pi-imager-android",
	"project:kanlo": "kanlo",
	"business-card": "digitale-visitenkarte",
	"demo:demo1": "demo-kanzlei",
	"demo:demo2": "block-01",
	"demo:demo3": "nordstern-immobilien",
	"demo:demo4": "schreinerei-lindgrund",
	"demo:shop": "tdshop",
	"study:kinderarztpraxis-sonnengarten": "kinderarztpraxis-sonnengarten",
	"study:mira-markt": "mira-markt",
	"study:prisma-coat": "prisma-coat",
	"study:serverspace24": "serverspace24",
	"study:jurisblick": "jurisblick"
};
/** The freelance detail page for an entry key, or `null` when it has none. */
function projectDetailHref(key, lang) {
	const id = FREELANCE_PROJECT_IDS[key];
	if (!id) return null;
	return `${FREELANCE_ORIGIN}${lang === "en" ? "/en/projects/" : "/projekte/"}${id}/`;
}
var projectDetailLabel = {
	de: "Projektdetails",
	en: "Project details"
};
// src/lib/caseCards.ts
async function getCaseCards(lang) {
	const previews = await getReferencePreviews();
	return referenceCases.map((entry) => ({
		id: entry.id,
		preview: previews.get(entry.id) ?? null,
		reference: entry.content[lang],
		services: entry.services.map((id) => {
			const service = getServiceById(id);
			return {
				label: service.fallback[lang].title,
				href: serviceHref(service, lang)
			};
		}),
		articleHref: entry.articleSlug ? articleUrl(entry.articleSlug, lang) : null,
		siteHref: entry.siteUrl
	})).sort((a, b) => Number(b.preview !== null) - Number(a.preview !== null));
}
// src/lib/ownProjects.ts
var ownProjects = [
	{
		id: "wparted",
		image: {
			de: "/projects/wparted-programm-de.webp",
			en: "/projects/wparted-programm-en.webp"
		},
		href: {
			de: "https://wparted.tracht-digital.de/",
			en: "https://wparted.tracht-digital.de/en/"
		},
		hreflang: {
			de: "de",
			en: "en"
		},
		service: "solutions",
		labels: {
			de: [
				"Windows 11",
				"Open Source",
				"Beta"
			],
			en: [
				"Windows 11",
				"Open source",
				"Beta"
			]
		},
		copy: {
			de: {
				title: "WParted",
				kind: "Software",
				text: "Freier Partitionsmanager für Windows 11, eine GParted-Alternative. Open Source, entwickelt von Tracht Digital Solutions. Beta: physische Datenträger bleiben gesperrt.",
				cta: "Zur WParted-Webseite",
				alt: "WParted mit Datenträgerkarte, Partitionsliste und einer ausstehenden Operation",
				highlights: {
					label: "Das Besondere",
					items: [
						"Läuft direkt unter Windows, ohne Installation und ohne Linux-Live-System",
						"Erst planen, dann anwenden; jeder Schritt wird zurückgelesen und geprüft",
						"Eigene Umsetzung von NTFS, exFAT und ext4, geprüft mit unabhängigen Werkzeugen"
					]
				}
			},
			en: {
				title: "WParted",
				kind: "Software",
				text: "Free partition manager for Windows 11, a GParted alternative. Open source, developed by Tracht Digital Solutions. Beta: physical disks stay locked.",
				cta: "Visit the WParted website",
				alt: "WParted showing a disk map, a partition list and one pending operation",
				highlights: {
					label: "What is special",
					items: [
						"Runs directly on Windows, with no installation and no Linux live system",
						"Plan first, then apply; every step is read back and verified",
						"Own implementation of NTFS, exFAT and ext4, checked with independent tools"
					]
				}
			}
		}
	},
	{
		id: "pi-imager-android",
		image: {
			de: "/projects/pi-imager-android.webp",
			en: "/projects/pi-imager-android.webp"
		},
		href: {
			de: "https://github.com/jtracht/rpi-imager-android",
			en: "https://github.com/jtracht/rpi-imager-android"
		},
		hreflang: {
			de: "de",
			en: "de"
		},
		service: "solutions",
		labels: {
			de: [
				"Android",
				"Open Source",
				"USB-OTG"
			],
			en: [
				"Android",
				"Open source",
				"USB OTG"
			]
		},
		copy: {
			de: {
				title: "Pi Imager für Android",
				kind: "App",
				text: "Freie Android-App, mit der Sie einen Raspberry Pi schnell und mobil vom Handy aus flashen, ohne PC und ohne Root. Sie schreibt das Image über USB-OTG und prüft jeden Sektor. Unabhängiges Open-Source-Projekt, bisher auf Emulatoren geprüft.",
				cta: "Quellcode ansehen",
				alt: "Pi Imager für Android auf Tablet und Handy: Schrittliste mit vorbereitetem Image und die Betriebssystemwahl nach der Modellwahl"
			},
			en: {
				title: "Pi Imager for Android",
				kind: "App",
				text: "Free Android app for flashing a Raspberry Pi quickly and on the go from your phone, with no PC and no root. It writes the image over USB OTG and verifies every sector. Independent open-source project, tested on emulators so far.",
				cta: "View the source",
				alt: "Pi Imager for Android on tablet and phone: step list with a prepared image and the operating system step after choosing the model (German interface)"
			}
		}
	},
	{
		id: "kanlo",
		image: {
			de: "/projects/kanlo-v1-de.webp",
			en: "/projects/kanlo-v1-en.webp"
		},
		href: {
			de: "https://freelance.tracht-digital.de/projekte/kanlo/",
			en: "https://freelance.tracht-digital.de/en/projects/kanlo/"
		},
		hreflang: {
			de: "de",
			en: "en"
		},
		service: "solutions",
		labels: {
			de: [
				"Raspberry Pi",
				"Offline-fähig",
				"Version 1.0"
			],
			en: [
				"Raspberry Pi",
				"Works offline",
				"Version 1.0"
			]
		},
		copy: {
			de: {
				title: "Kanlo",
				kind: "Software",
				text: "Lokales Kanban-Board für Raspberry Pi und Debian. Läuft im eigenen Netz ohne Internet und wird im Browser auf Handy und PC bedient. Version 1.0 mit Downloads für AMD64, ARM64 und armhf.",
				cta: "Projekt ansehen",
				alt: "Kanlo-Board mit Suche, Filtern, Backlog und den Spalten Offen, In Arbeit und Erledigt mit Beispieltickets für Werkstatt und Haus"
			},
			en: {
				title: "Kanlo",
				kind: "Software",
				text: "Local Kanban board for Raspberry Pi and Debian. Runs in the local network with no internet and is used in the browser on phone and PC. Version 1.0 with downloads for AMD64, ARM64 and armhf.",
				cta: "View the project",
				alt: "Kanlo board with search, filters, a backlog and three columns of example tickets for the workshop and home"
			}
		}
	},
	{
		id: "wparted-website",
		image: {
			de: "/projects/wparted-webseite-de.webp",
			en: "/projects/wparted-webseite-en.webp"
		},
		href: {
			de: "https://wparted.tracht-digital.de/",
			en: "https://wparted.tracht-digital.de/en/"
		},
		hreflang: {
			de: "de",
			en: "en"
		},
		service: "web-presence",
		labels: {
			de: [
				"Zweisprachig",
				"SEO",
				"KI-Sichtbarkeit"
			],
			en: [
				"Bilingual",
				"SEO",
				"AI visibility"
			]
		},
		copy: {
			de: {
				title: "WParted-Webseite",
				kind: "Webseite",
				text: "Die Projektseite zu WParted: zweisprachig, auf Suchmaschinen und KI-Antworten ausgerichtet und an die eigene Plattform angebunden.",
				cta: "Webseite ansehen",
				alt: "Startseite der WParted-Webseite mit dem Maskottchen Parti und einer Datenträgerleiste"
			},
			en: {
				title: "WParted website",
				kind: "Website",
				text: "The project page for WParted: in two languages, set up for search engines and AI answers, and connected to our own platform.",
				cta: "View the website",
				alt: "Home page of the WParted website with the mascot Parti and a disk bar"
			}
		}
	}
];
export { coverView as a, projectDetailLabel as i, getCaseCards as n, designStudies as o, projectDetailHref as r, studyUi as s, ownProjects as t };
