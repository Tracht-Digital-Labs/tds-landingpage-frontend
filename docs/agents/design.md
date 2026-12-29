# Design invariants

This site uses tds-shared's `marketing` surface. Preserve its language rather than rebuilding it locally.

## Foundations

- Lato display, Plus Jakarta Sans body, JetBrains Mono for technical microcopy. Import Fontsource packages from
  layout frontmatter; a CSS `@import` breaks their relative URLs.
- Navy, burgundy, warm white, sand and coral/pink; light and dark themes; borderless hierarchy; 6 px cards;
  pill buttons; washes, brand bars, circuit lines, constructed geometry.
- Shared tokens, primitives, geometry and surface behaviour belong in tds-shared. Local styles are for
  composition unique to this site.
- A borderless card's fill must differ from its ground; keep a visible hover response and `:focus-visible`.
  Never remove a focus ring.
- Avoid generic SaaS styling, new palettes, glows, organic blobs, blurred shadows, strong gradients, gratuitous
  motion and tech-stack diagrams.
- **Nothing is numbered.** Service pages and pricing cards show no chapter number; both process steppers (home
  and detail) use icon dots (the `<ol>` and the rail carry the sequence; since 2026-10-12 the home page too).
  `ServiceDefinition.number` orders the catalog but isn't display text.

## One ground

`.page-ground` (`components/PageGround.astro`, mounted in `Layout.astro`) is one viewport-anchored layer: paper
plus fine conduit lines in the right page gutter (2026-12-29, asked for: a more professional background; they replaced the 3D shapes of 2026-11-03). `body` is `--color-paper`. No section paints its own tone, `.tds-wash`
or photo ground; the navy contact block (`.tds-tone-navy`) paints over it.

