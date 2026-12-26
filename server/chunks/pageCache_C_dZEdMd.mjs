import { h as resolveCacheDirs, i as contentCache, m as pageCache, p as forLanguages } from "./siteKey_C-hXK7rn.mjs";
import { B as platformHref, C as PROJECTS_SLUG, Et as REGION_SLUG, N as useCaseDefinitions, P as useCaseHref, U as NETWORK_SLUG, Y as FAQ_PAGE_SLUG, Z as faqPageHref, f as serviceDefinitions, i as SITEMAP_PATHS, k as projectsHref, nt as CREDENTIALS_SLUG, p as serviceHref, t as SITEMAP_PAGE_SLUG, vt as BUSINESS_CARD_SLUG, z as platformDefinitions } from "./siteMapPage_CkFtlGxo.mjs";
import { r as connection } from "./connection_BwUzuF1C.mjs";
// src/lib/cache.ts
/**
* This site's half of the page cache: which pages a content change dates.
*
* The memo a rebuild throws away lives in `contentCache.ts` and is re-exported
* here, so a content fetch never has to import this route table.
*
* The API sends *what changed* (`{type:"block", id:"hero", lang:"de"}`); this
* file answers *which of my pages that is*. Keeping the answer here rather
* than in the API is deliberate — see the note in
* `@tracht-digital-labs/tds-shared/cache`.
*/
/** CMS blocks that are a whole German legal page, `/legal/<id minus "legal_">`. */
var LEGAL_TEXT_BLOCKS = /* @__PURE__ */ new Set([
	"legal_impressum",
	"legal_datenschutz",
	"legal_barrierefreiheit"
]);
/**
* Every page that shows editable landing content, per language.
*
* The business card is deliberately NOT in here. It used to be, because it
* rendered the CMS-driven site footer like every other page; since it became a
* standalone page (`BusinessCardPage.astro`) it renders no CMS block at all —
* every value on it comes from `siteConfig` and from committed copy, so a
* block save cannot date it. It stays in `alwaysPaths` below, so a full
* rebuild still renders it.
*
* `/preise` and `/en/preise` are not in here either. Since 2026-09 the prices
* are a section of the home page and both addresses answer with a 301; a
* redirect is never stored, so listing them dated nothing and made every
* rebuild render two responses only to throw them away.
*/
function contentPages(lang) {
	return [
		...homePages(lang),
		...serviceDefinitions.map((service) => serviceHref(service, lang)),
		...platformDefinitions.map((platform) => platformHref(platform, lang)),
		...useCaseDefinitions.map((useCase) => useCaseHref(useCase, lang)),
		faqPageHref(lang),
		projectsHref(lang),
		SITEMAP_PAGE_SLUG[lang]
	];
}
function homePages(lang) {
	return [lang === "de" ? "/" : "/en/"];
}
/** Where a legal document is published, per key and language. */
function legalPages(key, lang) {
	const prefix = lang === "de" ? "" : "/en";
	return [`${prefix}/legal/${key}`, `${prefix}/legal/${key}.pdf`];
}
/**
* The route table, as the cache sees it.
*
* Unlisted event types are reported back to the caller rather than ignored —
* a `tool` event legitimately reaches this site and dates nothing here, but a
* *typo* in an event type would otherwise be a silent no-op.
*/
var cacheEvents = {
	/** A landing content block was saved or deleted. */
	block: (event) => {
		const id = event.id;
		if (id !== void 0 && LEGAL_TEXT_BLOCKS.has(id)) {
			const slug = id.replace("legal_", "");
			return forLanguages(event, (lang) => lang === "de" ? [`/legal/${slug}`] : []);
		}
		return forLanguages(event, contentPages);
	},
	/** A legal PDF was uploaded, replaced or removed. */
	legal: (event) => forLanguages(event, (lang) => legalPages(event.id ?? "agb", lang)),
	/**
	* A CMS image was deleted (2026-12-22). Images appear only in the home
	* page's logo band, which shows an entry only while its image exists.
	*/
	media: (event) => forLanguages(event, homePages),
	/**
	* A blog post changed.
	*
	* This is not the blog — but the home page's Journal section
	* read `/content/blog` at render time, so a published post changes this site
	* too. Missing that is how the marketing page ends up advertising last
	* month's articles.
	*/
	post: (event) => forLanguages(event, homePages),
	/**
	* The sitemap exclusion list changed.
	*
	* The widest event this site has, and it has to be. The list moves TWO
	* things: the sitemap, and the `robots` meta of every page that entered or
	* left it. Rebuilding only the sitemap would leave the excluded page itself
	* serving its old, indexable head out of cache — the omission visible in the
	* XML, the `noindex` nowhere, and nothing red.
	*
	* A pattern may be a prefix, so which pages it covers is not knowable from
	* the event. `contentPages` is the whole indexable inventory, which is
	* exactly the set a new `noindex` might have to reach.
	*/
	sitemap: (event) => forLanguages(event, (lang) => [...contentPages(lang), ...SITEMAP_PATHS])
};
/**
* Pages a "rebuild everything" must include even when nothing is cached yet.
*
* The cache can only enumerate what it already holds, so without this a
* rebuild on a cold cache would report success having rendered nothing.
*
* The sitemap is in the list now that it renders on demand: it used to be
* prerendered, so there was nothing to invalidate, and the panel's exclusion
* list is exactly the thing that made that untrue.
*
* Redirects (`/preise`, `/kontakt` and their English twins) never belong here:
* the cache stores only complete 200 responses.
*/
var alwaysPaths = [
	"/",
	"/en/",
	...serviceDefinitions.flatMap((service) => [serviceHref(service, "de"), serviceHref(service, "en")]),
	...platformDefinitions.flatMap((platform) => [platformHref(platform, "de"), platformHref(platform, "en")]),
	...useCaseDefinitions.flatMap((useCase) => [useCaseHref(useCase, "de"), useCaseHref(useCase, "en")]),
	BUSINESS_CARD_SLUG.de,
	BUSINESS_CARD_SLUG.en,
	CREDENTIALS_SLUG.de,
	CREDENTIALS_SLUG.en,
	PROJECTS_SLUG.de,
	PROJECTS_SLUG.en,
	"/bildrechte",
	"/en/image-rights",
	FAQ_PAGE_SLUG.de,
	FAQ_PAGE_SLUG.en,
	REGION_SLUG.de,
	REGION_SLUG.en,
	NETWORK_SLUG.de,
	NETWORK_SLUG.en,
	SITEMAP_PAGE_SLUG.de,
	SITEMAP_PAGE_SLUG.en,
	...SITEMAP_PATHS
];
// src/lib/pageCache.ts
/**
* The one page-cache instance this site uses.
*
* Both halves must share it — the middleware that stores renders and the
* control endpoint that triggers them read the same store, the same token and
* the same event map. Two instances would each work in isolation and disagree
* about everything that matters.
*/
var siteCache = pageCache({
	...resolveCacheDirs({ logger: (m) => console.warn(`[tds-landingpage] ${m}`) }),
	events: cacheEvents,
	alwaysPaths,
	origin: "https://tracht-digital.de",
	tokenProvider: () => connection.cacheToken(),
	onInvalidate: () => contentCache.invalidate(),
	logger: (message) => console.warn(`[tds-landingpage] ${message}`)
});
export { siteCache as t };
