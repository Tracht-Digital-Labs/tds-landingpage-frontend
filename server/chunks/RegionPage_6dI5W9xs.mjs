import { I as addAttribute, N as renderTemplate, P as maybeRenderHead, T as renderComponent } from "./sequence_DeT31YPP.mjs";
import { t as createComponent } from "./astro-component_BOToPd1q.mjs";
import { t as createAstro } from "./compiler_DT1nWyU4.mjs";
import { C as localizePath, t as $$Layout } from "./Layout_C4jB5OF5.mjs";
import { d as $$Header, r as $$PlaceMap, t as $$Footer } from "./Footer_BPrDR3g1.mjs";
import { t as $$FaqAccordion } from "./FaqAccordion_DN4VmFAO.mjs";
import { t as $$DetailMeta } from "./DetailMeta_B_o60yTJ.mjs";
import { t as headingText } from "./heading_BXIDnTl1.mjs";
import { a as organizationSchema, i as faqPageSchema, n as asGraph, r as breadcrumbNode, u as webPageNode } from "./jsonld_-yNGGknR.mjs";
import { t as absolute } from "./sitemap_D3pqWohc.mjs";
import { Dt as REGION_UPDATED_AT, N as useCaseDefinitions, Ot as getRegionCopy, P as useCaseHref, Tt as REGION_PLACES, f as serviceDefinitions, kt as regionHref, p as serviceHref } from "./siteMapPage_CkFtlGxo.mjs";
// src/components/RegionPage.astro
createAstro("https://tracht-digital.de");
var $$RegionPage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RegionPage;
	const { lang } = Astro.props;
	const ui = getRegionCopy(lang);
	const pageDescriptions = {
		de: "Websites, Kundenportale und Digitalisierung für Betriebe im Kreis Herzogtum Lauenburg, in Hamburg-Ost und Lüneburg, mit Terminen vor Ort.",
		en: "Websites, customer portals and digitalisation for businesses in Kreis Herzogtum Lauenburg, east Hamburg and Lüneburg, with meetings on site."
	};
	const homeHref = localizePath("/", lang);
	const contactHref = `${homeHref}#contact`;
	const pageUrl = absolute(regionHref(lang));
	const breadcrumbId = `${pageUrl}#breadcrumb`;
	const graph = asGraph(webPageNode({
		url: pageUrl,
		name: ui.seoTitle,
		description: pageDescriptions[lang],
		lang,
		dateModified: REGION_UPDATED_AT,
		breadcrumbId
	}), breadcrumbNode(breadcrumbId, [{
		name: lang === "de" ? "Startseite" : "Home",
		url: absolute(homeHref)
	}, {
		name: ui.breadcrumb,
		url: pageUrl
	}]), faqPageSchema(ui.faq), organizationSchema());
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": ui.seoTitle,
		"description": pageDescriptions[lang],
		"lang": lang,
		"alternates": {
			de: regionHref("de"),
			en: regionHref("en")
		},
		"jsonLd": graph,
		"data-astro-cid-3kegg4mb": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Header", $$Header, { "data-astro-cid-3kegg4mb": true })}${maybeRenderHead($$result)}<main id="main" data-astro-cid-3kegg4mb><section class="relative pt-28 pb-12 md:pt-44 md:pb-16" aria-labelledby="region-title" data-astro-cid-3kegg4mb><div class="tds-decor" aria-hidden="true" data-astro-cid-3kegg4mb><span class="tds-shape tds-shape--quarter-tl tds-shape--navy hidden md:block" style="right: -8rem; bottom: -11rem; width: 29rem; height: 29rem; --tds-decor-shape-alpha: 0.12;" data-astro-cid-3kegg4mb></span></div><div class="relative lp-container" data-astro-cid-3kegg4mb><nav${addAttribute(lang === "de" ? "Seitenpfad" : "Breadcrumb", "aria-label")} class="mb-10" data-astro-cid-3kegg4mb><a${addAttribute(homeHref, "href")} class="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors [@media(pointer:coarse)]:min-h-11" data-astro-cid-3kegg4mb><span aria-hidden="true" data-astro-cid-3kegg4mb>←</span>${ui.backLabel}</a></nav><div class="max-w-3xl" data-astro-cid-3kegg4mb><h1 id="region-title" class="display text-4xl sm:text-5xl md:text-6xl text-[var(--color-black)] leading-[1.04] mb-6" data-astro-cid-3kegg4mb>${headingText(ui.headline, ui.headlineAccent)}</h1><span aria-hidden="true" class="tds-brandbar mb-8" data-astro-cid-3kegg4mb></span><p class="lead text-[var(--color-ink)] mb-5" data-astro-cid-3kegg4mb>${ui.answer}</p>${renderComponent($$result, "DetailMeta", $$DetailMeta, {
		"lang": lang,
		"updatedAt": REGION_UPDATED_AT,
		"data-astro-cid-3kegg4mb": true
	})}</div></div></section><section class="pb-12 md:pb-16" aria-labelledby="region-places" data-astro-cid-3kegg4mb><div class="lp-container region-grid" data-astro-cid-3kegg4mb><div data-astro-cid-3kegg4mb><h2 id="region-places" class="display text-2xl md:text-3xl text-[var(--color-black)] mb-4" data-astro-cid-3kegg4mb>${ui.placesTitle}</h2><p class="text-[var(--color-muted)] mb-4" data-astro-cid-3kegg4mb>${ui.placesText}</p><ul class="region-places" data-astro-cid-3kegg4mb>${REGION_PLACES.map((place) => renderTemplate`<li data-astro-cid-3kegg4mb>${place}</li>`)}</ul></div>${renderComponent($$result, "PlaceMap", $$PlaceMap, {
		"lang": lang,
		"class": "region-map",
		"data-astro-cid-3kegg4mb": true
	})}</div></section><section class="pb-12 md:pb-16" aria-labelledby="region-services" data-astro-cid-3kegg4mb><div class="lp-container" data-astro-cid-3kegg4mb><h2 id="region-services" class="display text-2xl md:text-3xl text-[var(--color-black)] mb-6" data-astro-cid-3kegg4mb>${ui.servicesTitle}</h2><ul class="region-services" data-astro-cid-3kegg4mb>${serviceDefinitions.map((service) => renderTemplate`<li data-astro-cid-3kegg4mb><a${addAttribute(serviceHref(service, lang), "href")} data-astro-cid-3kegg4mb>${service.fallback[lang].title}</a></li>`)}</ul></div></section><section class="pb-12 md:pb-16" aria-labelledby="region-cases" data-astro-cid-3kegg4mb><div class="lp-container" data-astro-cid-3kegg4mb><h2 id="region-cases" class="display text-2xl md:text-3xl text-[var(--color-black)] mb-4" data-astro-cid-3kegg4mb>${ui.casesTitle}</h2><p class="text-[var(--color-muted)] mb-6" data-astro-cid-3kegg4mb>${ui.casesText}</p><ul class="region-services" data-astro-cid-3kegg4mb>${useCaseDefinitions.map((useCase) => renderTemplate`<li data-astro-cid-3kegg4mb><a${addAttribute(useCaseHref(useCase, lang), "href")} data-astro-cid-3kegg4mb>${useCase.content[lang].title}</a></li>`)}</ul></div></section><section class="pb-12 md:pb-16" aria-labelledby="region-steps" data-astro-cid-3kegg4mb><div class="lp-container" data-astro-cid-3kegg4mb><h2 id="region-steps" class="display text-2xl md:text-3xl text-[var(--color-black)] mb-6" data-astro-cid-3kegg4mb>${ui.stepsTitle}</h2><ol class="region-steps" data-astro-cid-3kegg4mb>${ui.steps.map((step) => renderTemplate`<li data-astro-cid-3kegg4mb>${step}</li>`)}</ol></div></section><section class="pb-12 md:pb-16" aria-labelledby="region-faq" data-astro-cid-3kegg4mb><div class="lp-container region-faq" data-astro-cid-3kegg4mb><h2 id="region-faq" class="display text-2xl md:text-3xl text-[var(--color-black)]" data-astro-cid-3kegg4mb>${ui.faqTitle}</h2><div data-astro-cid-3kegg4mb>${renderComponent($$result, "FaqAccordion", $$FaqAccordion, {
		"items": ui.faq,
		"name": "faq-region",
		"data-astro-cid-3kegg4mb": true
	})}</div></div></section><section class="pb-20 md:pb-28" aria-labelledby="region-cta" data-astro-cid-3kegg4mb><div class="lp-container" data-astro-cid-3kegg4mb><div class="region-cta" data-astro-cid-3kegg4mb><h2 id="region-cta" class="display text-2xl text-[var(--color-black)]" data-astro-cid-3kegg4mb>${ui.ctaTitle}</h2><a class="btn btn-primary"${addAttribute(contactHref, "href")} data-track="region-contact" data-astro-cid-3kegg4mb>${ui.ctaButton}</a></div></div></section></main>${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-3kegg4mb": true })}` })}`;
}, "/src/components/RegionPage.astro", void 0);
export { $$RegionPage as t };