- **Joined cards** (2026-12-21, asked for): the services row, the
  home page's projects and the journal articles are each ONE card: one frame, 6 px corners, one `--tds-shadow-hard`, `overflow: clip`,
  hairlines between the segments (a 1px grid gap over the card's fill, or a 1px border), one `data-reveal` on the
  card. Segments never lift or tilt on their own; they answer in place (fill turns bordeaux, picture leans in).
  Services: every service in one row from 72rem (pictures 16:10), two columns from 40rem (pictures cut to 2:1,
  2026-12-22, asked for: smaller), rows below ([Phones](#phones-2026-12-25-asked-for-mobile-view)); a short last row widens (spans from the markup); each segment shows the service's picture, title and summary (2026-12-22,
  the service overview). The Leistungsfinder under the services is no card (2026-12-29, asked for): the compass stands
  on the page ground, a route in the brand bar's colours runs from it over three stops (its three questions) into "Finder starten".
  Projects (2026-12-22): rows with picture and text alternating sides (`ui/ProjectRow.astro`, `styles/projects.css`): the picture
  framed over a coloured plate shifted to the row's outer side (pink, periwinkle, bordeaux in turn), title, one sentence (samples add their origin as a plain line; no pill since 2026-12-22),
  "Zum Projekt"; the title's link covers the row; phones show three. On hover the plate reaches further out, nothing zooms.
  At most four rows: client cases first, then `HOME_PROJECT_PICKS` (`lib/projects.ts`, the best work); WParted, its
  website and Kanlo never stand here (`HOME_PROJECT_EXCLUDED`, 2026-12-22, asked for). "Mehr Projekte" is no bar here but a
  navy pill over a pink plate shifted like the pictures' plates (2026-12-22, asked for: in the section's style). The hero carousel shows each title as a bookmark on its picture, flush with its left edge like the site's bookmarks (navy, square left and round right, pink hard shadow, bordeaux on hover; no bar under it), kind and origin read out only. Service tiles do not zoom on hover. Savings: an open
  section on the page ground, no card (2026-12-29, asked for), under a colour strip in the questions' colours (filling as they are answered) and a large title; the estimate takes the questions' place after the third answer, in rows: three figures
  under a rule (hours per year in bordeaux, working days, share of the task), a bar of the task's year with its legend at
  both ends (a ring with the share below 40rem), a foot with the note and "Nochmal ausfüllen" / the CTA. "Mehr …" under a card is a pink bar as wide as the card with a plus in a navy disc, the card's
  lower corners squared (`ui/MoreLink.astro`). The process is four single discs in a navy ring like the finder's compass
  (2026-12-29, asked for), a bordeaux "Erstgespräch vereinbaren" pill under them. Contact: the ways to reach a person are plain lines, a label and an underlined mail or phone link, with "Auch für Notfälle" beside the mobile number (2026-12-29, asked for: no tiles); the profiles are white tiles with the hard shadow, lifted on hover, where a profile takes its brand colour with black or white type by contrast (`SocialLinks` `tiles`); the form's stepper is a bar of three parts in the savings tool's colours; the service area is one sentence with the towns in a closed disclosure (2026-12-29, asked for); About's two buttons are a split like the hero's; business card and .vcf are one split button of two equal halves. The business card page itself (`BusinessCardPage`) is a bento of its own (2026-12-26) and deliberately leaves the site idiom: 16px radius, fills instead of hard shadows, lift without offset. Three headed blocks: "Kontakt speichern" as the wide accent tile over four contact squares; the website as a tall navy tile beside the other pages on sand; profiles as small two-column chips. Tiles show icon and label only; numbers and addresses live behind the link and in the vCard. The QR code stands without a caption. The finder's compass needle points at the header logo. The FAQ's way out is one rosé card whose end is the accent action, flush to the edge. Process: scene + title band only, the two short
  lines wipe over the scene on hover (stand under the title where nothing hovers). A
  tinted panel BEHIND a section was tried the same day and rejected: it only changed the background.

- **One drawing, one tile**: an SVG pattern (48 × 960 px) repeated downwards; every line leaves the tile at the x it
  entered, so there is no seam. Hairlines in the primary colour, three stops in the brand bar's colours. From 64rem
  only: below it the gutter is too narrow and the paper stays plain, as in print and on `bare` pages.
- **Never under text**: the drawing stays inside the gutter. A wider one with loops ran into the project titles.
- **No photo on the page ground**: hero, "about" and detail-head photo grounds were removed because they covered
  the ground.

- **Nothing between `body` and that layer may create a stacking context** (a `transform`, `filter` or `opacity`
  on `<body>` hides the ground silently).
- Check every borderless card's fill against `--color-paper`.
- `--lp-surface-card` is the card fill; both numbers in it are measured (see the comment in
  `styles/global/color.css`): it must separate from paper **and** keep `--color-muted` above 4.5:1. Re-measure both and
  run `npm run audit:ux` before touching it.

## Full width

Every section, the header and footer sit in `.lp-container`: full width, gutter
`clamp(1.5rem, 1rem + 3vw, 5rem)`, no max-width. Text blocks keep their own `max-w-*`. Check 375, 1920 and
2560 px for overflow.

## Phones (2026-12-25, asked for: mobile view)

- Below 40rem the services and the journal articles are rows: a picture strip at the left (28 % / 30 %), the words beside
  it; an article drops its teaser and "Weiterlesen" (the row is the link). Stacked pictures cost two and a half screens.
- Section headings stay centred, running text is left-aligned ("Über Julian Tracht"). The portrait stands beside its caption.
- The hero (2026-12-27, asked for): copy left-aligned, the H1 sized by the width (`11.5vw`, 2–3rem) so every topic keeps one
  line, and under the actions the carousel's front project as a card in the flow. It turns by hand only (a turn changes the
  headline and the ground's colour), shows the title up to its colon, and has it at the picture's upper edge, clear of the
  two fixed buttons. Cards out of sight are `display: none`
  there, or the browser fetches all their pictures. No carousel between 48rem and 64rem.
- New Year's bursts never stand behind phone text: none in the hero, three on the page, none anywhere when motion is off.
- Under 22rem long words in headings and running text break at a syllable (`global/page.css`); without it a word such as
  "Projektmanagementsystem" widens its card past a 320px screen.
- A process step is a 7rem disc with its words beside it, the footer's links stand in two columns with 44px rows, subpage heads start at `pt-28`.
- The contact stepper shows centred titles without numbers on every width (2026-12-29, asked for); under 30rem the two freelance buttons stack.
- The header's season rules live in `styles/global/season-header.css`: they are needed on every page, not only the home page.

## Arrows and seams (0.101.0)

- **One arrow: a chevron without a shaft.** `components/ui/Arrow.astro` (islands: `ui/Arrow.tsx`, paths in
  `lib/arrowPaths.ts`) replaces every "→", "←", "↗", "↓" glyph and every drawn arrow with a middle stroke. New
  arrows use it; don't type the glyphs again.
- **Section seams are short and centred** (`ui/SectionSeam.astro`): a few rem of hairline either side of the
  small brand bar, not a rule across the content width.

## Home cards (0.101.0)

- Services: masthead "Leistungen" (code-owned in `Services.astro`), link "Mehr Leistungen" centred like "Mehr
  Projekte" (`ui/MoreLink.astro`), tiles 4:5 from `md`. The tile body is exactly eyebrow plus two title lines, the words at its bottom, so a one-line title leaves
  no padding under the text.
- Projects (`ui/ProjectCard.astro`): 16:9 shot, text clamped to two lines, `labels` as chips at the foot of the
  body. Labels are code-owned: `DemoDefinition.labels`, `OwnProject.labels`, a study's sector split at " · ", the
  business card's two. Demos no longer show their host as a caption.
- Logo band (2026-12-22, `ui/LogoBand.astro`, replaces the wordmark client band): between the hero and the
  services, image logos only, each once (2026-12-22, asked for: no logo twice, no border). One row,
  `justify-content: space-evenly`, so the spacing follows the number of logos; a full row wraps. Each logo sits
  on a light field without a border (`data-theme="light"`, paper ground, radius 6px) in both themes, so a mark
  drawn for a light ground stays visible in dark mode. Fields are 7.5rem × 4rem on phones and 11rem × 5.5rem
  from `md`, logos `object-fit: contain`. Nothing to click, nothing moves; the label sits centred on phones,
  left from `md`.

## Mastheads (2026-11-03)

Every section heading is left-aligned from `md` (phones centre them), "Projekte und Referenzen" included. An
alternating left/right order was tried and dropped the same day; don't bring it back.

## Hard 2D shadows (tds-shared ≥ 0.42)

- Boxes take `--tds-shadow-hard`, controls `--tds-shadow-hard-sm` and press into it with `translate`. The tokens
  come from the marketing surface; `global/shadows.css` applies them through a zero-specificity `:where()` list (cards by
  class and `rounded-[6px]`, pill links, CTAs).
- A scroll track keeps padding for the offset (showcase, packages); a seam mosaic takes **one** shadow on its
  container.
- Hover and keyboard focus lift an interactive element 2 px up-left while the offset grows
  (`--tds-shadow-hard(-sm)-hover`, tds-shared ≥ 0.42.2). FAQ rows are round cards that lift the same way.
- **A lifting control holds its resting area** (2026-12-22): it carries `tds-hover-hold` (tds-shared
  `base/hover-hold.css`), or it loses the pointer at its edge and flickers. A CTA does not clip (the sweep clips itself
  in `.cta-shine-track`); a card that clips its picture lifts from its slot (`.post-card-slot:hover > .post-card`).
  `hoverHold.test.ts` names the marked controls.
- **A control's hard shadow is a dark shade of its own fill:** each control names its fill `--lp-fill` (rest and
  hover), and the `:where()` list in `global/shadow-colour.css` re-declares the shadow tokens on it. A new control
  joins that list (or takes `.lp-ink`). Twins over dark bands keep black ink.
