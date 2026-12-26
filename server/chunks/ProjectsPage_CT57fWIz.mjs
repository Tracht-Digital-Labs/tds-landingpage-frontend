import { I as addAttribute, N as renderTemplate, P as maybeRenderHead, T as renderComponent } from "./sequence_DeT31YPP.mjs";
import { t as createComponent } from "./astro-component_BOToPd1q.mjs";
import { t as createAstro } from "./compiler_DT1nWyU4.mjs";
import { C as localizePath, t as $$Layout, x as $$Arrow } from "./Layout_C4jB5OF5.mjs";
import { d as $$Header, t as $$Footer } from "./Footer_BPrDR3g1.mjs";
import { t as headingText } from "./heading_BXIDnTl1.mjs";
import { t as $$PreviewLightbox } from "./PreviewLightbox_DhtmXcm9.mjs";
import { a as coverView, i as projectDetailLabel, n as getCaseCards, o as designStudies, r as projectDetailHref, s as studyUi, t as ownProjects } from "./ownProjects_BSCl4OcN.mjs";
import { a as getDemos, c as DEMO_PREVIEW, o as DEMO_KINDS, r as demoTextFor, s as DEMO_ORIGINS } from "./referencePreviews_Cwse7iAV.mjs";
import { D as projectEntry, E as demoEntry, O as projectsCopy, T as caseEntry, c as getServiceById, j as studyEntry, k as projectsHref, p as serviceHref, w as PROJECTS_UPDATED_AT, yt as businessCardCopy } from "./siteMapPage_CkFtlGxo.mjs";
import { n as $$BusinessCardTile, r as $$ProjectCard, t as $$DemoCard } from "./DemoCard_DJmpCqC6.mjs";
import { t as mediaSrc } from "./mediaSrc_El2DayI1.mjs";
import { t as $$CardActions } from "./CardActions_DeWr8LNu.mjs";
import { l as srcsetFor, r as PREVIEW_VARIANT_WIDTHS } from "./imageVariants_CAXcZFs_.mjs";
import { t as $$DetailMeta } from "./DetailMeta_B_o60yTJ.mjs";
import { n as asGraph, r as breadcrumbNode, u as webPageNode } from "./jsonld_-yNGGknR.mjs";
import { t as absolute } from "./sitemap_D3pqWohc.mjs";
// src/components/ui/OwnProjectCard.astro
createAstro("https://tracht-digital.de");
var $$OwnProjectCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$OwnProjectCard;
	const { project, lang, detail = null } = Astro.props;
	const copy = project.copy[lang];
	const service = getServiceById(project.service);
	const serviceLink = {
		label: service.fallback[lang].title,
		href: serviceHref(service, lang)
	};
	return renderTemplate`${renderComponent($$result, "ProjectCard", $$ProjectCard, {
		"title": copy.title,
		"src": mediaSrc(project.image[lang]),
		"alt": copy.alt,
		"width": DEMO_PREVIEW.width,
		"height": DEMO_PREVIEW.height,
		"origin": DEMO_ORIGINS.own[lang],
		"kind": copy.kind,
		"text": copy.text,
		"labels": project.labels[lang]
	}, { "actions": ($$result) => renderTemplate`${renderComponent($$result, "CardActions", $$CardActions, {
		"slot": "actions",
		"lang": lang,
		"service": serviceLink,
		"cta": detail ?? {
			href: project.href[lang],
			label: copy.cta,
			external: true,
			hreflang: project.hreflang[lang],
			detail: copy.title
		}
	})}` })}`;
}, "/src/components/ui/OwnProjectCard.astro", void 0);
// src/components/ui/ReferenceCard.astro
createAstro("https://tracht-digital.de");
var $$ReferenceCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ReferenceCard;
	const { card, lang, badge, detail = null } = Astro.props;
	const ui = lang === "de" ? {
		context: "Kontext",
		result: "Ergebnis",
		metric: "Belegbare Kennzahl",
		article: "Mehr erfahren",
		site: "Webseite ansehen",
		previewAlt: (title) => `Startseite der Webseite: ${title}`
	} : {
		context: "Context",
		result: "Outcome",
		metric: "Verifiable metric",
		article: "Learn more",
		site: "View the website",
		previewAlt: (title) => `Home page of the website: ${title}`
	};
	const [primaryService, ...furtherServices] = card.services;
	const cta = card.articleHref ? {
		href: card.articleHref,
		label: ui.article,
		detail: card.reference.title
	} : card.siteHref ? {
		href: card.siteHref,
		label: ui.site,
		external: true,
		hreflang: "de",
		detail: card.reference.title
	} : null;
	return renderTemplate`${renderComponent($$result, "ProjectCard", $$ProjectCard, {
		"title": card.reference.title,
		"src": card.preview ? mediaSrc(card.preview.src) : null,
		"srcset": card.preview ? srcsetFor(card.preview.src, PREVIEW_VARIANT_WIDTHS, card.preview.width, mediaSrc) : void 0,
		"alt": ui.previewAlt(card.reference.title),
		"width": card.preview?.width,
		"height": card.preview?.height,
		"origin": badge,
		"kind": card.reference.context,
		"kindLabel": ui.context,
		"text": card.reference.result,
		"textLabel": ui.result,
		"data-astro-cid-ew64svfl": true
	}, {
		"default": ($$result) => renderTemplate`${card.reference.metric && renderTemplate`${maybeRenderHead($$result)}<p class="reference-card__metric" data-astro-cid-ew64svfl><span class="sr-only" data-astro-cid-ew64svfl>${ui.metric}: </span>${card.reference.metric}</p>`}${furtherServices.length > 0 && renderTemplate`<ul class="reference-card__services" data-astro-cid-ew64svfl>${furtherServices.map((service) => renderTemplate`<li data-astro-cid-ew64svfl><a${addAttribute(service.href, "href")} class="status-pill status-pill--accent reference-card__service" data-astro-cid-ew64svfl>${service.label}</a></li>`)}</ul>`}`,
		"actions": ($$result) => renderTemplate`${renderComponent($$result, "CardActions", $$CardActions, {
			"slot": "actions",
			"lang": lang,
			"service": primaryService ? {
				href: primaryService.href,
				label: primaryService.label
			} : null,
			"cta": detail ?? cta,
			"data-astro-cid-ew64svfl": true
		})}`
	})}`;
}, "/src/components/ui/ReferenceCard.astro", void 0);
// src/components/ui/StudyCard.astro
createAstro("https://tracht-digital.de");
var $$StudyCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$StudyCard;
	const { study, lang, serviceLink = null, detail = null } = Astro.props;
	const ui = studyUi[lang];
	const cover = coverView(study);
	const kind = DEMO_KINDS[study.kind][lang];
	const origin = DEMO_ORIGINS.study[lang];
	const sector = study.sector[lang];
	const alt = lang === "de" ? `Designstudie für ${study.title}: ${sector}` : `Design study for ${study.title}: ${sector}`;
	const views = study.views.length > 1 ? study.views.map((view) => ({
		id: view.id,
		label: view.label[lang],
		src: mediaSrc(view.src),
		ratio: `${view.width} / ${view.height}`
	})) : void 0;
	const fit = cover.height > cover.width ? "tall" : "cover";
	return renderTemplate`${renderComponent($$result, "ProjectCard", $$ProjectCard, {
		"title": study.title,
		"src": mediaSrc(cover.src),
		"srcset": srcsetFor(cover.src, PREVIEW_VARIANT_WIDTHS, cover.width, mediaSrc),
		"alt": alt,
		"width": cover.width,
		"height": cover.height,
		"origin": origin,
		"kind": kind,
		"text": study.description[lang],
		"labels": sector.split(" · "),
		"labelsLabel": ui.sectorLabel
	}, { "actions": ($$result) => renderTemplate`${renderComponent($$result, "CardActions", $$CardActions, {
		"slot": "actions",
		"lang": lang,
		"service": serviceLink,
		"cta": detail ?? {
			label: ui.open,
			detail: study.title,
			preview: {
				src: mediaSrc(cover.src),
				alt,
				title: study.title,
				caption: sector,
				fit,
				ratio: `${cover.width} / ${cover.height}`,
				views
			}
		}
	})}` })}`;
}, "/src/components/ui/StudyCard.astro", void 0);
// src/components/ui/ProjectTile.astro
createAstro("https://tracht-digital.de");
var $$ProjectTile = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProjectTile;
	const { entry, lang, serviceLink } = Astro.props;
	const clientBadge = lang === "de" ? "Kundenprojekt" : "Client project";
	const titleOf = (e) => e.kind === "case" ? e.card.reference.title : e.kind === "project" ? e.project.copy[lang].title : e.kind === "demo" ? demoTextFor(e.demo, lang).title : e.kind === "study" ? e.study.title : businessCardCopy[lang].title;
	const detailHref = projectDetailHref(entry.key, lang);
	const detail = detailHref ? {
		href: detailHref,
		label: projectDetailLabel[lang],
		external: true,
		detail: titleOf(entry)
	} : null;
	return renderTemplate`${entry.kind === "case" && renderTemplate`${renderComponent($$result, "ReferenceCard", $$ReferenceCard, {
		"card": entry.card,
		"lang": lang,
		"badge": clientBadge,
		"detail": detail
	})}`}${entry.kind === "project" && renderTemplate`${renderComponent($$result, "OwnProjectCard", $$OwnProjectCard, {
		"project": entry.project,
		"lang": lang,
		"detail": detail
	})}`}${entry.kind === "demo" && renderTemplate`${renderComponent($$result, "DemoCard", $$DemoCard, {
		"demo": entry.demo,
		"lang": lang,
		"serviceLink": serviceLink,
		"detail": detail
	})}`}${entry.kind === "study" && renderTemplate`${renderComponent($$result, "StudyCard", $$StudyCard, {
		"study": entry.study,
		"lang": lang,
		"serviceLink": serviceLink,
		"detail": detail
	})}`}${entry.kind === "business-card" && renderTemplate`${renderComponent($$result, "BusinessCardTile", $$BusinessCardTile, {
		"serviceLink": serviceLink,
		"detail": detail
	})}`}`;
}, "/src/components/ui/ProjectTile.astro", void 0);
// src/components/ProjectsPage.astro
createAstro("https://tracht-digital.de");
var $$ProjectsPage = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProjectsPage;
	const { lang } = Astro.props;
	const pageDescriptions = {
		de: "Kundenprojekte, eigene Projekte, Beispielseiten und Designstudien von Tracht Digital Solutions mit Sitz in Schwarzenbek, jeweils gekennzeichnet.",
		en: "Client projects, own projects, example sites and design studies by Tracht Digital Solutions based in Schwarzenbek, each labelled as such."
	};
	const copy = projectsCopy[lang];
	const ui = copy.page;
	const groups = [
		{
			id: "kunden",
			...copy.groups.cases,
			entries: (await getCaseCards(lang)).map(caseEntry)
		},
		{
			id: "eigene",
			...copy.groups.own,
			entries: [...ownProjects.map(projectEntry), {
				kind: "business-card",
				key: "business-card"
			}]
		},
		{
			id: "beispiele",
			...copy.groups.demos,
			entries: (await getDemos()).map(demoEntry)
		},
		{
			id: "studien",
			...copy.groups.studies,
			entries: designStudies.map(studyEntry)
		}
	].filter((group) => group.entries.length > 0);
	const webPresence = getServiceById("web-presence");
	const serviceLink = {
		label: webPresence.fallback[lang].title,
		href: serviceHref(webPresence, lang)
	};
	const homeHref = localizePath("/", lang);
	const pageUrl = absolute(projectsHref(lang));
	const breadcrumbId = `${pageUrl}#breadcrumb`;
	const graph = asGraph(webPageNode({
		url: pageUrl,
		name: ui.name,
		description: pageDescriptions[lang],
		lang,
		dateModified: PROJECTS_UPDATED_AT,
		breadcrumbId
	}), breadcrumbNode(breadcrumbId, [{
		name: ui.home,
		url: absolute(homeHref)
	}, {
		name: ui.name,
		url: pageUrl
	}]));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": `${ui.name} | Tracht Digital`,
		"description": pageDescriptions[lang],
		"lang": lang,
		"alternates": {
			de: projectsHref("de"),
			en: projectsHref("en")
		},
		"jsonLd": graph,
		"data-astro-cid-buoisyys": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Header", $$Header, { "data-astro-cid-buoisyys": true })}${maybeRenderHead($$result)}<main id="main" data-astro-cid-buoisyys><section class="relative pt-28 pb-10 md:pt-44 md:pb-14" aria-labelledby="projects-title" data-astro-cid-buoisyys><div class="relative lp-container" data-astro-cid-buoisyys><nav${addAttribute(ui.backNav, "aria-label")} class="mb-10" data-astro-cid-buoisyys><a${addAttribute(homeHref, "href")} class="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors [@media(pointer:coarse)]:min-h-11" data-astro-cid-buoisyys><span aria-hidden="true" data-astro-cid-buoisyys>${renderComponent($$result, "Arrow", $$Arrow, {
		"dir": "left",
		"data-astro-cid-buoisyys": true
	})}</span>${ui.back}</a></nav><div class="max-w-3xl" data-astro-cid-buoisyys><h1 id="projects-title" class="display text-4xl sm:text-5xl md:text-6xl text-[var(--color-black)] leading-[1.04] mb-6" data-astro-cid-buoisyys>${headingText(ui.headline, ui.headlineAccent)}</h1><span aria-hidden="true" class="tds-brandbar mb-8" data-astro-cid-buoisyys></span><p class="lead text-[var(--color-muted)]" data-astro-cid-buoisyys>${ui.answer}</p>${renderComponent($$result, "DetailMeta", $$DetailMeta, {
		"lang": lang,
		"updatedAt": PROJECTS_UPDATED_AT,
		"data-astro-cid-buoisyys": true
	})}</div><nav${addAttribute(ui.jump, "aria-label")} class="project-jump" data-astro-cid-buoisyys>${groups.map((group) => renderTemplate`<a class="project-jump__link"${addAttribute(`#${group.id}`, "href")} data-astro-cid-buoisyys>${group.title}<span class="project-jump__count" data-astro-cid-buoisyys>${group.entries.length}</span></a>`)}</nav></div></section>${groups.map((group) => renderTemplate`<section${addAttribute(group.id, "id")} class="project-group"${addAttribute(`${group.id}-title`, "aria-labelledby")} data-astro-cid-buoisyys><div class="lp-container" data-astro-cid-buoisyys><div class="project-group__head" data-astro-cid-buoisyys><h2${addAttribute(`${group.id}-title`, "id")} class="display text-2xl md:text-3xl text-[var(--color-black)] mb-2" data-astro-cid-buoisyys>${group.title}</h2><p class="text-[var(--color-muted)] leading-relaxed" data-astro-cid-buoisyys>${group.lead}</p></div><div class="project-grid" data-astro-cid-buoisyys>${group.entries.map((entry) => renderTemplate`<div class="project-grid__cell" data-astro-cid-buoisyys>${renderComponent($$result, "ProjectTile", $$ProjectTile, {
		"entry": entry,
		"lang": lang,
		"serviceLink": serviceLink,
		"data-astro-cid-buoisyys": true
	})}</div>`)}</div></div></section>`)}<section class="pb-24 md:pb-32" aria-labelledby="projects-cta" data-astro-cid-buoisyys><div class="lp-container" data-astro-cid-buoisyys><div class="project-cta" data-astro-cid-buoisyys><h2 id="projects-cta" class="display text-2xl md:text-3xl text-[var(--color-black)]" data-astro-cid-buoisyys>${ui.ctaLead}</h2><a${addAttribute(`${homeHref}#contact`, "href")} class="project-cta__link tds-hover-hold" data-cta data-track="projects-cta" data-astro-cid-buoisyys>${ui.cta}<span aria-hidden="true" data-astro-cid-buoisyys>${renderComponent($$result, "Arrow", $$Arrow, {
		"dir": "right",
		"data-astro-cid-buoisyys": true
	})}</span></a></div></div></section>${renderComponent($$result, "PreviewLightbox", $$PreviewLightbox, {
		"lang": lang,
		"data-astro-cid-buoisyys": true
	})}</main>${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-buoisyys": true })}` })}`;
}, "/src/components/ProjectsPage.astro", void 0);
export { $$ProjectsPage as t };
