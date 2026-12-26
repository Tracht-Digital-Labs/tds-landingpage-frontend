import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { N as renderTemplate, T as renderComponent } from "./sequence_DeT31YPP.mjs";
import { t as createComponent } from "./astro-component_BOToPd1q.mjs";
import { t as createAstro } from "./compiler_DT1nWyU4.mjs";
import { i as $$ServiceDetailPage, n as $$UseCaseDetailPage, r as $$PlatformDetailPage, t as $$ErrorView } from "./ErrorView_L_vJ9zzH.mjs";
import { t as $$Layout } from "./Layout_PzI6EM0O.mjs";
import { M as getUseCaseBySlug, R as getPlatformBySlug, d as retiredServiceTarget, l as getServiceBySlug, u as resolveServiceContent } from "./siteMapPage_DlHQeMwv.mjs";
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
	const useCase = service || platform ? void 0 : getUseCaseBySlug(lang, Astro.params.slug);
	const content = service ? await resolveServiceContent(service, lang) : void 0;
	if (!service && !platform && !useCase) Astro.response.status = 404;
	return renderTemplate`${service && content ? renderTemplate`${renderComponent($$result, "ServiceDetailPage", $$ServiceDetailPage, {
		"service": service,
		"content": content,
		"lang": lang
	})}` : platform ? renderTemplate`${renderComponent($$result, "PlatformDetailPage", $$PlatformDetailPage, {
		"platform": platform,
		"lang": lang
	})}` : useCase ? renderTemplate`${renderComponent($$result, "UseCaseDetailPage", $$UseCaseDetailPage, {
		"useCase": useCase,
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
