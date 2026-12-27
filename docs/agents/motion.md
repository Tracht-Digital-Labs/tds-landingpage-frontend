# Motion

Motion is the Motion library on plain markup (tds-shared ≥ 0.40). `lib/motion/boot.ts`, mounted once from
`Layout.astro`, loads `tds-shared/motion/dom` (vanilla Motion) with `import()` at idle (immediately only after
an internal navigation), and nothing under reduced motion. `src/__tests__/motion.test.ts` holds the rules.

## Rules

- **Start states are written from JS, only onto elements that are off screen**; an element on screen when Motion
  mounts is never reset.
- **Pass explicit keyframes (`[0, 1]`)** when a start state comes from CSS; Motion otherwise reads the resting
  computed value and the animation jumps.
- **Nothing a visitor reads animates from `opacity: 0`.** The headline rises as one block; a per-word split once
  fragmented the H1 and stole the LCP element.
- Every JS motion path also respects the site's motion switch (`lessMotion()` / `data-a11y-motion`).
- **Nothing runs off screen** (2026-10-11). Endless CSS/Web Animations are paused by tds-shared's
  `offscreenAnimationScript` (inline in `Layout.astro`). JavaScript loops gate themselves: the hero's Motion loops
  and its pointer listener stop when `#hero` leaves the viewport, the Lenis loop in `lib/smoothScroll.ts` runs only
  while Lenis scrolls (parks after 30 still frames; `lenis.time = 0` before a wake), the
  brand-bar keys use `inView`, the pill's chevrons loop only while the swipe track
  shows. Check: count `requestAnimationFrame` calls over 2 s at the page bottom — it must be 0.
- The shared React motion entry re-exports only `m` and `AnimatePresence`; a bare `motion` import is forbidden.
- **Mouse drags coast on release** (2026-10-12, `lib/momentum.ts`): the speed of the last 100 ms carries on and
  decays exponentially (τ 325 ms, like a native fling); a hold before letting go throws nothing. The hero wheel
  adds the projected distance before it picks the card. Touch keeps its native momentum.
- **Gentle section snap** (2026-10-12, `lib/sectionSnap.ts`, both paths in `lib/smoothScroll.ts`): a scroll that
  comes to rest within min(140 px, 16 % vh) of a top-level `main section[id]` start settles onto it in 520 ms;
  anywhere else the page stays. Not after a click-jump, while a pointer is held, a dialog is open, a field has
  focus, or under reduced motion. No CSS root `scroll-snap-type` (it would fight Lenis).
- **Hero scroll timelines are live** (2026-10-12): `#hero` is `overflow: clip` (was `hidden`, a scroll
  container, so every `view()` inside sat at progress 0), and so is its `.tds-decor` layer. The copy and the
  carousel share one named timeline (`--hero-copy`, `timeline-scope` on the section), so they leave together.
  Never put `overflow: hidden` on an ancestor of a `view()` subject.
