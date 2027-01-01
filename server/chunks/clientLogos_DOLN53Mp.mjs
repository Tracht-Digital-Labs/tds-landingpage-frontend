import "./connection_BwUzuF1C.mjs";
import "./siteKey_C-hXK7rn.mjs";
import { n as fetchBlocks } from "./cms_9slWsxNn.mjs";
// src/lib/clientLogos.ts
/** Media keys are 24 lowercase hex characters, minted by the CMS on upload. */
var MEDIA_KEY = /^[a-f0-9]{24}$/;
var logoBandCopy = {
	de: { label: "Kunden, für die ich gearbeitet habe" },
	en: { label: "Clients I have worked for" }
};
var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
/** Which images exist, with their sniffed type. `{}` on any failure or in demo mode. */
async function fetchMediaIndex() {
	return {};
}
/**
* The band a raw `client_logos` block describes: every entry with a name and
* an image that exists, in the editor's order. A missing or empty label keeps
* the local one.
*/
function parseLogoBand(block, media, lang) {
	const value = isRecord(block) ? block : {};
	return {
		label: typeof value.label === "string" && value.label.trim() !== "" ? value.label.trim() : logoBandCopy[lang].label,
		logos: (Array.isArray(value.items) ? value.items : []).flatMap((item) => {
			if (!isRecord(item) || typeof item.name !== "string" || typeof item.image !== "string") return [];
			const name = item.name.trim();
			if (name === "" || !MEDIA_KEY.test(item.image) || !(item.image in media)) return [];
			return [{
				key: item.image,
				name,
				src: `/media/${item.image}`
			}];
		})
	};
}
/**
* The band for a language. The English block is an auto-translation of the
* German one; until it exists the German logos stand, since a logo does not
* change with the language.
*/
async function logoBandFor(lang) {
	const [blocks, media] = await Promise.all([fetchBlocks(lang), fetchMediaIndex()]);
	const own = parseLogoBand(blocks.client_logos, media, lang);
	if (own.logos.length > 0 || lang === "de") return own;
	return {
		...parseLogoBand((await fetchBlocks("de")).client_logos, media, lang),
		label: own.label
	};
}
export { fetchMediaIndex as n, logoBandFor as r, MEDIA_KEY as t };
