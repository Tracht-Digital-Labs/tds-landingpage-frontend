import { N as renderTemplate, P as maybeRenderHead, R as addAttribute, T as renderComponent } from "./sequence_xhmhtB2d.mjs";
import { t as createComponent } from "./astro-component_BPXHrlFW.mjs";
import { t as createAstro } from "./compiler_DZskg6vx.mjs";
import { l as runtimeSetting, m as localizePath, t as $$Layout } from "./Layout_BV-HPKjE.mjs";
import { l as $$Header, t as $$Footer } from "./Footer_Ysnb-P2F.mjs";
import { t as $$FaqAccordion } from "./FaqAccordion_9H4ZSh8j.mjs";
import { t as $$DetailMeta } from "./DetailMeta_K0lBtnVX.mjs";
import { useState } from "react";
import { B as normalizeLink, I as NETWORK_UPDATED_AT, L as getNetworkCopy, P as LIMITS, R as isWebLink, z as networkHref } from "./sitemapSections_uYDM-YhU.mjs";
import { jsx, jsxs } from "react/jsx-runtime";
import { t as headingText } from "./heading_BXIDnTl1.mjs";
import { i as faqPageSchema, l as webPageNode, n as asGraph, r as breadcrumbNode } from "./jsonld_uMIaeO9e.mjs";
import { t as absolute } from "./sitemap_Dqy9GZNx.mjs";
// src/components/islands/FreelancerPoolForm.tsx
var DEFAULT_API_BASE = "https://api.tracht-digital.de";
var WORK_MODES = [
	"remote",
	"onsite",
	"both"
];
var FIELD_ORDER = [
	"name",
	"email",
	"phone",
	"skills",
	"work_mode",
	"links",
	"consent"
];
var PHONE = /^[0-9+()/ .-]{5,50}$/;
var isField = (key) => FIELD_ORDER.includes(key);
/** The control a field error belongs to, for focus. */
var controlId = (field) => field === "links" ? "pool-links-0" : `pool-${field}`;
var errorId = (field) => `pool-${field}-error`;
/**
* The freelancer network sign-up. Posts JSON to `POST /freelancer-pool` on
* the API host (CORS, like the contact form). The client checks the same rules
* as the API, shows every problem at its field and moves focus to the first;
* the API stays the authority and answers with the first invalid field.
*/
function FreelancerPoolForm({ lang, copy }) {
	const t = copy.form;
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [location, setLocation] = useState("");
	const [workMode, setWorkMode] = useState("");
	const [skills, setSkills] = useState("");
	const [links, setLinks] = useState([""]);
	const [message, setMessage] = useState("");
	const [consent, setConsent] = useState(false);
	const [website, setWebsite] = useState("");
	const [tried, setTried] = useState(false);
	const [serverError, setServerError] = useState(null);
	const [state, setState] = useState("idle");
	const filledLinks = links.map(normalizeLink).filter(Boolean);
	const problems = () => {
		const out = [];
		if (name.trim().length < 2) out.push("name");
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) out.push("email");
		if (phone.trim() !== "" && !PHONE.test(phone.trim())) out.push("phone");
		if (skills.trim().length < 2) out.push("skills");
		if (filledLinks.some((l) => !isWebLink(l))) out.push("links");
		if (!consent) out.push("consent");
		return out;
	};
	const shown = new Set(tried ? problems() : []);
	if (isField(serverError)) shown.add(serverError);
	const generalError = serverError && !isField(serverError) ? serverError : null;
	const a11y = (field) => shown.has(field) ? {
		"aria-invalid": true,
		"aria-describedby": errorId(field)
	} : {};
	const error = (field) => shown.has(field) ? copy.errors[field] : null;
	const clearServer = (field) => {
		if (serverError === field) setServerError(null);
	};
	const submit = async (event) => {
		event.preventDefault();
		setTried(true);
		setServerError(null);
		const found = problems();
		if (found.length > 0) {
			document.getElementById(controlId(FIELD_ORDER.find((f) => found.includes(f))))?.focus();
			return;
		}
		setLinks(links.map(normalizeLink));
		setState("submitting");
		let failure = "network";
		try {
			const base = (await runtimeSetting("apiBase", DEFAULT_API_BASE)).replace(/\/+$/, "");
			const res = await fetch(`${base}/freelancer-pool`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: name.trim(),
					email: email.trim(),
					phone: phone.trim(),
					location: location.trim(),
					work_mode: workMode,
					skills: skills.trim(),
					links: filledLinks,
					message: message.trim(),
					lang,
					consent: true,
					website
				}),
				signal: AbortSignal.timeout(2e4)
			});
			if (res.ok) {
				setState("success");
				return;
			}
			const body = await res.json().catch(() => ({}));
			if (res.status === 429) failure = "rate";
			else if (body.field && body.field in copy.errors) failure = body.field;
		} catch {}
		setServerError(failure);
		setState("idle");
		if (isField(failure)) document.getElementById(controlId(failure))?.focus();
	};
	if (state === "success") return /* @__PURE__ */ jsxs("div", {
		className: "pool-success",
		role: "status",
		children: [/* @__PURE__ */ jsx("p", {
			className: "pool-success__title",
			children: copy.success.title
		}), /* @__PURE__ */ jsx("p", { children: copy.success.text })]
	});
	return /* @__PURE__ */ jsxs("form", {
		className: "pool-form",
		noValidate: true,
		onSubmit: (e) => void submit(e),
		children: [
			/* @__PURE__ */ jsxs("fieldset", {
				className: "pool-form__group",
				children: [/* @__PURE__ */ jsx("legend", {
					className: "pool-form__legend",
					children: t.contactLegend
				}), /* @__PURE__ */ jsxs("div", {
					className: "pool-form__pair",
					children: [
						/* @__PURE__ */ jsx(Field, {
							id: "pool-name",
							label: t.name,
							error: error("name"),
							children: /* @__PURE__ */ jsx("input", {
								id: "pool-name",
								className: "field-boxed",
								autoComplete: "name",
								"aria-required": "true",
								enterKeyHint: "next",
								value: name,
								...a11y("name"),
								onChange: (e) => {
									setName(e.target.value);
									clearServer("name");
								}
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							id: "pool-email",
							label: t.email,
							error: error("email"),
							children: /* @__PURE__ */ jsx("input", {
								id: "pool-email",
								className: "field-boxed",
								type: "email",
								inputMode: "email",
								autoComplete: "email",
								spellCheck: false,
								"aria-required": "true",
								enterKeyHint: "next",
								value: email,
								...a11y("email"),
								onChange: (e) => {
									setEmail(e.target.value);
									clearServer("email");
								}
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							id: "pool-phone",
							label: t.phone,
							optional: t.optional,
							error: error("phone"),
							children: /* @__PURE__ */ jsx("input", {
								id: "pool-phone",
								className: "field-boxed",
								type: "tel",
								inputMode: "tel",
								autoComplete: "tel",
								enterKeyHint: "next",
								value: phone,
								...a11y("phone"),
								onChange: (e) => {
									setPhone(e.target.value);
									clearServer("phone");
								}
							})
						}),
						/* @__PURE__ */ jsx(Field, {
							id: "pool-location",
							label: t.location,
							optional: t.optional,
							children: /* @__PURE__ */ jsx("input", {
								id: "pool-location",
								className: "field-boxed",
								autoComplete: "address-level2",
								placeholder: t.locationHint,
								enterKeyHint: "next",
								value: location,
								onChange: (e) => setLocation(e.target.value)
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ jsxs("fieldset", {
				className: "pool-form__group",
				children: [
					/* @__PURE__ */ jsx("legend", {
						className: "pool-form__legend",
						children: t.profileLegend
					}),
					/* @__PURE__ */ jsx(Field, {
						id: "pool-skills",
						label: t.skills,
						hint: t.skillsHint,
						error: error("skills"),
						children: /* @__PURE__ */ jsx("textarea", {
							id: "pool-skills",
							className: "field-boxed",
							rows: 3,
							"aria-required": "true",
							maxLength: LIMITS.skills,
							value: skills,
							...shown.has("skills") ? a11y("skills") : { "aria-describedby": "pool-skills-hint" },
							onChange: (e) => {
								setSkills(e.target.value);
								clearServer("skills");
							}
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "pool-form__row",
						children: [
							/* @__PURE__ */ jsxs("span", {
								id: "pool-work_mode-label",
								className: "pool-form__label",
								children: [
									t.workMode,
									" ",
									/* @__PURE__ */ jsxs("span", {
										className: "pool-form__optional",
										children: [
											"(",
											t.optional,
											")"
										]
									})
								]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "pool-choices",
								role: "radiogroup",
								"aria-labelledby": "pool-work_mode-label",
								...a11y("work_mode"),
								children: WORK_MODES.map((mode, index) => /* @__PURE__ */ jsxs("label", {
									className: "pool-choice",
									children: [/* @__PURE__ */ jsx("input", {
										type: "radio",
										name: "work_mode",
										value: mode,
										checked: workMode === mode,
										id: index === 0 ? "pool-work_mode" : void 0,
										onChange: () => {
											setWorkMode(mode);
											clearServer("work_mode");
										}
									}), /* @__PURE__ */ jsx("span", { children: t.workModes[mode] })]
								}, mode))
							}),
							/* @__PURE__ */ jsx(FieldError, {
								field: "work_mode",
								text: error("work_mode")
							})
						]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "pool-form__row",
						children: [
							/* @__PURE__ */ jsxs("span", {
								id: "pool-links-label",
								className: "pool-form__label",
								children: [
									t.links,
									" ",
									/* @__PURE__ */ jsxs("span", {
										className: "pool-form__optional",
										children: [
											"(",
											t.optional,
											")"
										]
									})
								]
							}),
							/* @__PURE__ */ jsx("p", {
								id: "pool-links-hint",
								className: "pool-form__hint",
								children: t.linksHint
							}),
							/* @__PURE__ */ jsx("ul", {
								className: "pool-links",
								"aria-labelledby": "pool-links-label",
								children: links.map((value, index) => /* @__PURE__ */ jsxs("li", {
									className: "pool-links__item",
									children: [/* @__PURE__ */ jsx("input", {
										id: `pool-links-${index}`,
										className: "field-boxed",
										type: "url",
										inputMode: "url",
										autoComplete: "url",
										spellCheck: false,
										placeholder: index === 0 ? "linkedin.com/in/…" : "github.com/…",
										"aria-label": `${t.links} ${index + 1}`,
										value,
										...shown.has("links") ? a11y("links") : { "aria-describedby": "pool-links-hint" },
										onChange: (e) => {
											setLinks(links.map((l, i) => i === index ? e.target.value : l));
											clearServer("links");
										},
										onBlur: () => setLinks(links.map((l, i) => i === index ? normalizeLink(l) : l))
									}), links.length > 1 ? /* @__PURE__ */ jsx("button", {
										type: "button",
										className: "pool-links__remove",
										"aria-label": `${t.removeLink} ${index + 1}`,
										onClick: () => setLinks(links.filter((_, i) => i !== index)),
										children: /* @__PURE__ */ jsx("span", {
											"aria-hidden": "true",
											children: "×"
										})
									}) : null]
								}, index))
							}),
							links.length < LIMITS.links ? /* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "pool-links__add",
								onClick: () => {
									const next = links.length;
									setLinks([...links, ""]);
									requestAnimationFrame(() => document.getElementById(`pool-links-${next}`)?.focus());
								},
								children: [
									/* @__PURE__ */ jsx("span", {
										"aria-hidden": "true",
										children: "+"
									}),
									" ",
									t.addLink
								]
							}) : null,
							/* @__PURE__ */ jsx(FieldError, {
								field: "links",
								text: error("links")
							})
						]
					}),
					/* @__PURE__ */ jsx(Field, {
						id: "pool-message",
						label: t.message,
						optional: t.optional,
						children: /* @__PURE__ */ jsx("textarea", {
							id: "pool-message",
							className: "field-boxed",
							rows: 4,
							maxLength: LIMITS.message,
							value: message,
							onChange: (e) => setMessage(e.target.value)
						})
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "pool-form__trap",
				"aria-hidden": "true",
				children: /* @__PURE__ */ jsxs("label", { children: ["Website", /* @__PURE__ */ jsx("input", {
					tabIndex: -1,
					autoComplete: "off",
					value: website,
					onChange: (e) => setWebsite(e.target.value)
				})] })
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "pool-form__row",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "pool-form__consent",
					children: [/* @__PURE__ */ jsx("input", {
						id: "pool-consent",
						type: "checkbox",
						checked: consent,
						"aria-required": "true",
						...a11y("consent"),
						onChange: (e) => setConsent(e.target.checked)
					}), /* @__PURE__ */ jsxs("span", { children: [
						t.consent,
						" ",
						/* @__PURE__ */ jsx("a", {
							href: "/legal/datenschutz#freelancer-netzwerk",
							children: t.consentLink
						})
					] })]
				}), /* @__PURE__ */ jsx(FieldError, {
					field: "consent",
					text: error("consent")
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "pool-form__actions",
				children: [/* @__PURE__ */ jsx("button", {
					type: "submit",
					className: "btn btn-primary",
					disabled: state === "submitting",
					children: state === "submitting" ? t.submitting : t.submit
				}), generalError ? /* @__PURE__ */ jsx("p", {
					className: "pool-form__error",
					role: "alert",
					children: copy.errors[generalError]
				}) : null]
			})
		]
	});
}
function FieldError({ field, text }) {
	return text ? /* @__PURE__ */ jsx("p", {
		id: errorId(field),
		className: "pool-form__error",
		children: text
	}) : null;
}
function Field({ id, label, hint, optional, error, children }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-field-row pool-form__row",
		children: [
			/* @__PURE__ */ jsxs("label", {
				htmlFor: id,
				children: [label, optional ? /* @__PURE__ */ jsxs("span", {
					className: "pool-form__optional",
					children: [
						" (",
						optional,
						")"
					]
				}) : null]
			}),
			children,
			hint ? /* @__PURE__ */ jsx("p", {
				id: `${id}-hint`,
				className: "pool-form__hint",
				children: hint
			}) : null,
			/* @__PURE__ */ jsx(FieldError, {
				field: id.replace(/^pool-/, ""),
				text: error ?? null
			})
		]
	});
}
// src/components/FreelancerNetworkPage.astro
createAstro("https://tracht-digital.de");
var $$FreelancerNetworkPage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FreelancerNetworkPage;
	const { lang } = Astro.props;
	const ui = getNetworkCopy(lang);
	const pageDescriptions = {
		de: "Freelancer-Netzwerk für Entwickler: eintragen, Profile verlinken und bei größeren Aufträgen von Tracht Digital Solutions angefragt werden.",
		en: "Freelancer network for developers: sign up, link your profiles and be asked to join larger Tracht Digital Solutions projects."
	};
	const homeHref = localizePath("/", lang);
	const pageUrl = absolute(networkHref(lang));
	const breadcrumbId = `${pageUrl}#breadcrumb`;
	const graph = asGraph(webPageNode({
		url: pageUrl,
		name: ui.seoTitle,
		description: pageDescriptions[lang],
		lang,
		dateModified: NETWORK_UPDATED_AT,
		breadcrumbId
	}), breadcrumbNode(breadcrumbId, [{
		name: lang === "de" ? "Startseite" : "Home",
		url: absolute(homeHref)
	}, {
		name: ui.breadcrumb,
		url: pageUrl
	}]), faqPageSchema(ui.faq));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": ui.seoTitle,
		"description": pageDescriptions[lang],
		"lang": lang,
		"alternates": {
			de: networkHref("de"),
			en: networkHref("en")
		},
		"jsonLd": graph,
		"data-astro-cid-hvsvp55c": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Header", $$Header, { "data-astro-cid-hvsvp55c": true })}${maybeRenderHead($$result)}<main id="main" data-astro-cid-hvsvp55c><section class="relative pt-36 pb-12 md:pt-44 md:pb-16" aria-labelledby="network-title" data-astro-cid-hvsvp55c><div class="relative lp-container" data-astro-cid-hvsvp55c><nav${addAttribute(lang === "de" ? "Seitenpfad" : "Breadcrumb", "aria-label")} class="mb-10" data-astro-cid-hvsvp55c><a${addAttribute(homeHref, "href")} class="inline-flex items-center gap-2 text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors [@media(pointer:coarse)]:min-h-11" data-astro-cid-hvsvp55c><span aria-hidden="true" data-astro-cid-hvsvp55c>←</span>${ui.backLabel}</a></nav><div class="max-w-3xl" data-astro-cid-hvsvp55c><h1 id="network-title" class="display text-4xl sm:text-5xl md:text-6xl text-[var(--color-black)] leading-[1.04] mb-6" data-astro-cid-hvsvp55c>${headingText(ui.headline, ui.headlineAccent)}</h1><span aria-hidden="true" class="tds-brandbar mb-8" data-astro-cid-hvsvp55c></span><p class="lead text-[var(--color-ink)] mb-5" data-astro-cid-hvsvp55c>${ui.answer}</p><a class="btn btn-primary mb-8" href="#eintragen" data-track="network-jump" data-astro-cid-hvsvp55c>${ui.jumpLabel}</a>${renderComponent($$result, "DetailMeta", $$DetailMeta, {
		"lang": lang,
		"updatedAt": NETWORK_UPDATED_AT,
		"data-astro-cid-hvsvp55c": true
	})}</div></div></section><section class="pb-12 md:pb-16" aria-labelledby="network-steps" data-astro-cid-hvsvp55c><div class="lp-container network-split" data-astro-cid-hvsvp55c><h2 id="network-steps" class="display text-2xl md:text-3xl text-[var(--color-black)]" data-astro-cid-hvsvp55c>${ui.stepsTitle}</h2><ol class="network-steps" data-astro-cid-hvsvp55c>${ui.steps.map((step) => renderTemplate`<li data-astro-cid-hvsvp55c>${step}</li>`)}</ol></div></section><section id="eintragen" class="pb-12 md:pb-16" aria-labelledby="network-form" data-astro-cid-hvsvp55c><div class="lp-container network-split network-form" data-astro-cid-hvsvp55c><div class="network-form__intro" data-astro-cid-hvsvp55c><h2 id="network-form" class="display text-2xl md:text-3xl text-[var(--color-black)] mb-3" data-astro-cid-hvsvp55c>${ui.formTitle}</h2><p class="text-[var(--color-muted)] leading-relaxed" data-astro-cid-hvsvp55c>${ui.formNote}</p></div><div class="tds-card network-form__card" data-astro-cid-hvsvp55c>${renderComponent($$result, "FreelancerPoolForm", FreelancerPoolForm, {
		"client:visible": true,
		"lang": lang,
		"copy": ui,
		"data-astro-cid-hvsvp55c": true,
		"client:component-hydration": "visible",
		"client:component-path": "~/components/islands/FreelancerPoolForm",
		"client:component-export": "default"
	})}</div></div></section><section class="pb-20 md:pb-28" aria-labelledby="network-faq" data-astro-cid-hvsvp55c><div class="lp-container network-split" data-astro-cid-hvsvp55c><h2 id="network-faq" class="display text-2xl md:text-3xl text-[var(--color-black)]" data-astro-cid-hvsvp55c>${ui.faqTitle}</h2><div data-astro-cid-hvsvp55c>${renderComponent($$result, "FaqAccordion", $$FaqAccordion, {
		"items": ui.faq,
		"name": "faq-network",
		"data-astro-cid-hvsvp55c": true
	})}</div></div></section></main>${renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-hvsvp55c": true })}` })}`;
}, "/src/components/FreelancerNetworkPage.astro", void 0);
export { $$FreelancerNetworkPage as t };
