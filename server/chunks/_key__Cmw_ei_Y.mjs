import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as contentApiBase } from "./connection_BwUzuF1C.mjs";
import { n as fetchMediaIndex, t as MEDIA_KEY } from "./clientLogos_CJLhWka0.mjs";
import { r as siteKeyHeaders, t as assertKeyAccepted } from "./siteKey_C-hXK7rn.mjs";
// src/pages/media/[key].ts
var _key__exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
/**
* An image uploaded in the Website-CMS → `/media/{key}` (2026-12-22, the logo
* band). The visitor's browser never calls the API: the API's media routes sit
* behind this site's key, so this server fetches the bytes and passes them on.
*
* Only a key the media index lists is fetched, and the type served is the one
* the CMS sniffed from the bytes, never what the response claims. An SVG can
* carry script; served with `nosniff` and a sandboxing CSP it runs nothing,
* even when opened on its own.
*
* A key always names the same bytes (the CMS mints a new key per upload), so
* the browser may keep the image for good. The page cache does not store this
* route (`src/middleware.ts`): a stored copy would lose these headers, and a
* deleted logo would stay reachable.
*/
var IMAGE_HEADERS = {
	"X-Content-Type-Options": "nosniff",
	"Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
	"Cache-Control": "public, max-age=31536000, immutable",
	"X-Robots-Tag": "noindex"
};
var notFound = () => new Response("Not found", {
	status: 404,
	headers: { "Cache-Control": "no-store" }
});
var GET = async ({ params }) => {
	const key = params.key ?? "";
	if (!MEDIA_KEY.test(key)) return notFound();
	const entry = (await fetchMediaIndex())[key];
	if (entry === void 0) return notFound();
	try {
		const url = new URL(`${contentApiBase()}/media/${key}`);
		const res = await fetch(url, {
			headers: siteKeyHeaders(),
			signal: AbortSignal.timeout(1e4)
		});
		assertKeyAccepted(res, url);
		if (!res.ok) return notFound();
		return new Response(new Uint8Array(await res.arrayBuffer()), { headers: {
			...IMAGE_HEADERS,
			"Content-Type": entry.mime
		} });
	} catch (err) {
		console.warn(`[tds-landingpage] media ${key} fetch failed:`, err);
		return notFound();
	}
};
// \0virtual:astro:page:src/pages/media/[key]@_@ts
var page = () => _key__exports;
export { page };
