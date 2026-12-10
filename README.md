# Emberfall

The last flame against the hungry dark. Survive escalating shadow swarms,
harvest starlight, draft boons, and spend Stardust in the Armory on
permanent upgrades. Solo or co-op with friends.

Play online: https://nishant007-afk.github.io/

## Run locally

Serve the repo root with any static file server, for example:

    python -m http.server 8099

Then open http://localhost:8099 — the root page loads the game
(`games/emberfall/`) fullscreen. Gameplay code reads its tuning from
`games/emberfall/data/config.js`; see `AGENTS.md` for the engineering
rules every game in this repo follows.

## Notes

- This site is intentionally just Emberfall for now. The earlier
  multi-game portal and the other game folders remain in the repo
  history/folders but are not linked from the root page.
- `ads.txt` at the root serves AdSense verification for the domain.
