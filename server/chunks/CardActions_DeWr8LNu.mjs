import { I as addAttribute, N as renderTemplate, P as maybeRenderHead, T as renderComponent } from "./sequence_DeT31YPP.mjs";
import { t as createComponent } from "./astro-component_BOToPd1q.mjs";
import { t as createAstro } from "./compiler_DT1nWyU4.mjs";
import { x as $$Arrow } from "./Layout_C4jB5OF5.mjs";
import { c as cardActionUi } from "./Footer_BPrDR3g1.mjs";
// src/components/ui/CardActions.astro
createAstro("https://tracht-digital.de");
var $$CardActions = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CardActions;
	const { service = null, cta = null, lang } = Astro.props;
	const ui = cardActionUi[lang];
	return renderTemplate`${maybeRenderHead($$result)}<div class="card-actions" data-astro-cid-vltrmc2a>${service && renderTemplate`<a class="card-actions__service"${addAttribute(service.href, "href")} data-astro-cid-vltrmc2a><span class="sr-only" data-astro-cid-vltrmc2a>${ui.service}: </span>${service.label}<span aria-hidden="true" data-astro-cid-vltrmc2a>${renderComponent($$result, "Arrow", $$Arrow, {
		"dir": "right",
		"data-astro-cid-vltrmc2a": true
	})}</span></a>`}${cta?.preview && renderTemplate`<button type="button" class="card-actions__cta" hidden data-preview-open${addAttribute(cta.preview.src, "data-preview-src")}${addAttribute(cta.preview.alt, "data-preview-alt")}${addAttribute(cta.preview.title, "data-preview-title")}${addAttribute(cta.preview.caption, "data-preview-host")}${addAttribute(cta.preview.fit, "data-preview-fit")}${addAttribute(cta.preview.ratio, "data-preview-ratio")}${addAttribute(cta.preview.views ? JSON.stringify(cta.preview.views) : void 0, "data-preview-views")} data-astro-cid-vltrmc2a>${cta.label}${cta.detail && renderTemplate`<span class="sr-only" data-astro-cid-vltrmc2a>: ${cta.detail}</span>`}<span aria-hidden="true" data-astro-cid-vltrmc2a>${renderComponent($$result, "Arrow", $$Arrow, {
		"dir": "right",
		"data-astro-cid-vltrmc2a": true
	})}</span></button>`}${cta && !cta.preview && renderTemplate`<a class="card-actions__cta"${addAttribute(cta.href, "href")}${addAttribute(cta.external ? "_blank" : void 0, "target")}${addAttribute(cta.external ? "noopener noreferrer" : void 0, "rel")}${addAttribute(cta.hreflang, "hreflang")} data-astro-cid-vltrmc2a>${cta.label}${cta.detail && renderTemplate`<span class="sr-only" data-astro-cid-vltrmc2a>: ${cta.detail}</span>`}${cta.external && renderTemplate`<span class="sr-only" data-astro-cid-vltrmc2a> (${ui.newTab})</span>`}${cta.external ? renderTemplate`<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-vltrmc2a><polyline points="8.5 7.5 16.5 7.5 16.5 15.5" data-astro-cid-vltrmc2a></polyline></svg>` : renderTemplate`<span aria-hidden="true" data-astro-cid-vltrmc2a>${renderComponent($$result, "Arrow", $$Arrow, {
		"dir": "right",
		"data-astro-cid-vltrmc2a": true
	})}</span>`}</a>`}</div>`;
}, "/src/components/ui/CardActions.astro", void 0);
export { $$CardActions as t };