- **No navy shadow under a navy fill** (0.73.0): navy 45 % into black is still navy. Every navy-family
  `--lp-fill` (surface-navy, primary and its mixes) sets `--lp-shade: var(--color-accent-pink)`; every other
  fill sets `--lp-shade: initial` so no coral leaks down from an ancestor. In the dark theme an unshaded fill
  takes the dark ink (`rgb(147 167 255 / .32)`), never a darker copy of a dark fill.
- **Focused fields show no ring**; tds-shared colours their pressed-in well (coral in the navy contact
  section). **Errors shake** through tds-shared's `errorBounceScript` in `Layout.astro`.
- **Never transition a `box-shadow`.**
- **Form controls are pressed in, not lifted:** fields, checkboxes, radios and switch tracks (`.vat-switch`) take an
  inset (`--tds-shadow-inset`), never the outer offset. Only buttons and boxes join the `:where()` lists.

## The floating pill (`FloatingCta.astro`)

One navy pill with pill radius and a hard shadow, holding three transparent 3rem buttons in slots: "Nach oben",
the accessibility tools, and a telephone receiver that leads **only** to the contact form
(`aria-label` "Zum Kontaktformular", no `tel:`).

- A slot folds with `grid-template-rows: 1fr ↔ 0fr`, so the pill grows and shrinks upwards. "Nach oben" opens
  after a viewport of scroll; the receiver folds while `#hero` or `#contact` is on screen and on short viewports
  while the cookie notice is open; the tools never fold. Motion only pops the icon of an opening slot
  (`lib/motion/floatingCta.ts`).
