# Pigeon CEO: design and validation

Source of truth: `src/game` (the game) and `src/platform` (the protected kit, which owns every
screen, button and read-out). This file describes what is implemented and records how it was checked.
To install, preview and rebuild, see [README.md](README.md): `npm install`, `npm run dev`, `npm run build`.

## Overview

A meme game for a player who gives it a minute: a pigeon in a tie chairs a board meeting and nobody
has noticed. One scene, one verb. The look is a toy boardroom: round, simple shapes, saturated
colours, warm light, and big outlined words. The room starts out ordinary and ends in space; the
player only ever pecks. What grows is the bird, the paper, the clapping and the words. Every event has a
motion, a sound and a caption (see [Events](#events)).

| File | Holds |
| --- | --- |
| `src/game/index.ts` | the `GameDefinition`: joins rules, view, camera, read-outs and sound |
| `src/game/meeting.ts` | the rules, with nothing about how they look |
| `src/game/tuning.ts` | every play number, the quarters, the ranks |
| `src/game/room.ts`, `chart.ts`, `papers.ts` | the room, the wall chart, the papers and aim ring |
| `src/game/pigeon.ts`, `directors.ts`, `guard.ts` | the cast |
| `src/game/materials.ts`, `textures.ts` | surfaces, painted textures |
| `src/game/confetti.ts`, `impact.ts` | shreds; the ring and light where a peck lands |
| `src/game/overlay.ts`, `audio.ts` | headlines and shouted words, all sound |

### The round

Papers slide up the table to the pigeon. A peck hits everything under the beak. A page scores 100
times the applause multiplier (x1 to x7, at 4, 9, 15, 22, 30 and 40 in a row). From 9 seconds some
are yellow reports that need two pecks (three from Q4) and pay double. A paper that gets past is
read: the streak resets, and the third brings the bread. Lasting 40 seconds wins.

The round is a financial year (`QUARTERS` in `tuning.ts`). Each quarter turns the same joke up:

| From | Caption | Pigeon | Hats | Page | Papers in one shove | Wallpaper | Also |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 s | Q1: ACT NORMAL | x1 | 0 | x1 | 1 | mustard | lift music |
| 8 s | Q2: BIGGER BIRD | x1.17 | 1 | x1.1 | up to 2 | orange | a drum, bigger clapping hands from here on |
| 16 s | Q3: MORE HATS | x1.34 | 2 | x1.2 | up to 2 | apricot | directors rise from their seats, whistles |
| 24 s | Q4: LINE GO UP | x1.52 | 3 | x1.3 | up to 3 | pink | sunglasses, the arrow leaves the chart, the building takes off and sways, money, a bass |
| 31.5 s | Q5 IS NOT REAL | x1.72 | 5 | x1.4 | up to 4 | gone: open space with toast in it | floating directors, the chart spins, a theremin |
| 33.4 s | PECK IT TO BITS! | | | | | | the annual report, as wide as the table: 18 pecks |

The beak reaches further by the same factor as the pigeon's size, and the bread grows with it.

Ranks (`RANKS`): Intern, Crumb Analyst (1,500), Middle Pigeonment (5,000), Vice Pigeon (14,000),
Chief Eggsecutive (31,000), Supreme Coo (41,500). A new rank is announced in play, the "Next" meter
shows the way to the one after, and the end screen gives the rank, its own verdict line and the points short of the next.
A lost round reads "Former" and the rank.

### Events

| Event | Motion | Sound | Caption |
| --- | --- | --- | --- |
| Peck lands | bird squashes, hats stay in the air, mugs hop, founder swings, shreds, ring, light | tear, a note that climbs with the streak, chart spring | a shout, the points, or COO!! |
| Peck misses | the same, smaller | beak on wood | TOK!, THAT IS A TABLE! |
| Several at once | bigger burst | stacked tears | DOUBLE PECK! and up |
| Applause | hands grow and speed up | crowd loop, whistles from Q3 | CLAP!, WOOO!, BRAVO! and APPLAUSE x2 to x7 |
| New quarter or rank | confetti, shake | slide and stab, or a rising chord | the headline |
| Paper read | red light, door opens, the sign jumps, a director holds the page up | gasp and door | THEY READ IT!, LAST CHANCE!, IT IS A PIGEON! |
| Bread | thrown, scatters, eaten | whoosh and thud, the band stops | BREAD!! |
| A director speaks | | trombone mumble, as long as the line | the kit's notice |
| Last five seconds | | tick | the number |
| Walking | waddle, head bob, on every input | small taps | |

## Colors

Notation is hex. Kit screens take three from `theme` in `src/game/index.ts`:

| Token | Value | Job |
| --- | --- | --- |
| `accent` | `#ffcf3f` | meter fill, objective bar, action button outline, tagline dot |
| `ink` | `#fff8e6` | read-out text over the scene |
| `surface` | `#1f3b63` | kit surface colour; also the header band on each agenda page |

Kit panels use the kit's own neutral tokens in `src/platform/shell.css` (`--t-ink #232220`,
`--t-card #f8f7f4`, `--t-line #dcdad4`, `--t-mute #6b6862`).

Scene roles: wallpaper by quarter `#f0b95c`, `#f5a64e`, `#f7925f`, `#f07a86`, `#8a5fd0` (`paint` in
`src/game/room.ts`), then `deepSpace` in `textures.ts` (`#0d0b33` to `#8c2f8f`), table leather `#2f7a5c`, table wood `#a8623a`, carpet `#2c5a63`.
Red `#e3263a` belongs mainly to the tie, the chart arrow and the security sign. Shouted words: white for a
peck and for applause, yellow `#ffe14a` for a new quarter, prompts and the countdown, mint `#8ff0c8` for a
rank or several papers at once, coral `#ff6a55` for a read paper and the annual report, crust `#ffd98a` for bread, cream `#ffe9b8` for clapping, grey-blue `#c9d3e0` for a missed peck, all outlined in `#17181c`. The words carry the meaning; colour only backs it.

## Typography

- Kit screens: Rubik 400 to 800, embedded in `src/platform/shell.css`. Title `clamp(34px, 5.4vw, 58px)`
  (`clamp(32px, 10vw, 44px)` on an upright phone), headings `clamp(26px, 3.4vw, 34px)`, body and
  buttons 15px, labels 13px.
- In the scene and on the HUD canvas: the system stack `"Arial Black", "Helvetica Neue", Impact,
  sans-serif` (`DISPLAY` in `src/game/textures.ts`) at weight 900. The face therefore varies by device.
- Everything is sized from the free area (`unit` in `overlay.ts`, 20 to 46px). Headlines are up to 2.3
  units, on one line, or two of like length where the view is narrow. Shouted words are 0.62 to 2.2
  units. All shrink until they fit.

## Layout

`frame` in `src/game/index.ts` blends the camera between two seats by aspect ratio: wide sits at 42
degrees field of view, low and close; tall opens to 62 degrees and moves up and back so the table
still fits its width and the chart stands above the pigeon. As the pigeon grows the camera rises and
widens a little, and it leans in on each peck. Behind a menu the view turns so the pigeon stands
clear of the panel: beside it when wide, above it when tall.

The game's name hangs on the wall over the chart and is in view from the first second at every size
checked. Headlines cross it for a second or two; hats and the spinning chart can cover part of it late in a round.

The overlay is placed every frame from `kit.hud.layout()`. The headline takes the top of `free`. The
countdown stands under it, in the middle when upright and to the right otherwise, where it is clear of
the pigeon's face. The prompt hangs under the next paper once that paper is in view (or over it when there
is no room below). Peck words start at the pigeon's side and move with it; clapping words come from the far side of the table. Each word is shifted and shrunk to stay inside `free`
with an 8px margin; a word that cannot fit is not drawn.

