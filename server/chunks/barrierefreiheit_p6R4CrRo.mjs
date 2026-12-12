import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { N as renderTemplate, P as maybeRenderHead, T as renderComponent, z as unescapeHTML } from "./sequence_DmdALRSD.mjs";
import { t as createComponent } from "./astro-component_CluC0iPz.mjs";
import "./compiler_Dgq1DWMZ.mjs";
import { t as $$Layout } from "./Layout_D-NURwky.mjs";
import { t as renderMarkdown } from "./markdown_COI04FCd.mjs";
import { m as cmsFor } from "./sitemapSections_DiQcBduq.mjs";
// src/pages/legal/barrierefreiheit.astro
var barrierefreiheit_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Barrierefreiheit,
	file: () => $$file,
	url: () => $$url
});
var $$Barrierefreiheit = createComponent(async ($$result, $$props, $$slots) => {
	const edited = await cmsFor("legal_barrierefreiheit", "de", { markdown: "" });
	const html = edited.markdown.trim() === "" ? null : renderMarkdown(edited.markdown);
	const sites = [
		"tracht-digital.de",
		"blog.tracht-digital.de",
		"tools.tracht-digital.de",
		"freelance.tracht-digital.de",
		"die Anmeldeseiten unter auth.tracht-digital.de"
	];
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {
		"title": "Barrierefreiheit | Tracht Digital Solutions",
		"description": "Erklärung zur Barrierefreiheit der Websites von Tracht Digital Solutions: Stand der Umsetzung, bekannte Einschränkungen und Kontakt für Hinweise.",
		"noindex": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main id="main" class="min-h-screen bg-[var(--color-paper)]"><div class="max-w-3xl mx-auto px-6 md:px-8 py-24"><a href="/" class="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors mb-12 block">← Zurück</a><h1 class="text-4xl md:text-5xl font-[var(--font-display)] font-medium text-[var(--color-black)] mb-12">Erklärung zur Barrierefreiheit</h1>${html ? renderTemplate`<div class="tds-prose">${unescapeHTML(html)}</div>` : renderTemplate`<div class="max-w-none space-y-8 text-[var(--color-black)]"><section><h2 class="text-xl font-[var(--font-display)] font-medium mb-3">Geltungsbereich</h2><p class="text-[var(--color-muted)] leading-relaxed">Diese Erklärung gilt für folgende Websites von Tracht Digital Solutions:</p><ul class="list-disc pl-6 mt-2 text-[var(--color-muted)] leading-relaxed">${sites.map((site) => renderTemplate`<li>${site}</li>`)}</ul><p class="text-[var(--color-muted)] leading-relaxed mt-3">Der Shop unter shop.tracht-digital.de hat eine eigene Erklärung.</p></section><section><h2 class="text-xl font-[var(--font-display)] font-medium mb-3">Stand der Vereinbarkeit</h2><p class="text-[var(--color-muted)] leading-relaxed">Maßstab sind die Web Content Accessibility Guidelines (WCAG) 2.2 auf Stufe AA. Die Websites sind mit diesen Anforderungen <strong class="text-[var(--color-black)]">teilweise vereinbar</strong>. Die bekannten Einschränkungen stehen im nächsten Abschnitt.</p></section><section><h2 class="text-xl font-[var(--font-display)] font-medium mb-3">Bekannte Einschränkungen</h2><ul class="list-disc pl-6 text-[var(--color-muted)] leading-relaxed space-y-2"><li>Eine vollständige Prüfung mit Screenreadern und reiner Tastaturbedienung steht noch aus. Bisher wurde automatisiert geprüft (siehe unten).</li><li>Die Allgemeinen Geschäftsbedingungen als PDF sind nicht auf barrierefreie PDF-Struktur geprüft. Derselbe Text steht als HTML-Seite unter /legal/agb.</li><li>Bilder in Blogartikeln erhalten ihre Alternativtexte redaktionell. Ältere Artikel können Bilder ohne beschreibenden Text enthalten.</li><li>Einige Werkzeuge auf tools.tracht-digital.de erzeugen Ergebnisse als Bild oder PDF (etwa QR-Codes, umgewandelte PDF-Seiten oder Texterkennung). Diese Ergebnisdateien sind selbst nicht barrierefrei aufbereitet.</li></ul></section><section><h2 class="text-xl font-[var(--font-display)] font-medium mb-3">Erstellung dieser Erklärung</h2><p class="text-[var(--color-muted)] leading-relaxed">Die Erklärung beruht auf einer Selbstbewertung vom 9. Dezember 2026. Geprüft wurde mit dem Prüfwerkzeug axe-core gegen WCAG 2.2 AA, im hellen und dunklen Farbschema und in Desktop- und Smartphone-Breite. Die gefundenen Mängel wurden behoben. Die Bedienung von Dialogen, Formularfehlern und Fokusführung ist zusätzlich durch automatisierte Tests abgesichert.</p><p class="text-[var(--color-muted)] leading-relaxed mt-3">Stand: 9. Dezember 2026</p></section><section><h2 class="text-xl font-[var(--font-display)] font-medium mb-3">Barrieren melden</h2><p class="text-[var(--color-muted)] leading-relaxed">Wenn Ihnen eine Barriere auffällt oder Sie Inhalte in einer anderen Form benötigen, schreiben Sie bitte an${" "}<a href="mailto:kontakt@tracht-digital.de" class="text-[var(--color-accent)] underline underline-offset-2">kontakt@tracht-digital.de</a>${" "}oder rufen Sie an unter +49 4151 8788264. Sie bekommen in der Regel innerhalb von zwei Wochen eine Antwort.</p></section><section><h2 class="text-xl font-[var(--font-display)] font-medium mb-3">Marktüberwachung</h2><p class="text-[var(--color-muted)] leading-relaxed">Zuständig für die Überwachung nach dem Barrierefreiheitsstärkungsgesetz ist die Marktüberwachungsstelle der Länder für die Barrierefreiheit von Produkten und Dienstleistungen (MLBF) in Magdeburg:${" "}<a href="https://www.mlbf-barrierefrei.de" class="text-[var(--color-accent)] underline underline-offset-2">www.mlbf-barrierefrei.de</a></p></section></div>`}</div></main>` })}`;
}, "/src/pages/legal/barrierefreiheit.astro", void 0);
var $$file = "/home/runner/work/tds-landingpage-frontend/tds-landingpage-frontend/src/pages/legal/barrierefreiheit.astro";
var $$url = "/legal/barrierefreiheit";
// \0virtual:astro:page:src/pages/legal/barrierefreiheit@_@astro
var page = () => barrierefreiheit_exports;
export { page };
