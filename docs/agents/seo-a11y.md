# Languages, SEO, AI search and accessibility

## Languages

- Every indexable German page has a real English twin with reciprocal canonical and hreflang. Preserve the locale
  when linking between home, service and pricing pages.
- The language switch (`LanguageSwitch.astro`) is one link, rendered only when `alternatePath()` finds the page's
  twin in the route inventory.

## Sitemap

- `src/lib/sitemap.ts` is the explicit route inventory (SSR routes aren't emitted at build). Add both locale paths
  together and cover them in `src/lib/sitemap.test.ts`.
- **`SITEMAP_ENTRIES` stays the full inventory; `sitemapEntries()` is what renders.** The panel maintains per-site
  exclusions (`src/lib/sitemapExclusions.ts`, from `/content/sitemap-exclusions`); an excluded page is also served
  `noindex` by `Layout.astro`. `cache.ts` derives `alwaysPaths` from the unfiltered constant.
- **An exclusion drops the pair, never one URL.** `hreflangGroup()` reads pairing from the inventory, since
  `/leistungen/<slug.de>` ↔ `/en/services/<slug.en>` is neither a prefix nor a slug match.
- Sectioned: `sitemap-{pages,services,platforms}.xml` (`src/lib/sitemapSections.ts`), service pages with their photo
  as `image:image`. The index is server-rendered (the panel's exclusions decide which sections exist).
  `/sitemap-0.xml` renders on demand and is in `alwaysPaths` and on the `sitemap` cache event.
- Redirects and legal routes stay out of the public sitemap.
- **The sitemap as a page** (2026-12-21): `/seitenuebersicht` and `/en/sitemap` (`lib/siteMapPage.ts`) list `sitemapEntries()`
  in groups plus the legal pages, linked from the footer's legal row (`siteMapPage.test.ts`).
- JSON-LD subpages name the author by `@id`; `asGraph()` adds a name-and-url Person when a graph refers to
  the author without declaring them, so the reference resolves on the page alone (geo audit).

## Region page (2026-12-03)

`/region` and `/en/region` (`lib/region.ts`, `components/RegionPage.astro`): ONE page for the businesses served on
site (Kreis Herzogtum Lauenburg, Hamburg-Ost, Lüneburg). Never one page per town: near-identical town pages are doorway
pages (`region.test.ts`). It restates only facts the site already makes; no travel costs, no response times.
Since 2026-12-22 (asked for: build it out) it links the use case pages ("Typische Vorhaben") and answers six
questions (fixed contact, what happens on site, taking over another agency's site).
Since 2026-12-30 (asked for: local findability) three regional pages sit in the use case catalogue:
`webdesign-schwarzenbek`, `lokale-seo`, `digitalisierung-herzogtum-lauenburg`. One page per SERVICE, each with its own
text; a new town is added to `REGION_PLACES`, never as a copy of one of these pages.

## Search snippets

The season game's markup is on every home page render. It carries `data-nosnippet` since 2026-12-30: Google had shown the
game's rules as the home page's description. Any other hidden helper text on an indexable page needs the same.

## Freelance requests (2026-12-03)

The freelance portfolio links to `/?anfrage=…&anlass=freelance#contact`. `readQuoteSource` (`lib/quoteRequest.ts`)
maps `anlass=freelance` to the reason "Projekteinsatz als Freelancer" (`reasonForService` in `sections/Contact.astro`).

## Titles and descriptions

Distinct, truthful and within the limits enforced by `src/lib/seo.test.ts`, `services.test.ts` and
`platforms.test.ts`. Service detail pages use the code-owned `seoDescription` (search term, provider, place;
2026-11-11) as meta description; the visible `summary` stays the lead and the JSON-LD description. `Layout.astro` uses the route's actual title. Titles: search term first,
"— Tracht Digital" last.

## JSON-LD

- Must match visible content after CMS resolution; FAQ answers use the same resolved values as the section.
- No amounts: the site states no price since 2026-11-02 (prices live in the shop), so neither the home
  description nor the Organization node carries one (`priceRange` removed 2026-11-11, `jsonld.test.ts`,
  `seo.test.ts`). Never a `UnitPriceSpecification` with `unitCode: "HUR"` (an hourly rate).
- No `HowTo` node (retired rich result).
- Subpages emit one `@graph` (`lib/jsonld.ts`): `WebPage` (author, publisher, visible date as `dateModified`),
  `Service` (an `Offer` only where the page states it), `BreadcrumbList`, `FAQPage` where questions show.
  Organization, Person and WebSite live on the home page; subpages reference them by `@id`.
- The home page's main entity is the service overview (2026-12-22): an `ItemList` (`serviceListNode`,
  `#services-de` / `#services-en`) whose entries carry each service page's own `Service` `@id` (`<url>#service`),
  with the CMS-resolved title and summary the overview shows. No price (`jsonld.test.ts`).
- No opening hours (`jsonld.test.ts`).

## AI search

AI Overviews, ChatGPT, Copilot, Perplexity and Claude read the same pages; write for people. What helps is what
the detail pages already do: an answer-first paragraph (who, what, for whom, where), real question headings
answered in their first sentences, fact tables linking sources, a visible "Stand" and named author, consistent
names. No extra "AI files", Markdown copies, keyword lists or fragmented content.

### `/llms.txt`

Generated (`src/lib/llmsTxt.ts` + `src/pages/llms.txt.ts`, `prerender = false`): URLs from `sitemapEntries()`,
amounts from the resolved price list, titles from `resolveServiceContent`.

- **`public/llms.txt` must stay deleted**; a static asset shadows the route (`llmsTxt.test.ts`).
- Not in `alwaysPaths` and on no cache event (the page cache stores no `text/plain`). One file, ≤ 8 KB, no
  `llms-full.txt`.

### `robots.txt`

`public/robots.txt` names sixteen agents in three ranks (the answer engines of OpenAI, Anthropic, Perplexity,
Google, Apple, Meta AI, DuckDuckGo and Mistral, plus two retired Anthropic names); every group repeats
`Disallow: /install/` and `Disallow: /tds/` (`robotsTxt.test.ts`). Dataset-only crawlers stay under the
permissive `*` group.

### Geo audit and IndexNow

- **The geo audit ships in tds-shared** (`tds-geo-audit`, since 0.59; its check list is pinned there). This repo
  keeps only `scripts/geo-audit.profile.mjs`; `src/lib/geoAudit.test.ts` reads it as text. The profile carries
  refused types: `SearchAction`, `HowTo`, `Review`, `AggregateRating`, `openingHoursSpecification`.
- **IndexNow** (`npm run indexnow`) tells IndexNow engines (Bing, Yandex, Seznam, Naver; Bing feeds ChatGPT and
  Copilot search) which URLs changed. Key: `public/<key>.txt`. Manual, after a deploy that changes indexable
  content, never from the build; `-- --dry-run` lists without sending. Google reads the sitemap from
  `robots.txt` and Search Console; it has no ping.

## Accessibility

- Service cards are semantic links with a full-card hit area, visible focus and meaningful text. Prefer native
  links, headings, lists, `<details>/<summary>` and form controls.
- Keep the skip link (in the page's language), logical headings, labelled controls, keyboard mobile navigation,
  the no-flash theme bootstrap and reduced-motion behaviour. Entrance states must restore opacity/position even at
  zero duration.

### The redesign contract (`src/lib/a11yContract.test.ts`)

Every rule was broken on the live site once, silently:

- The FAQ is **one** native `<details name="faq">` accordion at every width (not a tablist, not a second hidden copy).
- **Fixed bottom chrome never hides focus:** `scroll-padding-bottom` adds `--tds-bottom-lane` (cookie notice) and
  `--lp-floating-lane`; the footer adds both lanes to its bottom padding. The header stops being fixed below
  `max-height: 30rem` (400 % zoom, landscape phones).
- A link inside a card whose bar CTA stretches over it needs `position: relative; z-index: 1`.
- The language switch is one link, only when the twin exists.
- **A link that opens a new tab says so** (WCAG 3.2.5): `cardActionUi[lang].newTab` as `sr-only` text or inside the
  `aria-label`. Links in legal texts open in the same tab. The 404/500 view is the page's `<main id="main">`.
- Touch targets ≥ 44 px on `pointer: coarse` (footer links, card bars, breadcrumb, language link, trust links);
  process steps are not focus stops; the contact form ties each error to its field and never renders fields
  invisible before hydration.

- Service pages carry three code-owned questions each (`src/lib/serviceFaq.ts`, 2026-10-12), rendered by
  `detail/DetailFaq.astro` and emitted as the page's `FAQPage` node; first sentence answers on its own.
