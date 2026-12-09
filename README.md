# PlayHive — Browser Game Portal

A lightweight, zero-build static web game portal (HTML/CSS/JS) ready for GitHub Pages.

## Games Included

- **Emberfall** (`games/emberfall/`) — Wave-survival action roguelite with permanent Armory upgrades, local leaderboard, and PeerJS WebRTC co-op.
- **Circuit Shift** (`games/circuit-shift/`) — Conduit-routing logic puzzle with 10 curated sectors, over/under bridges, undo, and an Endless 6×6 generator.
- **Apex Drift** (`games/apex-drift/`) — Top-down 3-lap time-trial racer with drift slip physics, boost pads, 3 circuits, and a live personal-best ghost car.
- **Bastion Grid** (`games/bastion-grid/`) — 10-wave tactical tower defense with Sentry, Frost, Mortar, and Arc Coil towers.

## Run Locally

Serve the root folder with any static HTTP server:

    python -m http.server 8099

Then open `http://localhost:8099`.

## AdSense & H5 Rewarded Ads Setup

1. Banner slots and H5 Ad Placement API config live in `assets/portal.js` (`AD_CONFIG`).
2. `ads.txt` is at the root with publisher `pub-3803025185556307`.
3. Empty ad slots stay hidden automatically (`data-ad-ready="false"`). Add your `bottom` 728×90 slot ID and `rewardedUnit` when approved.
4. Ads are live: `data-adbreak-test="on"` has been removed from `index.html` and `AD_CONFIG.testMode = false` in `assets/portal.js` (Emberfall's copy is likewise live and auto-hides its own portal chrome when embedded in the portal iframe).
