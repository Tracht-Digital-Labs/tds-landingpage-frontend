import { i as contentApiBase } from "./connection_BwUzuF1C.mjs";
import { a as memoisedOr, n as readContentJson } from "./siteKey_C-hXK7rn.mjs";
// src/lib/copyRules.ts
/**
* Words the site never says (decided 2026-09-21): "echt" and "wirklich", in any
* inflection. A claim that something is REAL or TRULY so is the one claim a
* visitor cannot check.
*
* Enforced in three places, one per way a word can reach a page:
* - committed copy: `bannedWords.test.ts`;
* - panel overrides: `cms.ts` refuses a string that contains one and keeps the
*   committed default, so a block saved before the rule cannot bring it back;
* - everything rendered: `npm run audit:seo`.
*
* No imports — `cms.ts` sits at the bottom of the module graph.
*/
var BANNED_WORDS = /\b(echt|wirklich)[a-zäöüß]*/i;
function hasBannedWord(text) {
	return BANNED_WORDS.test(text);
}
// src/lib/cms.ts
/** JSON object, excluding arrays and `null`. */
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
/**
* Validate an appended list item for which no committed value exists.
*
* An existing item can safely inherit a missing or invalid field from the
* item at the same index in `fallback`. An appended item cannot: inventing
* `0` for a malformed price or `""` for a missing title would publish data
* that exists in neither source. Scalars are therefore required and valid;
* list fields may be omitted and become an empty list (the structured CMS
* deliberately omits service tags, while the renderer safely accepts `[]`).
*/
function validateNewListItem(schema, candidate) {
	if (typeof schema === "string") return typeof candidate === "string" && candidate.trim() !== "" && !hasBannedWord(candidate) ? {
		value: candidate,
		valid: true
	} : {
		value: schema,
		valid: false
	};
	if (typeof schema === "number") return typeof candidate === "number" && Number.isFinite(candidate) ? {
		value: candidate,
		valid: true
	} : {
		value: schema,
		valid: false
	};
	if (typeof schema === "boolean") return typeof candidate === "boolean" ? {
		value: candidate,
		valid: true
	} : {
		value: schema,
		valid: false
	};
	if (Array.isArray(schema)) {
		if (!Array.isArray(candidate)) return {
			value: schema,
			valid: false
		};
		if (candidate.length === 0) return {
			value: [],
			valid: true
		};
		if (schema.length === 0) return {
			value: schema,
			valid: false
		};
		const items = [];
		for (const candidateItem of candidate) {
			const item = validateNewListItem(schema[0], candidateItem);
			if (!item.valid) return {
				value: schema,
				valid: false
			};
			items.push(item.value);
		}
		return {
			value: items,
			valid: true
		};
	}
	if (isRecord(schema)) {
		if (!isRecord(candidate)) return {
			value: schema,
			valid: false
		};
		const value = {};
		const keys = Object.keys(schema);
		if (keys.length === 0) return {
			value: schema,
			valid: false
		};
		for (const key of keys) {
			if (!Object.prototype.hasOwnProperty.call(candidate, key)) {
				if (Array.isArray(schema[key])) {
					value[key] = [];
					continue;
				}
				return {
					value: schema,
					valid: false
				};
			}
			const child = validateNewListItem(schema[key], candidate[key]);
			if (!child.valid) return {
				value: schema,
				valid: false
			};
			value[key] = child.value;
		}
		return {
			value,
			valid: true
		};
	}
	return {
		value: schema,
		valid: false
	};
}
/**
* Validate one CMS value against its local fallback and merge recursively.
*
* The fallback doubles as the runtime schema: strings stay strings, arrays
* stay arrays and object keys not known locally never reach a component.
* Empty strings/lists mean "no override" because the editor starts a missing
* block at `{}`; letting an untouched empty control win would silently erase
* the baked copy.
*/
function mergeCmsValue(fallback, candidate) {
	if (typeof fallback === "string") return typeof candidate === "string" && candidate.trim() !== "" && !hasBannedWord(candidate) ? {
		value: candidate,
		applied: true
	} : {
		value: fallback,
		applied: false
	};
	if (typeof fallback === "number") return typeof candidate === "number" && Number.isFinite(candidate) ? {
		value: candidate,
		applied: true
	} : {
		value: fallback,
		applied: false
	};
	if (typeof fallback === "boolean") return typeof candidate === "boolean" ? {
		value: candidate,
		applied: true
	} : {
		value: fallback,
		applied: false
	};
	if (Array.isArray(fallback)) {
		if (!Array.isArray(candidate) || candidate.length === 0) return {
			value: fallback,
			applied: false
		};
		if (fallback.length === 0) return {
			value: fallback,
			applied: false
		};
		const merged = [];
		for (let index = 0; index < candidate.length; index += 1) {
			if (index >= fallback.length) {
				const item = validateNewListItem(fallback[0], candidate[index]);
				if (!item.valid) return {
					value: fallback,
					applied: false
				};
				merged.push(item.value);
				continue;
			}
			const item = mergeCmsValue(fallback[index], candidate[index]);
			if (!item.applied) return {
				value: fallback,
				applied: false
			};
			merged.push(item.value);
		}
		return {
			value: merged,
			applied: true
		};
	}
	if (isRecord(fallback)) {
		if (!isRecord(candidate)) return {
			value: fallback,
			applied: false
		};
		let merged = fallback;
		let applied = false;
		for (const key of Object.keys(fallback)) {
			if (!Object.prototype.hasOwnProperty.call(candidate, key)) continue;
			const child = mergeCmsValue(fallback[key], candidate[key]);
			if (!child.applied) continue;
			if (!applied) merged = { ...fallback };
			merged[key] = child.value;
			applied = true;
		}
		return {
			value: merged,
			applied
		};
	}
	return {
		value: fallback,
		applied: false
	};
}
/**
* Fetch every saved content block for a language, memoised so the dozen
* section components rendering one page share a single request. Returns `{}`
* on any failure or in demo mode.
*
* **The memo is generation-scoped, not module-scoped.** A plain module-level
* `Map` was right while this site was a static build — one process, one fetch
* per language, then exit. Under SSR the same `Map` lives as long as the
* server does, so the site would answer with the blocks it read at boot
* forever, and a cache rebuild would faithfully re-render that stale content
* and report success. `contentCache.invalidate()` runs before any render a
* rebuild performs; see `src/lib/cache.ts`.
*/
async function fetchBlocks(lang) {
	return memoisedOr(`landing:${lang}`, async () => {
		const url = new URL(`${contentApiBase()}/landing`);
		url.searchParams.set("lang", lang);
		return (await readContentJson(url)).blocks ?? {};
	}, {}, `content blocks (${lang})`);
}
/**
* Resolve one section's content: validated API fields merged over the baked
* default. A block is deliberately allowed to be partial: the Website-CMS
* creates a missing block from `{}`, so its first save contains only controls
* the editor actually touched.
*/
async function cmsFor(section, lang, fallback) {
	const block = (await fetchBlocks(lang))[section];
	if (!isRecord(block)) return fallback;
	return mergeCmsValue(fallback, block).value;
}
export { fetchBlocks as n, cmsFor as t };