- Hover turns the whole pill bordeaux. The receiver is a pink disc (navy on hover).
- **The colour changes exactly at a dark band's line:** an inverted twin (`makeTwin`, `lib/darkSplit.ts`:
  `aria-hidden`, `inert`, no ids, links or popover; links become spans) lies over the pill, and both are clipped
  per scroll frame (`splitClip`). The twin mirrors fold attributes and, via `+`, hover and press; its tokens are
  re-declared (a `var()` in a custom property resolves where it is declared).
- It publishes `--lp-floating-lane` so `scroll-padding-bottom` keeps focused elements above it. The lane offset is
  a `translate`, not `bottom` (a `bottom` change after the cookie notice measured 0.033 CLS).
- **The receiver is swiped LEFT** like answering a call (`lib/receiverSwipe.ts`, sideways since 2026-10-18): a tap
  follows the link; held, a track runs out of the pill to the left (72–144 px, 16 px from the window edge); dragged
  to its end it opens the form immediately; released earlier it springs back. Capture starts only after the slop;
  the receiver has `touch-action: pan-y`, so a vertical swipe over it still scrolls. While swiping, the twin's clip
  reaches left over the track (`splitClip(…, reachLeft)`).
- The pill never hides on scroll, on any width (2026-10-19, asked for): the phone-only tuck to the right while
  scrolling down was removed — the contact action vanished exactly while someone was reading.

## Accessibility tools (`components/A11yTools.astro`, `lib/a11yPrefs.ts`)

Larger text, higher contrast, motion off: `aria-pressed` switches in a native popover docked to the pill's left,
stored in localStorage and applied by an inline head script before first paint. Every JS motion path asks
`lessMotion()` (or `data-a11y-motion`) as well as the media query.

## Bookmarks (`PropertyTabs.astro`)

Journal, Tools, Kundenportal, Shop on the left edge (`propertyLinks()` in `lib/navigation.ts`: `propertyHome`
from tds-shared, the portal from `siteConfig.portalUrl`).

- Parked with only the icon out (`translate: calc(-100% + peek)`); they slide in on hover or focus (CSS, or a
  Motion spring with neighbours leaning out, `lib/motion/propertyTabs.ts`).
- Desktop with a mouse only (`(min-width: 64rem) and (hover: hover) and (pointer: fine)`); on a phone the same
  links are the mobile menu's second block. No "Journal" in the desktop header bar.
- The nav is `overflow: clip`, or parked parts count as overflow in `audit:ux`.
- Over a dark band the colour changes at the line like the pill (twin + `splitClip`, hover mirrored with `:has()`).

## Seasonal themes (2026-12-22)

Four holiday seasons, switched on and off by the visitor's own date: Christmas 1–26 December,
New Year 27 December–6 January, Easter Good Friday–Easter Monday (computed per year), Halloween 24–31 October.
Asked for: clearly visible, never in the way. Since 2026-12-22 everything but the hero's figures comes from
tds-shared (`@tracht-digital-labs/tds-shared/seasons` ≥ 0.68.15, `styles/seasons.css` imported in `global.css`), the
same module the journal, the tools and the login page use; `styles/seasons.css` here holds only the figures and where
the greeting and the hat sit on this site.

- **Decided in the browser, never on the server.** `seasonBootScript()` runs inline in `<head>` before the first paint
  and sets `html[data-season]`; the page cache keeps one page for everyone and for days, so a season rendered on
  the server would outlive its dates. The script carries the windows of last, this and next year.
