# Pigeon CEO: design and validation

Source of truth: `src/game` (the game) and `src/platform` (the protected kit, which owns every
screen, button and read-out). This file describes what is implemented and records how it was checked.
To install, preview and rebuild, see [README.md](README.md): `npm install`, `npm run dev`, `npm run build`.

## Overview

A meme game for a player who gives it a minute: a pigeon in a tie chairs a board meeting and nobody
has noticed. One scene, one verb. The look is a toy boardroom: round, simple shapes, saturated
colours, warm light, and big outlined words. The pigeon's face and tie are always the brightest thing
in the middle of the view, and nothing drawn over the scene may cover them.

| File | Holds |
| --- | --- |
| `src/game/index.ts` | the `GameDefinition`: joins rules, view, camera, read-outs and sound |
| `src/game/meeting.ts` | the rules, with nothing about how they look |
| `src/game/tuning.ts` | every play number, the ranks |
| `src/game/room.ts`, `chart.ts`, `papers.ts` | the room, the wall chart, the papers and aim ring |
| `src/game/pigeon.ts`, `directors.ts`, `guard.ts` | the cast |
| `src/game/materials.ts`, `textures.ts`, `confetti.ts` | surfaces, painted textures, shreds |
| `src/game/overlay.ts`, `audio.ts` | shouted words, all sound |

### The round

Papers slide up the table to the pigeon. Pecking one scores 100 times the applause multiplier (x1 to
x5, at 4, 9, 15 and 22 in a row). From 9 seconds some are yellow reports that need two pecks and pay
double. A paper that gets past is read: the streak resets, the door opens a little further, and the
third brings the bread. Lasting 40 seconds wins. Ranks: Intern, Junior Crumb Analyst (1,200), Middle
Pigeonment (4,000), Vice Pigeon (7,500), Chief Eggsecutive (11,000), Supreme Coo (14,500). A lost
round reads "Former" and the rank.

## Colors

Notation is hex. Kit screens take three from `theme` in `src/game/index.ts`:

| Token | Value | Job |
| --- | --- | --- |
| `accent` | `#ffcf3f` | meter fill, objective bar, action button outline, tagline dot |
| `ink` | `#fff8e6` | read-out text over the scene |
| `surface` | `#1f3b63` | kit surface colour; also the header band on each agenda page |

Kit panels use the kit's own neutral tokens in `src/platform/shell.css` (`--t-ink #232220`,
`--t-card #f8f7f4`, `--t-line #dcdad4`, `--t-mute #6b6862`).

Scene roles: wall `#f0b95c`, table leather `#2f7a5c`, table wood `#a8623a`, carpet `#2c5a63`.
Red `#e3263a` belongs mainly to the tie, the chart arrow and the security sign. Shouted words: white for a
peck, yellow `#ffe14a` for applause, prompts and the countdown, coral `#ff6a55` for a read paper,
crust `#ffd98a` for bread, all outlined in `#17181c`. The words carry the meaning; colour only backs it.

## Typography

- Kit screens: Rubik 400 to 800, embedded in `src/platform/shell.css`. Title `clamp(34px, 5.4vw, 58px)`
  (`clamp(32px, 10vw, 44px)` on an upright phone), headings `clamp(26px, 3.4vw, 34px)`, body and
  buttons 15px, labels 13px.
- In the scene and on the HUD canvas: the system stack `"Arial Black", "Helvetica Neue", Impact,
  sans-serif` (`DISPLAY` in `src/game/textures.ts`) at weight 900. The face therefore varies by device.
- Shouted words are sized from the free area (`unit` in `overlay.ts`, 20 to 46px), times 0.95 to 1.7,
  and shrink until they fit.

## Layout

The camera is fixed (`frame` in `src/game/index.ts`) and blends between two seats by aspect ratio:
wide sits at 42 degrees field of view, low and close; tall opens to 62 degrees and moves up and back so
the table still fits its width and the chart stands above the pigeon. Behind a menu the view turns so
the pigeon stands clear of the panel: beside it when wide, above it when tall.

The overlay is placed every frame from `kit.hud.layout()`. Each word is measured, then shifted and
shrunk to stay inside `free` with an 8px margin; a word that cannot fit is not drawn. The prompt hangs
under the next paper, or over it when there is no room below. Peck words go beside the pigeon.

## Elevation & Depth

Depth comes from the scene: one shadow-casting lamp, a hemisphere light, a generated room environment
and light fog. Shadow size follows `kit.quality`. Overlay words use an outline, not a shadow.

## Shapes

