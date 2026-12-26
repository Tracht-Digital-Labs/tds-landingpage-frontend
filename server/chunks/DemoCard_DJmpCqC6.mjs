import { A as renderSlot, I as addAttribute, N as renderTemplate, P as maybeRenderHead, T as renderComponent } from "./sequence_DeT31YPP.mjs";
import { t as createComponent } from "./astro-component_BOToPd1q.mjs";
import { t as createAstro } from "./compiler_DT1nWyU4.mjs";
import { w as resolveLang } from "./Layout_C4jB5OF5.mjs";
import { S as tdsPlaceholder, bt as businessCardHref, gt as BUSINESS_CARD_PREVIEW, yt as businessCardCopy } from "./siteMapPage_CkFtlGxo.mjs";
import { l as srcsetFor, r as PREVIEW_VARIANT_WIDTHS } from "./imageVariants_CAXcZFs_.mjs";
import { c as DEMO_PREVIEW, i as demoUi, o as DEMO_KINDS, r as demoTextFor, s as DEMO_ORIGINS } from "./referencePreviews_Cwse7iAV.mjs";
import { t as mediaSrc } from "./mediaSrc_El2DayI1.mjs";
import { t as $$CardActions } from "./CardActions_DeWr8LNu.mjs";
// src/components/ui/ProjectCard.astro
createAstro("https://tracht-digital.de");
var $$ProjectCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProjectCard;
	const { title, src = null, srcset, sizes = "(min-width: 64rem) 34vw, (min-width: 48rem) 48vw, 85vw", alt = "", width = 1440, height = 900, origin, kind, kindLabel, text, textLabel, caption, captionLabel, labels = [], labelsLabel, contentLang } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<article class="project-card-slot" data-reveal data-astro-cid-jnje7wnl><div class="project-card__tilt" data-motion-tilt data-astro-cid-jnje7wnl><span class="project-card__shade" aria-hidden="true" data-astro-cid-jnje7wnl></span><div class="project-card" data-astro-cid-jnje7wnl><div class="project-card__shot" data-astro-cid-jnje7wnl>${src ? renderTemplate`<img${addAttribute(src, "src")}${addAttribute(srcset, "srcset")}${addAttribute(srcset ? sizes : void 0, "sizes")}${addAttribute(alt, "alt")}${addAttribute(width, "width")}${addAttribute(height, "height")} loading="lazy" decoding="async" data-astro-cid-jnje7wnl>` : renderTemplate`<img${addAttribute(tdsPlaceholder({
		seed: title,
		width,
		height,
		monogram: title.charAt(0)
	}), "src")} alt="" aria-hidden="true"${addAttribute(width, "width")}${addAttribute(height, "height")} loading="lazy" decoding="async" data-astro-cid-jnje7wnl>`}${origin && renderTemplate`<span class="project-card__origin" data-astro-cid-jnje7wnl>${origin}</span>`}${renderSlot($$result, $$slots["shot"])}</div><div class="project-card__body" data-astro-cid-jnje7wnl>${kind && renderTemplate`<p class="project-card__kind" data-astro-cid-jnje7wnl>${kindLabel && renderTemplate`<span class="sr-only" data-astro-cid-jnje7wnl>${kindLabel}: </span>`}${kind}</p>`}<div class="project-card__head" data-astro-cid-jnje7wnl>${renderSlot($$result, $$slots["before-title"])}<h3 class="project-card__title"${addAttribute(contentLang, "lang")} data-astro-cid-jnje7wnl>${title}</h3></div>${text && renderTemplate`<p class="project-card__text" data-astro-cid-jnje7wnl>${textLabel && renderTemplate`<span class="sr-only" data-astro-cid-jnje7wnl>${textLabel}: </span>`}${contentLang ? renderTemplate`<span${addAttribute(contentLang, "lang")} data-astro-cid-jnje7wnl>${text}</span>` : text}</p>`}${renderSlot($$result, $$slots["default"])}${labels.length > 0 && renderTemplate`<ul class="project-card__labels"${addAttribute(labelsLabel, "aria-label")} data-astro-cid-jnje7wnl>${labels.map((label) => renderTemplate`<li data-astro-cid-jnje7wnl>${label}</li>`)}</ul>`}${caption && renderTemplate`<p class="project-card__caption" data-astro-cid-jnje7wnl>${captionLabel && renderTemplate`<span class="sr-only" data-astro-cid-jnje7wnl>${captionLabel}: </span>`}${caption}</p>`}</div>${renderSlot($$result, $$slots["actions"])}</div></div></article>`;
}, "/src/components/ui/ProjectCard.astro", void 0);
// src/components/ui/BusinessCardTile.astro
createAstro("https://tracht-digital.de");
var $$BusinessCardTile = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BusinessCardTile;
	const { serviceLink = null, detail = null } = Astro.props;
	const lang = resolveLang(Astro.currentLocale);
	const copy = businessCardCopy[lang];
	const href = businessCardHref(lang);
	return renderTemplate`${renderComponent($$result, "ProjectCard", $$ProjectCard, {
		"title": copy.title,
		"src": mediaSrc(BUSINESS_CARD_PREVIEW),
		"alt": copy.previewAlt,
		"width": DEMO_PREVIEW.width,
		"height": DEMO_PREVIEW.height,
		"origin": copy.eyebrow,
		"kind": copy.kind,
		"text": copy.text,
		"labels": lang === "de" ? ["QR-Code", "Kontakt speichern"] : ["QR code", "Save contact"]
	}, { "actions": ($$result) => renderTemplate`${renderComponent($$result, "CardActions", $$CardActions, {
		"slot": "actions",
		"lang": lang,
		"service": serviceLink,
		"cta": detail ?? {
			href,
			label: copy.cta,
			detail: copy.title
		}
	})}` })}`;
}, "/src/components/ui/BusinessCardTile.astro", void 0);
// src/components/ui/DemoCard.astro
createAstro("https://tracht-digital.de");
var $$DemoCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DemoCard;
	const { demo, lang, serviceLink = null, detail = null } = Astro.props;
	const ui = demoUi[lang];
	const { definition, favicon, preview, previewWidth, previewHeight } = demo;
	const { title, description, url, textLang } = demoTextFor(demo, lang);
	const contentLang = textLang && textLang.split("-")[0] !== lang ? textLang : void 0;
	const previewAlt = lang === "de" ? `Startseite der Demo-Webseite ${title}` : `Home page of the demo website ${title}`;
	const kind = DEMO_KINDS[definition.kind][lang];
	const origin = DEMO_ORIGINS[definition.origin][lang];
	return renderTemplate`${renderComponent($$result, "ProjectCard", $$ProjectCard, {
		"title": title,
		"src": mediaSrc(preview),
		"srcset": srcsetFor(preview, PREVIEW_VARIANT_WIDTHS, previewWidth, mediaSrc),
		"alt": previewAlt,
		"width": previewWidth,
		"height": previewHeight,
		"origin": origin,
		"kind": kind,
		"text": description,
		"contentLang": contentLang,
		"labels": definition.labels[lang],
		"data-astro-cid-ug7wgawq": true
	}, {
		"before-title": ($$result) => renderTemplate`${favicon && renderTemplate`${maybeRenderHead($$result)}<img class="demo-card__favicon"${addAttribute(mediaSrc(favicon), "src")}${addAttribute(lang === "de" ? `Favicon von ${title}` : `${title} favicon`, "alt")} aria-hidden="true" width="20" height="20" loading="lazy" decoding="async" data-astro-cid-ug7wgawq>`}`,
		"actions": ($$result) => renderTemplate`${renderComponent($$result, "CardActions", $$CardActions, {
			"slot": "actions",
			"lang": lang,
			"service": serviceLink,
			"cta": detail ?? {
				href: url,
				label: ui.visit,
				external: true,
				hreflang: textLang ?? void 0,
				detail: title
			},
			"data-astro-cid-ug7wgawq": true
		})}`
	})}`;
}, "/src/components/ui/DemoCard.astro", void 0);
export { $$BusinessCardTile as n, $$ProjectCard as r, $$DemoCard as t };