- **Preview:** `?season=weihnachten|jahreswechsel|ostern|halloween` (or the ids) on any day, `?season=aus` for none.
- **The scene** (`seasonSceneMarkup()`; in the hero `seasonSceneMarkup({ local: true, sky: true })`): one fixed layer over the page ground and
  under every section, plus a second one inside the hero (whose own ground covers the first), behind its words.
  `pointer-events: none`, `aria-hidden`. 32 particles with a depth each (near: larger, faster, opaque; far: small,
  slow, pale): snowflakes (six-armed near, dots far; periwinkle on paper, white in the hero and on dark), fireworks
  bursts in two rings plus confetti, pastel blossoms, bats and autumn leaves (bats orange on dark). Solid colours only.
- **The figures** (`ui/SeasonGround.astro`, 2026-12-22, asked for: snowmen "oder sonst etwas"): drawn SVG at the
  hero's foot on the paper sheet, in front of the carousel (as at first, asked for again 2026-12-22), under the words. Christmas two snowmen on a drift, New Year two glasses of
  sparkling wine, Easter a rabbit with three eggs in the grass, Halloween two pumpkins and a ghost. On a phone small
  under the project card, from 48rem at the right beside the carousel.
- **No greeting in a heading** (2026-12-22, asked for): the season's words stand only beside the logo (below).
- **Details and easter eggs** (2026-12-22, asked for: more of them):
  - the logo wears the season's hat (`seasonHatMarkup()` on `#logo-link.tds-season-hat-host`: Santa hat, party hat, rabbit ears, witch's hat);
  - the footer's top edge carries the season (`seasonEdgeMarkup()` on `footer.tds-season-edge-host`: a string of lights, streamers, an egg in the
    grass, a cobweb with a spider);
  - the hero's figures answer the pointer: the snowman lifts his hat, the small one and the rabbit hop, the glasses
    clink quickly, the ghost fades and the pumpkins glow. Each answers through a still, invisible box
    (`.sg-spot` > `.tds-season-hit`), so a hop or a lifted hat never slips out from under the pointer and restarts the
    hover (it flickered before); the hero's words and carousel stay clickable around them. The Easter egg in the
    footer works the same way.
- **Small easter eggs** (2026-12-22, asked for: more of them):
  - a visitor crosses the hero's sky about every 40 seconds (`sky: true`: sleigh with reindeer, shooting
    star, butterfly, witch on a broom), only where motion is welcome;
  - the greeting's mark turns when pointed at;
  - the Easter egg in the footer opens for a chick when pointed at; at Halloween a pair of eyes blinks in the footer;
  - the magic word (`mountSeasonEggs()` in `Layout.astro`): typing "schnee"/"snow", "prost"/"cheers", "hase"/"bunny" or "buh"/"boo"
    outside form fields sets `html[data-season-flurry]` for 6 s: the particles grow, the figures (`tds-season-hops`) and the logo's
    hat hop. The browser console names the word in the page's language.
- **Text stays in front** (asked for): the hero's scene comes first in the hero, so the carousel and every word paint
  over it; the figures come after the carousel and before the words, so they stand in front of the carousel only; the hat and the footer edge lie behind their host's letters (tds-shared).
- **A press in the season** (`mountSeasonPress`, asked for: themed animations on a press): a click on a button or on
  `.hero-cta`, `.process-cta__link`, `.faq-cta`, `.floating-cta` fills it briefly with the season's particles,
  behind its label and clipped to its shape. The Christmas sky's reindeer gallops.
- **The logo wishes** (`seasonWishMarkup(lang)`, asked for 2026-12-22): on the logo's plate right of it, „Tracht Digital
  Solutions wünscht Ihnen frohe Weihnachten“ (Sie form), in the bar's ink in both themes; hidden below 40rem.
- Bare pages (embeds, the business card) get none of it.

## Hero background