- **About facts count up** on scroll-in (Motion `animate`, 1.1 s, the prices' curve); the start value is
  written only onto an off-screen figure, the markup holds the final one.
- **The hero wheel turns several cards one step at a time** (`turnBy`, 180 ms apart): turned in one go, cards
  still in front rounded the back by jumping.
- **Turns the hand asks for start with speed** (2026-10-18): release, throw and neighbour click set
  `data-hand`, which swaps in a 1 s spring with initial velocity (`--hc-ease`). `--lp-ease-swing` starts from
  rest (0.12° in the first frame, measured) and read as a hang after a moving hand. Autoplay clears `data-hand`.

## Jank rules (measured 2026-10-12, CPU ×4)

- **No `:has()` on `html`/`body`/`:root` for state that changes.** `body:has(#hero)` re-ran on every DOM insertion
  (showcase clones, islands) and each time recalculated all ~1,700 elements (~100 ms at CPU ×4); a
  `:root:has([data-suppressed])` did the same on every fold of the pill. Mark the state with an attribute instead
  (`data-hero-start` is set by an inline script while parsing).
- **Never write an inherited custom property on `<html>` per frame.** `--lp-floating-lane` is registered
  `inherits: false` and written once the pill has settled (180 ms), not on every resize of its fold.
- Layout reads (`elementsFromPoint`, `getComputedStyle`, `getBoundingClientRect`) don't run inside rAF or an
  observer callback: the pill's remeasure is
  coalesced into one frame; showcase clones are built in idle slices.
- Profile with LoAF + a trace with `disabled-by-default-devtools.timeline.invalidationTracking`; "Affected by
  :has()" on `HTML` is the signature of the first rule.

## What moves

- **The process section is held to scroll** (2026-12-21, asked for, `sections/Process.astro`, script `lib/processShow.ts`, styles `styles/process/`): from 72rem wide and
  46rem tall under a mouse the section is 250svh tall and its content sticky under the header; the scroll fills
  the time strip and starts each step's scene in turn, and the show starts from an empty card: held, each step wipes in with the scroll itself (`--wipe`, clip-path)
  and the show stops on it with its two lines up before the next one; not held, each step wipes in as it scrolls
  into view (`data-show`/`data-shown`); all set by the script only, the strip fills in step; the call-to-action bar unfolds from the card (clip-path
  wipe) once the last has played (hidden until then, set by the script only). Elsewhere the scenes play in order on scroll-in. Without the
  script, under reduced motion or the motion switch, it stands finished.
  Motion graphics on top (2026-12-22, asked for: animated like a show, `styles/process/motion.css`), each played once off a hook
  the script sets, none on words: a spark on the strip's fill head and a ring as each node comes on; a step's icon spins in
  from nothing and a bordeaux sweep crosses its title band; the arrow on the hairline turns pink and nudges once the next step has arrived; the call to
  action's arrow pushes once after the bar unfolds. Guarded by `prefers-reduced-motion: no-preference` and
  `html:not([data-a11y-motion])`.
- **The savings estimate replaces the questions** after the third answer (`lib/timeSavings.ts`): its parts rise
  one after another, the bar fills on `--lp-ease-spring` (transform only), focus moves to its heading; "Nochmal ausfüllen" resets the form and focuses the first answer.
| Element | Module | Behaviour |
|---|---|---|
| CTAs (`[data-cta]`) | `cta.ts` | Magnetic pull (6 px since 2026-12-08, was 14) under a fine pointer with a short return (bounce 0.2, 0.3 s), press squeeze, one light sweep on arrival. The floating pill is **not** a `[data-cta]` |
| Floating pill | `floatingCta.ts` | Springs its slots |
| Bookmarks | `propertyTabs.ts` | Slide-in springs, neighbours lean |
| Brand bars | `brandbar.ts` | Each `.tds-brandbar` is split into three `aria-hidden` key spans coloured from the bar's computed layers (`.lp-brandbar-keys` hides the layers) and played like keys: the key under the pointer jumps and stretches on a stiff spring, neighbours follow, all drop back with a crisp bounce. Only the spans' `transform`, `height` and `box-shadow` are written (height, not `scaleY`, so every key stays a pill). A rising key casts the hard flat shadow in a dark shade of its colour and leans up-left into it (2026-11-03), drawn per frame, never transitioned |
| Cards in depth (`[data-motion-tilt]`) | `tilt.ts` | Price packages and project tiles lean up to 3° toward a fine pointer (`rotateX`/`rotateY`, perspective 900 px; 6° until 2026-12-08) and spring back flat quickly (bounce 0.15, 0.35 s). Delegated from `document`. No glare, no shadow animation. Never on a seam mosaic cell (service tiles): the tilted cell tears the 1 px seams |
| Page scroll bar | `pageScrollbar.ts`, `components/PageScrollbar.astro` | See below |
| Generated photos (`[data-motion-image]`) | `images.ts` | Settle from a larger scale on scroll-in, then drift ±20 px; transform only |
| Page ground shapes | `groundScroll.ts`, `components/PageGround.astro` | A passive scroll listener writes `--lp-ground-y` (px, unitless) onto `.page-ground`, never `<html>`. CSS slides each depth plane by `mod(y × speed, tile)` (speeds 0.14/0.3/0.5: parallax, seamless) and turns each body 2.5–7° per 100 px. In the hero the pointer adds a lean (see [Hero](#hero)). The motion switch removes the listeners and the bodies return to their resting pose |
| Page transitions | `pageTransition.ts` | `<main>` animates out on a same-site click and the next `<main>` in. The header is fixed outside `<main>`. Hand-over via a sessionStorage flag read by an inline head script (`PAGE_ENTER_SCRIPT`), CSS failsafe after 1.5 s; a first visit never carries it. The native cross-document View Transition was removed |
| Business card | `businessCard.ts` | Docked card spring |
| UX cues | `ux.ts` | A pill glides behind the header link of the section on screen (`aria-current="location"`); price cards arrive staggered and never rise on hover (2026-10-12; they only lean, `tilt.ts`); contact form rows arrive as one staggered group (`[data-motion-stagger]`, honeypot skipped) |
| Seasonal scene | tds-shared `./seasons` (scene, sky, greeting, hat, edge, magic word), `ui/SeasonGround.astro` + `styles/seasons.css` (the figures) | Only while `html[data-season]` is set (2026-12-22, asked for; finer since the same day): flakes, blossoms and leaves fall at a speed set by their depth with a slow sway and turn on top (confetti flutters, leaves tumble), fireworks climb, burst and drop as they fade, bats cross on a wavy path flapping. 32 particles, starts spread by their own sequence so nothing lines up. The hero's figures (`ui/SeasonGround.astro`) move small and slow: the snowmen sway and one waves, the glasses clink with bubbles rising, the rabbit's ears twitch and the eggs rock, the pumpkins' faces flicker and the ghost floats. The greeting line in the H1 writes itself in once by a `clip-path`, its mark turns in. The logo's hat tips on hover; the footer's lights glow in turn, the streamers swing, the spider lets itself down and climbs back; the figures react to the pointer (hat lifted, hop, quick clink). A sky visitor crosses the hero once in 40 s (a shooting star at the new year, faster); the greeting's mark turns on hover; the Easter egg's lid tips open for a chick; the Halloween eyes blink; the magic word (`html[data-season-flurry]`, 6 s) scales the particles up and makes the figures hop. All of it off under reduced motion and the motion switch (the sky visitor is not shown at all). Transforms (plus the bursts' and bubbles' fade), endless but behind everything and `pointer-events: none`. Reduced motion and the motion switch stop every particle where it stands |
| Hidden figures | tds-shared `mountSeasonFinds` in `layouts/Layout.astro`, places in `lib/seasonFinds.ts` | Only in a season (2026-12-22, asked for). Six places (portrait, process, time savings, FAQ, contact card, the service pages' business card); the landing page's two figures peek over the marked edge, wiggle on hover and hop away when found; all found plays the flurry. Hosts never clip and are never links. Calm: no wiggle, a find disappears at once |
| Seasonal games | `components/SeasonGame.astro`, `lib/seasonEvent/games/*`, `lib/seasonEvent/fx.ts`, `styles/season-game.css` | Only in a season (rebuilt 2026-12-26, asked for). The modal bounces like every dialog (`lib/motion/dialog.ts`). Christmas: a snowball flies from the chip to the sentence and bursts into snow, the sentence is struck, stamped "Falsch" and falls apart letter by letter (`crumble`); the text below then moves up (`settle`). Easter: petals burst, the egg flies into the basket, which gives (`bump`). Halloween: the lid lifts, sweets fly to the chip or a spider drops, the pumpkin crumbles. New Year: rocket, bursts and digits on a canvas that draws only while something moves; the finale's bursts are 450 ms apart, never three a second. Hidden things wiggle on hover, the chip's icon hops while one is on screen. Calm: nothing flies, a hit shows and counts, New Year is played with a slider |
| Process scenes | `ui/ProcessScene.astro`, script in `lib/processShow.ts` | Each of the four step cards opens with a small drawn scene of its result (two cards slide into one with its plate; a sheet is written, signed, sealed; a page grows in three stages while the brand bar's three keys fill; a switch turns on, a status dot goes live). Built from cards, plates, pills and rings, tokens only. The markup is the finished picture; `data-scene="armed"` (first frame, paused) is written only while the row is off screen, `play` runs once with the cards 420 ms apart, then the attribute goes. On a phone a step's scene plays when it opens. No loops; reduced motion, the motion switch and no-JS show the finished picture |
| Project rows | `ui/ProjectRow.astro`, script `lib/projectRows.ts`, styles `styles/projects.css` | Picture and text alternating (2026-12-22, asked for). A row that was off screen waits `data-armed` (set by the script only) and plays once as it scrolls in: the picture wipes in from the row's outer side and settles from 1.12, the plate slides out behind it, title, sentence and a sample's origin line wipe up, the rule draws, "Zum Projekt" comes last. Clips and transforms, never opacity. A row already on screen is never reset; reduced motion, the motion switch and no-JS show the finished rows |
| Zeitersparnis | `sections/TimeSavings.astro`, styles `styles/savings/`, script `lib/timeSavings.ts` | One pill per question glides to the chosen answer (`--lp-ease-spring` on transform, size on `--lp-ease-soft`; measured from rects in the change handler, after a resize in a task). The strip's part for an answer fills on `--lp-ease-spring` (scale), the ring sweeps (900 ms), days and hours count up in one rAF loop that stops at its end (`lessMotion()`: final values at once); only `aria-hidden` twins count, one hidden sentence is announced. Figures rise by `transform`, never from opacity 0; the CTA arrow nudges twice when the estimate arrives. The estimate takes the questions' place, the card's top scrolled into view if it left it |
| Hero carousel | `ui/HeroCarousel.astro` (CSS + a small script) | See [Hero](#hero) |
| Modals | `dialog.ts` | Bounce in and out (Escape included; `cancel` is intercepted), always ending in `dialog.close()` behind a timeout. One flat navy backdrop, one flat dialog colour, a bare close cross. While open, `html[data-modal-open]` locks the page and Lenis lets the wheel through to the dialog ([design.md](design.md#dialogs-and-semantics)) |

Scroll reveal stays `lib/reveal.ts` (`[data-reveal]`).

## First-load splash (tds-shared, 2026-12-02)

`splashScript` from `@tracht-digital-labs/tds-shared/astro`, inline in `<head>` after `A11Y_BOOT_SCRIPT` (it reads the
motion switch); not on `bare` pages. The same splash on every TDS frontend: once per tab session (a reload never repeats it), or once per
30 days with "Komfort" consent, which this site's banner offers since 2026-12-07; 1.4 s to 2.4 s; a layer on top, so `h1#hero-heading` stays the LCP element. Behaviour and tests live in
tds-shared (`docs/agents/theme-motion-app.md`).

- **Switches slide by hand** (2026-10-19, `lib/slideSwitch.ts`): the net/gross switches (price list and
  calculator) and the accessibility toggles follow a sideways drag (mouse and touch, capture after 6 px,
  `touch-action: pan-y`) and settle on the nearer end; a tap stays a tap, the click a drag ends in is swallowed.
- **What opens on a phone stays on screen** (2026-10-19, `lib/keepInView.ts`): after a tap opens a process step,
  an explorer service or an FAQ row, the page scrolls (via `tdsScrollTo`) just enough to show the title and its
  content between header and pill, once the fold has played.
- **The receiver's swipe track grows out of the pill** (2026-10-19): same fill, hard shadow and bottom edge as the
  pill; at rest it is exactly the pill's bottom cap under the receiver, held it widens left on `--lp-ease-spring`
  (`width` + `margin-left`, right end fixed), so the pill becomes an L. No opacity or scale on the track; its shadow
  only while it reaches out; the twin's clip stays wide until it has shrunk back.
- **Hover colours on the floating pill's receiver live in `@media (hover: hover)`**: a touch screen keeps `:hover`
  after a swipe, and the navy hover disc vanished on the navy pill.

### Native pointer (2026-12-08)

The pointer is the system's own. The drawn cursor (arrow, frames hugging controls, halos over cards, controls
leaning towards it) was removed: it lagged the mouse, its frames sat imprecisely and its overlays glitched with the
elements' own motion. Don't bring a drawn cursor or pointer overlay back; elements answer the pointer themselves
(colour, lift). The finder tile's compass needle points at the header logo, re-aimed on scroll in one rAF (2026-12-21, `ui/AssistantCard.astro`). `styles/global/cursor.css` gives clickable controls the hand at zero
specificity; `lib/pointer.test.ts` holds the rule.

### Floating page scroll bar

With a mouse the native bar is switched off in `<head>` (`data-page-scrollbar`), and
`components/PageScrollbar.astro` floats an arrow–thumb–arrow bar over the content, invisible until the pointer is
within 72 px of the right edge.

- `data-state` hidden / shown / active works in CSS alone (also under reduced motion); Motion slides it in and
  widens the thumb and arrows quickly (≤ 0.18 s).
- Navy pill with the hard shadow, bordeaux while held. Hidden, it slides only to the window edge (6 px).
- Touch and `bare` pages keep the native bar.

## Hero

- The hero's **copy** stays plain Astro. The landing page loads React only for the consent banner, chat, the
  service finder (on intent) and the contact form (on view) — see architecture.md.
- **No decoration of its own since 2026-11-03** (`heroDecor.ts` is gone). While `#hero` is on screen and the pointer
  is fine, the page ground's bodies lean toward it (up to 16°/20°) and the planes shift by depth (14/30/52 px);
  one smoothing loop (τ 0.45 s, never a spring per pointer event: a restarted spring loses its velocity) parks when
  settled and eases back to the centre when the hero leaves. Reduced motion: the turned resting pose.
- **The carousel** (`ui/HeroCarousel.astro`, from 64rem; on a phone a hand-turned card in the flow, [design.md](design.md#phones-2026-12-25-asked-for-mobile-view)): a stack since 2026-12-21 (asked for): the front card stands large on the right (width = the room right of `--hero-copy-max` with the next card's strip, or the hero's height, whichever is smaller), the next card waits behind it on the left at 0.6 opacity, 14 % of a card out and 12 % smaller; the stack moves left to right, and a drag to the right brings the next card. seven examples sampled per render. The wheel is one number, its position in cards (`lib/heroWheel.ts`); hand, spring and the own turn all move it and the script writes each card's `--slot`, so a press mid-turn holds the wheel. A swipe of 12 % of a card turns one card; a throw carries further. Only the fade is a CSS transition. No card is ever shown cut off (2026-11-04): the script fades each card to 0 over the last 48 px before the hero's box or the window edge, so cards fade out and in as they turn.
- `npm run audit:perf` measures 390 px and 1440 px and pins the front card's picture (`img`) as the LCP element on both (the H1 until 2026-12-27).

## The service explorer and assistant

- The explorer's navy marker slides behind the open title on desktop.
- **The explorer's cards change places** (2026-10-19, `animateSwitch` in `ui/ServiceExplorer.astro`, plain Web
  Animations): the old card leaves against the direction of travel (200 ms), the new one comes in with it on
  `--lp-ease-spring`, its photo settles from 1.08 and the facts follow 55 ms apart. CSS only holds the end states;
  a new switch cancels the running one.
- The assistant dialog: a segmented progress, questions sliding in from their side (`AnimatePresence` with
  `initial={false}`, focus via a stable callback ref), round answer cards that lift and pop a tick, staggered
  result cards (best fit navy, hand-off CTA pink).
- **The compass in the dialog head turns with the steps** (2026-12-08, CSS in `ServiceAssistant.astro`): the needle
  rests at 35°, then turns to 80°, 125° and 170° for step 2, step 3 and the result, keyed on the finder's
  `data-step`; back turns it back. 600 ms on `--lp-ease-bounce`; reduced motion and the motion switch jump.


- Hero carousel, replaced by the stack on 2026-12-21 (see above). The wheel before (2026-10-12): front card 24vw (`--hc-focus` 0.2), centred on the section's vertical middle
  (`top: 50%` + `translate(0, -50%)`), `--hc-center` 80 % / 77 % from 80rem (≥ 21 px clear of the slogan at
  1024–1920); earlier: `--hc-focus` 0.18 (cos⁸ bump), flatter rim (`--hc-ry` 80svh,
  `--hc-tilt` 0.1), snappy turn (`--hc-turn` 1400ms = `TURN_MS`, rest 11 s); shots are 16:10 and width-fitted, never `cover`-cropped. The left neighbour rises
  under the slogan on the flat rim, so it rests at opacity 0.3 (`data-side`).

## Project cards and the receiver (2026-11-02)

- `ui/ProjectCard.astro` is the one card template. Its hard shadow is a plate at z -28 in the tilt's 3D space, scaled 1.031 to cancel the perspective; `lib/motion/tilt.ts` slides it against the lean with `--tilt-shade-*`. A `box-shadow` on the tilting card leans with it.
- The receiver slides only on a smartphone (`isPhone()`, shorter screen side under 600 px). The track fills pink behind it; elsewhere it is a plain link.
- Tooltips sit at the pointer (`lib/pointerTooltip.ts`, 700 ms rest); a `title` moves to `data-tip` so the native one never opens.