## Elevation & Depth

Depth comes from the scene: one shadow-casting lamp, a soft fill from behind the camera, a hemisphere light, a small light that glows where a peck lands, a generated room environment
and light fog. `kit.quality` sets shadows (none on low), shadow size and the amount of confetti. Overlay words use an outline, not a shadow.

## Shapes

Spheres, capsules and boxes, no sharp detail. `put`, `stretch` and `fuse` in `materials.ts` build all
of it; `fuse` joins still parts by material to keep draw calls down.

## Components

- **Title, pause, settings, controls, end screen, buttons, meter, counters, notice:** the kit's. Set
  them through `kit.hud` and `kit.end`; never redraw them. Focus rings and keyboard paths are the kit's.
- **Headline** (`Overlay.banner`): one at a time, across the top, for what everyone should notice. Up to
  four words. A `loud` one clears the queue.
- **Shout** (`Overlay.shout`): a short outlined word at a place in the room. Give words that come fast
  the same `tag`, so a new one replaces the last, `lean` to grow away from the pigeon, and `carry` to follow it.
- **Impact** (`Impact.hit` in `impact.ts`): a ring and a glow on the table, for anything that lands.
- **Thump** (`Room.thump` in `room.ts`): mugs hop and the portrait swings. Call it for anything that hits the table.
- **Remark** (`remark` in `index.ts`): a director's line, shown by the kit and mumbled by a trombone. Use it instead of `kit.hud.say`.
- **Sound bus** (`audio.ts`): music, effects and crowd meet in one compressor before `kit.audio.out`. Connect new sounds to `effects`.
- **Aim ring** (`papers.ts`): white at rest, larger and yellow when a peck would land.
- **Agenda page** (`agendaPaper` in `textures.ts`): navy band and white page, or red band and yellow
  page for a report, with one headline.
- **Surface** (`openShop` in `materials.ts`): `cloth`, `smooth`, `metal`, `printed`.

Reduced motion: no camera shake, lean or sway, hats that stay on, mugs that hop a quarter as high, still stars, a chart that sways at a fifth of the push and never spins, a third of
the confetti, words that do not pop, a quarter of the peck light, and a softer red light. The pigeon
still grows and the directors still float.

## Do's and Don'ts