Since 2026-12-20 (asked for; full screen since 2026-12-21) the hero fills the window edge to edge, from behind the docked header to the fold, flat in the key colour of the carousel's front screenshot (`scripts/media-colours.mjs` measures it at build time, top 16:10 only: the strongest hue by chroma-weighted vote, held to OKLab L 0.6–0.92 and chroma ≤ 0.13; a nearly colourless picture keeps its linear average; `lib/heroGround.ts` chooses the dark or light side, then takes the type from the ground's own hue: the text at 7:1 where possible, else 92 % of black's or white's contrast (never under 4.5:1), the topic accent a stronger shade at 4.5:1; the dark theme gets its own pale type the same way). On a light-ink picture the docked header turns white with it (`--lp-nav-ink`, logo inverted). The two actions are one split button: "Erstgespräch vereinbaren" a whole round pill in a full-bodied shade of the picture's hue (`action`, label at 4.5:1, set 2.2:1 apart from the ground), overlapping the rounded end of the services (on a phone the call), an outline in the same shade. At its foot the paper rises over it as a sheet with rounded upper corners (`.hero::after`). In the dark theme the hero takes `darkGround()`: the same OKLab hue at lightness 0.27 (chroma ≤ 0.06) under pale type in the same hue, so it does not glare. The one exception to [One ground](#one-ground); no gradient. Before (2026-11-03): no background of its own; the photo, the capsule, the quarter and the conduit are gone. The hero lay on the
page ground ([One ground](#one-ground)), whose bodies are built the same way — a filled face plus outline rings
(`translateZ` steps in `transform-style: preserve-3d`); outline rings, not filled layers, because stacked
translucent fills darken the face. Under the lead a `.tds-brandbar` draws itself by a round `clip-path` (never a scale: every brand-bar segment stays a pill, tds-shared ≥ 0.54) and the copy drifts up on scroll-out. Motion
details: [motion.md](motion.md#hero).

## Header: two islands (2026-10-12)

No phone number in the header (2026-12-15, asked for). The
number lives in the contact card, the footer and the hero's mobile "Jetzt anrufen" button.

`Header.astro` is a click-through frame (`pointer-events: none`) holding two `.site-island` pills: the logo on
the left, links + theme + language (+ burger on a phone) on the right, aligned to the page gutter. Each island
paints its own glass (`::before`) and hard-shadow plate (`::after`); docked at the top both are transparent,
scrolled they fill and the plate clicks in (`audit:nav` samples the first island). The island's content needs
`position: relative; z-index: 1` through `:global` — child components and `<astro-island>` (`display:
contents`) otherwise paint under the glass and vanish.

## Section offsets (2026-10-12)

A section jump lands with the section's top edge on the top of the screen, not under the header: `main
section[id]` has `scroll-margin-top: calc(-1 * var(--lp-header-clearance))`, which cancels the header's
`scroll-padding-top` for sections only (focused links keep it). `lib/smoothScroll.ts` adds a target's
`scroll-margin-top`, so jumps, the section snap and fragment links land on the same pixel. Every home section's
upper padding is at least `--lp-section-top` (header + 1rem, `HomePage.astro`), so its heading clears the
header.

## Dialogs and semantics

- **A `<dialog>` needs `margin: auto` spelled out**; Tailwind's preflight resets `margin: 0`, and the dialog opens
  top left. `previewLightbox.test.ts` checks every `.astro` file with a `<dialog>`.
- **An open modal owns the scroll** (2026-10-12): `lib/motion/dialog.ts` sets `html[data-modal-open]`
  (`overflow: hidden`, dialogs `overscroll-behavior: contain`) and clears it on `close`; Lenis' `prevent`
  skips every wheel while it is set. Before, Lenis turned the wheel inside a dialog into a scroll of the page.
- Section headings are plain text (`lib/heading.ts`, 2026-11-13): no italic accent word, no closing full stop.
  Only the hero keeps a display treatment.
- Test desktop, 375 px, both themes and reduced motion. Overflow can be clipped invisibly; measure the rendered
  page.

## No gradients

No surface on this site uses a gradient (`noGradients.test.ts`): scrims are flat veils, the page ground is one colour, and the
brand bar's hard-edged segments are its only `linear-gradient`, in tds-shared. Tooltips are tds-shared's `hoverTipScript`, at the pointer.

## Dark rules and the theme hover preview (0.97.0)

Never write `:root[data-theme="dark"] X`: the hover preview's copy carries its own `data-theme`, so such a
rule misses a dark copy and leaks into a light one. Use
`:is(:root, .tds-theme-preview__page)[data-theme="dark"] X:not(:where([data-theme="dark"] [data-theme="light"] *))`
(`themePreviewSelectors.test.ts`; pattern documented in tds-shared `docs/agents/theme-motion-app.md`).
