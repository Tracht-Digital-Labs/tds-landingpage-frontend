import { I as addAttribute, N as renderTemplate, P as maybeRenderHead, T as renderComponent } from "./sequence_DeT31YPP.mjs";
import { t as createComponent } from "./astro-component_BOToPd1q.mjs";
import { t as createAstro } from "./compiler_DT1nWyU4.mjs";
import { t as $$Layout } from "./Layout_C4jB5OF5.mjs";
import { d as $$Header, t as $$Footer } from "./Footer_BPrDR3g1.mjs";
import { s as sitemapEntries } from "./sitemap_D3pqWohc.mjs";
import { r as siteMapGroups, t as SITEMAP_PAGE_SLUG } from "./siteMapPage_CkFtlGxo.mjs";
// src/components/SiteMapPage.astro
createAstro("https://tracht-digital.de");
var $$SiteMapPage = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SiteMapPage;
	const { lang } = Astro.props;
	const pageDescriptions = {
		de: "Seitenübersicht von Tracht Digital Solutions: alle Seiten, von den Leistungen über Shopsysteme und CMS bis zu Projekten und Recht.",
		en: "Sitemap of Tracht Digital Solutions: every page, from the services and the shop systems and CMS to the projects and the legal pages."
	};
	const title = lang === "de" ? "Seitenübersicht" : "Sitemap";
	const groups = siteMapGroups(await sitemapEntries(), lang);
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": `${title} | Tracht Digital`,
		"description": pageDescriptions[lang],
		"lang": lang,
		"alternates": {
			de: SITEMAP_PAGE_SLUG.de,
			en: SITEMAP_PAGE_SLUG.en
		},
		"data-astro-cid-fshw6fqi": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Header", $$Header, { "data-astro-cid-fshw6fqi": true })}${maybeRenderHead($$result)}<main id="main" class="pt-28 pb-24 md:pt-44 md:pb-32" data-astro-cid-fshw6fqi><div class="lp-container" data-astro-cid-fshw6fqi><h1 class="display text-4xl sm:text-5xl text-[var(--color-black)] mb-10" data-astro-cid-fshw6fqi>${title}</h1><div class="sitemap-groups" data-astro-cid-fshw6fqi>${groups.map((group, index) => renderTemplate`<section class="sitemap-group"${addAttribute(`sitemap-group-${index}`, "aria-labelledby")} data-astro-cid-fshw6fqi><h2${addAttribute(`sitemap-group-${index}`, "id")} class="sitemap-group__title" data-astro-cid-fshw6fqi>${group.title}</h2><ul class="sitemap-group__list" data-astro-cid-fshw6fqi>${group.links.map((link) => renderTemplate`<li data-astro-cid-fshw6fqi><a${addAttribute(link.href, "href")} data-astro-cid-fshw6fqi>${link.label}</a></li>`)}</ul></section>`)}</div></div></main>${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-fshw6fqi": true })}` })}`;
}, "/src/components/SiteMapPage.astro", void 0);
export { $$SiteMapPage as t };
