import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { N as renderTemplate, T as renderComponent } from "./sequence_xhmhtB2d.mjs";
import { t as createComponent } from "./astro-component_BPXHrlFW.mjs";
import { t as createAstro } from "./compiler_DZskg6vx.mjs";
import { n as $$PlatformDetailPage, r as $$ServiceDetailPage, t as $$ErrorView } from "./ErrorView_2xBuAnO2.mjs";
import { t as $$Layout } from "./Layout_BV-HPKjE.mjs";
import { c as retiredServiceTarget, j as getPlatformBySlug, o as getServiceBySlug, s as resolveServiceContent } from "./sitemapSections_uYDM-YhU.mjs";
// src/pages/leistungen/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://tracht-digital.de");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const lang = "de";
	const retired = retiredServiceTarget(lang, Astro.params.slug);
	if (retired) return Astro.redirect(retired, 301);
	const service = getServiceBySlug(lang, Astro.params.slug);
	const platform = service ? void 0 : getPlatformBySlug(Astro.params.slug);
	const content = service ? await resolveServiceContent(service, lang) : void 0;
	if (!service && !platform) Astro.response.status = 404;
	return renderTemplate`${service && content ? renderTemplate`${renderComponent($$result, "ServiceDetailPage", $$ServiceDetailPage, {
		"service": service,
		"content": content,
		"lang": lang
	})}` : platform ? renderTemplate`${renderComponent($$result, "PlatformDetailPage", $$PlatformDetailPage, {
		"platform": platform,
		"lang": lang
	})}` : renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "404 · Seite nicht gefunden",
		"lang": lang,
		"bare": true,
		"noindex": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ErrorView", $$ErrorView, { "code": "404" })}` })}`}`;
}, "/src/pages/leistungen/[slug].astro", void 0);
var $$file = "/home/runner/work/tds-landingpage-frontend/tds-landingpage-frontend/src/pages/leistungen/[slug].astro";
var $$url = "/leistungen/[slug]";
// \0virtual:astro:page:src/pages/leistungen/[slug]@_@astro
var page = () => _slug__exports;
export { page };
