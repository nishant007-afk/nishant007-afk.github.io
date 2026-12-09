# PlayHive Browser Games — Engineering Rules

These rules are non-negotiable for all browser-game work in this project
(the PlayHive portal and the games under `games/<slug>/`). Legacy
single-file games migrate incrementally: any game touched for a feature,
fix, or polish pass must move toward this structure in the same change,
without breaking the deployed zero-build GitHub Pages site.

## Installed game skills

Installed with the skills CLI into `.agents/skills/` at the workspace root
(`C:\xampp\htdocs\.agents\skills\`):

- `gamedev-skills/awesome-gamedev-agent-skills` → `router`,
  `ai-behavior-trees-utility-ai`
- `openai/plugins` → `game-studio` (stack selection + workflow planning;
  load it via the `router` skill before building anything new)

Plus the pre-existing global skills under `~/.agents/skills/`
(`pixel-art`, `game-developer`, `find-skills`, …). Use `find-skills` to
discover more, and verify install counts/source reputation before
recommending or installing an unknown skill.

## 1. Data-Driven Design

- Never hardcode entity stats, enemy waves, level layouts, dialogue, or
  tuning constants inside gameplay or render files.
- All game data lives in external data/config files:
  `games/<slug>/data/config.js` assigning a namespaced global
  (e.g. `window.BASTION_CONFIG`) in this zero-build static site, or
  JSON/TS schemas if a game adopts a bundler.
- Gameplay code reads data from those objects only. Balancing a game
  must be a data-only diff.

## 2. Simulation vs. Renderer Split

- Core game state, simulation/update math, timers, collision, and
  serializable save data must be completely decoupled from rendering
  code (Phaser, PixiJS, Three.js, or `<canvas>`).
- Simulation code must not reference canvas/DOM/renderer APIs; the
  renderer reads state and draws it. This keeps the sim testable in
  Node and portable between renderers.

## 3. Action-Mapped Input & DOM UI

- Bind raw keyboard/mouse/touch events to named semantic actions
  (`move`, `jump`, `attack`, `interact`, `pause`, `sendWave`, …) in one
  input layer (e.g. a `KEY_ACTIONS` table). Gameplay code consumes
  actions, never raw key codes.
- Build menus, dialogs, and HUD in clean HTML/CSS overlays on top of
  the canvas. Do not draw UI text/menus on the canvas (world-space
  floating combat text is fine).

## 4. Modular Architecture

- Use explicit state machines for game flow (menu/playing/paused/
  gameover) and for entities with distinct behaviors.
- Use object pools for repeated spawns (projectiles, particles,
  enemies, pickups) instead of allocate-and-discard churn.
- Use a small event/signal bus for cross-system communication
  (e.g. enemy killed → economy/UI/audio) instead of scattered
  cross-references.
- Separate concerns into data / simulation / input / render / UI
  modules as each game grows; ES modules when a build step is adopted.

## 5. Live Browser Verification (mandatory, before finishing)

1. Start the local dev server (site root:
   `python -m http.server 8099`, or XAMPP Apache at
   `http://localhost/<repo-folder>/`).
2. Open the game with `agent-browser` in its own session.
3. Check the browser console for runtime and 404 errors (assets/data
   files included).
4. Simulate real player inputs (clicks/keys) to reach gameplay.
5. Take a screenshot and visually confirm the scene renders properly.

No feature is done until this passes. Syntax checks alone do not count.

## Project specifics

- This repo is the live PlayHive site, deployed by GitHub Pages from
  `main` with no build step. Keep every game runnable as plain static
  files served over HTTP (no `fetch()`-only data loads that break
  `file://` unless a build step is explicitly adopted).
- Portal registry lives in `assets/portal.js` (`GAMES` list): update a
  game's title/description/controls/tips there when its play or
  controls change, and report stats via `window.PlayHiveReportStats`.
- Ad config stays in the game data files (`testMode: false` = live);
  keep publisher IDs consistent with each game's `ads.txt`.
- The mirror copy in `C:\xampp\htdocs\playhive-portal\` must be synced
  for any game change (same files, hash-identical).
- Commits: Conventional Commits, review the diff, verify in-browser,
  then commit and push `main`; confirm the GitHub Pages build succeeds
  and the live URL serves the new build before calling it shipped.
- New standalone games default to Phaser + TypeScript + Vite in their
  own folder with a framework-free simulation core (per `game-studio` /
  `router` stack selection), unless zero-build site constraints dictate
  vanilla JS/PixiJS/Three.js — record the decision in the game README.