- Do make things more absurd by adding to a quarter in `QUARTERS`. Don't add a second thing to do.
- Do put numbers in `tuning.ts` and rules in `meeting.ts`, so they can be tested without a screen.
- Do take surfaces from `openShop`, and call `fuse` on new still parts.
- Do place overlay drawing from `kit.hud.layout()`; never copy sizes from the kit's stylesheet.
- Don't cover the pigeon's face, or the headline of the next paper.
- Don't spread red about: it marks the tie, the chart arrow, reports and security (one mug aside).

## Validation

Stage 3, final source, on Linux with headless Chromium. "Stepped" means the delivered export ran
unmodified while the test stepped its frames; pixels were drawn (in software) only for pictures. A scripted
player steers and pecks through real key events.

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passed, 16 files clean |
| `npx tsc --noEmit` | no errors |
| Stepped rounds from Play to the end screen: 1280x720, 390x844, 844x390, 320x568, 1280x720 with reduced motion, and 844x390 doing nothing | 6 of 6 ended correctly; no console errors, no outside requests |
| Every word drawn on the overlay in those rounds, against the view and the kit's pieces | none left the view, none covered a kit piece |
| Inputs, 23 checks: Enter to start, A and D, arrows, Space, P, Resume, Play again; mouse click and mouse move; touch thumb, slide and Peck button at both phone sizes; controller stick and A | 23 of 23 |
| Doing nothing | loses in about 8 s of play |
| Lasting the round | ends at 41.9 s |
| 300 simulated rounds per skill level | wins: careful 100%, casual 100%, novice 35%, holding Peck without moving 0%; median score 40,550, 39,750, 15,700, 300 |
| Sound over a whole round in real time, default volume | average level rises from 0.066 to 0.106; highest peak 0.78, nothing clipped |
| Game code per frame, drawing calls stubbed | 3.2 ms median, 17 ms at the 99th percentile |
| Scene cost at 1280x720 | about 300 to 350 draw calls and 68,000 triangles; 137 and 29,000 on the title at low quality |
| Quality switched to low, high and medium in Settings | shadows follow, no errors |

The sound, simulation and quality rows were measured one small edit before the final build (it moved the
countdown); the build, typecheck, rounds, words, inputs and probe rows are of the final export.

Design probe (`taste.mjs`): 15 of 16, on a copy of the final export that stops drawing the 3D view after its
first frames, because the probe's screenshots time out on this machine's software renderer. The failure is
`chrome`: the kit's panel has both a border and a shadow (`src/platform/shell.css`, protected).

`share` passes because the delivered `dist/index.html` has a title, description, favicon and Open
Graph tags added after the build, and `dist/og.jpg` is a frame of the game. The template's own
`index.html` is protected, so a rebuild writes a bare head again (see README.md).

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard path, target sizes (probe; Peck is 76x68 upright and 72x46 on its side), reduced motion, no meaning by colour alone, no fast flashing by reading the code |
| Layout | Checked: pictures at 320, 390, 844x390 and 1280; overlay measured against the kit's pieces |
| Writing | Checked: every caption, the briefing, verdicts and end lines, in place |
| Typography | Checked: kit scale by probe, scene words by eye |
| Colors | Checked: panel text contrast by probe. Not measured: read-outs over the moving scene |
| UI | Checked: title, play and end screens in pictures; pause and settings by behaviour only |

Found and fixed in this stage:

- MEDIUM: the first prompt hung over an empty table before any paper was in view (`src/game/overlay.ts`, `draw`).
- MEDIUM: a missed peck had no caption and hardly a sound (`src/game/index.ts`, `whiffed`; `src/game/audio.ts`, `whiff`).
- MEDIUM: the hats hid the pigeon on every peck; they now hang in the air while the head goes down (`src/game/pigeon.ts`).
- MEDIUM: long peck words and, in a wide view, the countdown covered the pigeon's face (`src/game/overlay.ts`).
- MEDIUM: a mouse or a thumb slid the pigeon along with no walk; it now waddles on every input (`src/game/index.ts`, `was`).
- MEDIUM: "in space" showed only through one small window; the wallpaper now gives way to it (`src/game/room.ts`).
- LOW: the near directors were dim (`fill` in `src/game/room.ts`); the opening was slow and quiet (`src/game/tuning.ts`, `src/game/audio.ts`).
- LOW: the points to the next rank wrapped on a phone on its side (`src/game/index.ts`, `finished`).

### Limits

- Frame rate was not measured on real graphics hardware; this machine renders in software. The scene cost
  above is modest for a laptop, but the 30 frames a second target rests on that, not on a measurement.
- Sound levels were measured, but nobody listened to it.
- The test machine lacks Arial Black, so words were checked in DejaVu Sans Bold. Words are measured before they are drawn, so they fit in any face.
- The simulated players have steady hands, so real win rates will be lower.
- Not tested: a physical phone, a physical controller, a screen reader, browser zoom.
- The kit's page disables pinch zoom (`index.html`). The kit places its notice line over the lower table on a
  wide view, where it can cross the next paper for a moment.
- `og:image` is a relative address, since the site's own address is not known; some services want a full one.
