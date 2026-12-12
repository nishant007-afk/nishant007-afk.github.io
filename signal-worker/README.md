# Emberfall signaling server (optional, for reliable multiplayer)

The game uses WebRTC (PeerJS) for multiplayer. Peers only need a tiny
signaling relay to introduce each other; all game traffic is peer-to-peer.
By default the game uses the public PeerJS broker. This Worker replaces it
with your own, so joins don't depend on a public demo service.

## Deploy (one time, ~2 minutes)

Requires a free Cloudflare account.

```
cd signal-worker
npx wrangler login
npx wrangler deploy
```

Wrangler prints your worker URL, e.g.
`https://emberfall-signal.<your-account>.workers.dev`.

## Point the game at it

In `../games/emberfall/data/config.js`, set:

```
multiplayer: {
  signalHost: 'emberfall-signal.<your-account>.workers.dev',
  ...
}
```

Then commit/push as usual. Empty `signalHost` keeps the public broker.

## Reliable TURN (for symmetric carrier NATs)

Demo TURN servers are unreliable; for phones on carrier NAT, enable
Cloudflare Calls TURN (free tier is generous):

1. Cloudflare dashboard → **Calls** → **TURN** → create a key (note its ID).
2. Dashboard → **My Profile → API Tokens** → Create Token → custom token with
   **Account → Cloudflare Calls → Edit** permission (note the token value).
3. Store both as worker secrets (never commit them):

```
npx wrangler secret put TURN_KEY_ID
npx wrangler secret put TURN_API_TOKEN
```

4. `GET /api/turn` now returns ephemeral credentials; the game fetches them
   on load and prepends them to its ICE server list. Until secrets are set
   the endpoint returns an empty list and the game uses its built-in demo
   TURN servers from `games/emberfall/data/config.js`.

## Notes

- Free tier is plenty: signaling messages are tiny and infrequent.
- TURN is separate: the game ships STUN + demo TURN servers in config.
  For guaranteed relay on symmetric carrier NATs, add your own TURN
  credentials to `multiplayer.iceServers` in the same config file
  (e.g. a Metered/Cloudflare Calls TURN key — never commit real secrets
  to a public repo; use a restricted TURN key if you add one).
- The guest's second join attempt automatically switches to TURN-relay-only,
  which covers symmetric-NAT phones when TURN servers respond.
