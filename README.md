# Pigeon CEO

You are a pigeon in a tie chairing a board meeting, and nobody has noticed. Peck the agenda papers
before a human reads one. 40 seconds a round, then a rank from Intern to Supreme Coo.

The game is `src/game`; the rest of the repository is the Tokies template described below.

```bash
npm install
npm run dev                   # play it while working on it
npm run build                 # read the source, then rebuild dist/
npx vite preview              # serve the built dist/
npx tsc --noEmit              # typecheck
```

`dist/` is a static site with relative addresses: any web server can host it from any folder. The
delivered `dist/index.html` also has a title, description, favicon and share tags in its head, and
`dist/og.jpg` is the share picture. They were added after the build because the template's
`index.html` is protected. `npm run build` empties `dist/`, so to keep them, put `og.jpg` and those
head lines back afterwards.

Play: move with the mouse, A and D, the arrow keys, a thumb or a controller stick. Peck with a click, Space,
F, the Peck button or A on a controller.

Last checked with the final source: the build and the typecheck pass, six full rounds from 320 to 1280 wide
(one with reduced motion, one doing nothing) ran from Play to the end screen with no console errors, and all 23
checks of keyboard, mouse, touch and controller passed. The frame rate was not measured on real graphics
hardware. How each check was made, and what was not checked, is in [DESIGN.md](DESIGN.md#validation).

## The template: Tokies game template

A Vite + Three.js starting point for the browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

One kit serves every kind of game. The brief of each job says which kind it is building
(an adventure, an arcade game, a joke game, a puzzle, a calm place, or whatever its
creator described) and with that how long a run is, how it ends and what it is scored on.

The template's sample game, Lamplight, has been replaced here by Pigeon CEO.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` first reads `src/game` the way the publisher will (`scan/check.mjs`) and
stops, naming the file, the line and the reason, if the publisher would refuse the source.
`npm run check` runs that reading alone. It takes a few seconds and uses no network.

## How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `scan` is the publisher's reading of the source, for the build to run first. It is
  read-only, and the publisher runs its own copy whatever is here.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

## Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The job's brief sets the shape of a run: how long it lasts, how it ends, and what
  happens to a player who does nothing. Where a brief says nothing, the shape is the
  sample's: 3D, a goal that can be won and lost, 3 to 8 minutes, and a player who does
  nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`, no shader uniform set through
  `pass.uniforms` or `material.uniforms`, plain ASCII outside comments.
  TEMPLATE_RULES.md has the list, and `npm run build` runs the same reading.
- The game is scored for quality on the lines its brief names (for an adventure:
  world, play, feel, sound, presentation, fit) and must reach the bar on every one.
