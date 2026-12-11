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

## Notes

- Free tier is plenty: signaling messages are tiny and infrequent.
- TURN is separate: the game ships STUN + demo TURN servers in config.
  For guaranteed relay on symmetric carrier NATs, add your own TURN
  credentials to `multiplayer.iceServers` in the same config file
  (e.g. a Metered/Cloudflare Calls TURN key — never commit real secrets
  to a public repo; use a restricted TURN key if you add one).
- The guest's second join attempt automatically switches to TURN-relay-only,
  which covers symmetric-NAT phones when TURN servers respond.