Spheres, capsules and boxes, no sharp detail. `put`, `stretch` and `fuse` in `materials.ts` build all
of it; `fuse` joins still parts by material to keep draw calls down.

## Components

- **Title, pause, settings, controls, end screen, buttons, meter, counters, notice:** the kit's. Set
  them through `kit.hud` and `kit.end`; never redraw them. Focus rings and keyboard paths are the kit's.
- **Shout** (`Overlay.shout`): a short outlined word at a place in the room.
- **Aim ring** (`papers.ts`): white at rest, larger and yellow when a peck would land.
- **Agenda page** (`agendaPaper` in `textures.ts`): navy band and white page, or red band and yellow
  page for a report, with one headline.
- **Surface** (`openShop` in `materials.ts`): `cloth`, `smooth`, `metal`, `printed`.

Reduced motion: no camera shake, a chart that sways at a fifth of the push, a third of the confetti, words that
do not pop, and a softer red light.

## Do's and Don'ts

- Do put numbers in `tuning.ts` and rules in `meeting.ts`, so they can be tested without a screen.
- Do take surfaces from `openShop`, and call `fuse` on new still parts.
- Do place overlay drawing from `kit.hud.layout()`; never copy sizes from the kit's stylesheet.
- Don't cover the pigeon's face, or the headline of the next paper.
- Don't spread red about: it marks the tie, the chart arrow, reports and security (one mug aside).

## Validation

Final source, on Linux with headless Chromium. "Virtual clock" means the exported game ran
unmodified while the test stepped its frames, and pixels were drawn only for screenshots.

| Check | Result |
| --- | --- |
| `npm run build` (source check, then Vite) | passed, 15 files clean |
| `npx tsc --noEmit` | no errors |
| Full rounds from Play to end screen, virtual clock: 390x844 (touch), 1280x720 (keys), 844x390 (idle) | all ended correctly, no console errors, no external requests, no sideways scroll |
| Same on builds one or two small edits earlier: 320x568 (touch), 820x1180 (mouse, reduced motion) | same result |
| Doing nothing | loses in 8.9 s of play |
| Lasting the round | `won: true` at 41.7 s; progress never went down |
| Keyboard, controller (simulated pad), pause and resume | 9 of 9 |
| Touch: tap Play, right thumb, stick, Peck button | 4 of 4 |
| Play again | starts at score 0, full health, every time |
| 300 simulated rounds per skill level | careful player wins 97%, casual 60%, novice 9%, holding Peck without moving 0% |
| Scene cost at 1280x720 | 292 draw calls, 64,200 triangles (the template's sample on its title screen: 377 and 372,088) |

Design probe (`taste.mjs`): 14 of 16. It was run on a copy of the export with GL draw calls switched
off, because its screenshots time out on this machine's software renderer. The two failures are in protected files:

- `share`: `index.html` has a title (set to "Pigeon CEO" by the kit when it starts) but no favicon,
  description, `og:title` or `og:image`.
- `chrome`: the kit's panel has both a border and a shadow (`src/platform/shell.css:158`).

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard path, focus ring on Play, target sizes, reduced motion, colour never alone |
| Layout | Checked: 320, 390, 820, 844x390, 1280 in screenshots; overlay kept inside the free area |
| Writing | Checked: read against the action each line names |
| Typography | Checked: kit scale by probe, scene words by eye |
| Colors | Checked: panel text contrast by probe. Not measured: read-outs over the moving scene |
| UI | Checked: title, play and both end screens in screenshots; pause by behaviour only |

Found and fixed while building:

- HIGH: kit panel hid the pigeon on phones; the view now turns behind menus (`src/game/index.ts`, `frame`).
- MEDIUM: shouted words covered the pigeon's face; they now sit beside it (`src/game/index.ts`, `beside`).
- MEDIUM: the prompt covered the paper's headline; it now hangs clear of it (`src/game/overlay.ts`, `draw`).
- MEDIUM: objective text ran over the wall sign at 320 wide; shorter text, lower sign (`src/game/room.ts`).
- LOW: chart swung out of the desktop view at full wobble; its speed is capped (`src/game/chart.ts`).
- LOW: a results label wrapped on short views; shortened (`src/game/index.ts`).

### Limits

- Frame rate was not measured on real graphics hardware. This machine renders in software at about one
  frame a second, for this game and for the template's sample alike.
- Sound was measured (it plays, and is not silent) but not listened to.
- Not tested: a physical phone, a physical controller, a screen reader, browser zoom.
- The kit's page disables pinch zoom (`index.html`), and at 320x568 its panel covers most of the
  pigeon on the title screen.
