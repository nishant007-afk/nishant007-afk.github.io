// Emberfall signaling server — a tiny PeerJS-protocol relay on Cloudflare.
// Browsers connect here (instead of the public PeerJS broker) only to exchange
// WebRTC offers/answers/candidates; game traffic stays peer-to-peer.
// Deploy: see README.md in this folder. No secrets, no database.

export class SignalHub {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }



  socketsById() {
    if (this._sockMap) return this._sockMap; // cached; invalidated on upgrade/close (was rebuilt per relayed message)
    const map = new Map();
    for (const ws of this.ctx.getWebSockets()) {
      let att = null;
      try { att = ws.deserializeAttachment(); } catch (e) {}
      if (att && att.id) map.set(att.id, ws);
    }
    this._sockMap = map;
    return map;
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/api/turn') return this.handleTurn(request);
    if (url.pathname === '/api/scores') return this.handleScores(request, url);
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Emberfall signaling server. Connect a PeerJS client here.', { status: 200 });
    }
    let id = url.searchParams.get('id') || '';
    // PeerJS clients created without an explicit id connect with id=null and
    // expect the server to assign one (returned in the OPEN payload), exactly
    // like the official broker. Without this, every such peer registers as
    // the literal id "null" and collides with each other.
    const ID_OK = /^(emberfall-[a-z0-9]{6}|emberfall-pub-[1-6]|guest-[a-z0-9]{8,16}|[a-z0-9]{16,32})$/;
    if (!id || id === 'null' || id === 'undefined' || !ID_OK.test(id)) {
      const buf = new Uint8Array(16);
      crypto.getRandomValues(buf);
      id = Array.from(buf, (b) => '0123456789abcdefghijklmnopqrstuvwxyz'[b % 36]).join('');
    }
    const existing = this.socketsById().get(id);
    if (existing) {
      // Same-id takeover (PeerJS auto-reconnect after a drop), rate-limited per id
      // so a hostile client can't loop-evict a room: max 3 takeovers/minute/id.
      const now = Date.now();
      this.takeoverLog = this.takeoverLog || new Map();
      const hits = (this.takeoverLog.get(id) || []).filter((t) => now - t < 60000);
      if (hits.length >= 3) return new Response('takeover rate limited', { status: 429 });
      hits.push(now);
      this.takeoverLog.set(id, hits);
      try { existing.close(4000, 'replaced'); } catch (e) {}
    }
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id });
    this._sockMap = null; // invalidate socket cache (new registration)
    try { server.send(JSON.stringify({ type: 'OPEN', payload: { id } })); } catch (e) {}
    return new Response(null, { status: 101, webSocket: client });
  }

  // Ephemeral Cloudflare Calls TURN credentials for browsers (cached 6h).
  // Inert until TURN_KEY_ID / TURN_API_TOKEN secrets are set (see README).
  async handleTurn(request) {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const env = this.env || {};
    // Preferred: Xirsys dynamic credentials (free tier), fetched server-side so
    // the channel secret never ships to browsers.
    if (env.XIRSYS_IDENT && env.XIRSYS_SECRET && env.XIRSYS_CHANNEL) {
      try {
        const now = Date.now();
        const cached = await this.ctx.storage.get('turnCredsV2');
        if (cached && cached.expires > now + 60000) return json({ iceServers: cached.iceServers });
        const auth = btoa(env.XIRSYS_IDENT + ':' + env.XIRSYS_SECRET);
        const r = await fetch(`https://global.xirsys.net/_turn/${encodeURIComponent(env.XIRSYS_CHANNEL)}?webrtc=1`, {
          method: 'PUT',
          headers: { Authorization: 'Basic ' + auth, 'Content-Type': 'application/json' },
          body: '{}',
        });
        const data = await r.json();
        const servers = (data && data.v && data.v.iceServers) || (data && data.o && data.o.iceServers) || null;
        if (servers && servers.length) {
          // Cache only 30min: dynamic TURN credentials expire on Xirsys's
          // clock, and serving expired creds makes ICE fail everywhere.
          await this.ctx.storage.put('turnCredsV2', { iceServers: servers, expires: now + 30 * 60 * 1000 });
          return json({ iceServers: servers });
        }
        return json({ iceServers: [] });
      } catch (e) {
        return json({ iceServers: [] });
      }
    }
    if (!env.CF_ACCOUNT_ID || !env.TURN_KEY_ID || !env.TURN_API_TOKEN) return json({ iceServers: [] });
    try {
      const now = Date.now();
      const cached = await this.ctx.storage.get('turnCredsV2');
      if (cached && cached.expires > now + 60000) return json({ iceServers: cached.iceServers });
      // (old 6h caches from before this fix may still be served until expiry;
      // the client retry path refetches per page load, and TURN creds also
      // work past nominal cache expiry in most cases — 30min going forward.)
      const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/calls/turn/keys/${env.TURN_KEY_ID}/credentials`, {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + env.TURN_API_TOKEN, 'Content-Type': 'application/json' },
        body: '{}',
      });
      const data = await r.json();
      if (!data.success || !data.result || !data.result.iceServers) return json({ iceServers: [] });
      await this.ctx.storage.put('turnCredsV2', { iceServers: data.result.iceServers, expires: now + 30 * 60 * 1000 });
      return json({ iceServers: data.result.iceServers });
    } catch (e) {
      return json({ iceServers: [] });
    }
  }

  async handleScores(request, url) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Token',
    };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const store = this.ctx.storage;
    const load = async () => (await store.get('scores')) || [];
    const clampNum = (v, max) => {
      const n = Math.floor(Number(v));
      return Number.isFinite(n) ? Math.max(0, Math.min(max, n)) : 0;
    };
    if (request.method === 'GET') {
      return json(await load());
    }
    if (request.method === 'DELETE') {
      // Admin-only: requires SCORE_ADMIN_TOKEN secret + matching header. Disabled when unset.
      const tok = this.env && this.env.SCORE_ADMIN_TOKEN;
      if (!tok || request.headers.get('x-admin-token') !== tok) return json({ error: 'unauthorized' }, 403);
      const id = url.searchParams.get('id') || '';
      const scores = (await load()).filter((s) => s.id !== id);
      await store.put('scores', scores);
      return json({ ok: true });
    }
    if (request.method === 'POST') {
      const now = Date.now();
      let body;
      try { body = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400); }
      const id = String((body && body.id) || '').slice(0, 40);
      if (!id) return json({ error: 'id required' }, 400);
      // Per-key rate limit (ip+id): one spammer must not exhaust the budget for every player.
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      const key = ip + ':' + id;
      this.postKeys = this.postKeys || new Map();
      const hits = (this.postKeys.get(key) || []).filter((t) => now - t < 60000);
      if (hits.length >= 10) return json({ error: 'rate limited' }, 429);
      hits.push(now);
      this.postKeys.set(key, hits);
      const entry = {
        id,
        name: (String((body && body.name) || 'Flame').replace(/[<>&"']/g, '').trim().slice(0, 14) || 'Flame'),
        time: clampNum(body && body.time, 604800),
        kills: clampNum(body && body.kills, 200000),
        level: clampNum(body && body.level, 200),
        wave: clampNum(body && body.wave, 300),
      };
      if (entry.time < 1) return json({ error: 'time too small' }, 400);
      // Serialize load-modify-put so concurrent POSTs can't lose updates across awaits.
      this._scoreChain = (this._scoreChain || Promise.resolve()).then(async () => {
        const scores = await load();
        const existing = scores.findIndex((s) => s.id === id);
        const better = (a, b) => (a.wave - b.wave) || (a.time - b.time) || (a.kills - b.kills);
        if (existing >= 0) {
          if (better(entry, scores[existing]) > 0) scores[existing] = entry; // never let a forged POST lower/overwrite a better run
        } else scores.push(entry);
        scores.sort((a, b) => (b.wave - a.wave) || (b.time - a.time) || (b.kills - a.kills));
        const top = scores.slice(0, 50);
        await store.put('scores', top);
        return top.findIndex((s) => s.id === id) + 1;
      });
      const rank = await this._scoreChain;
      return json({ ok: true, rank });
    }
    return json({ error: 'method not allowed' }, 405);
  }

  async webSocketMessage(ws, message) {
    let msg;
    try { msg = JSON.parse(message); } catch (e) { return; }
    if (!msg || !msg.type) return;
    let att = null;
    try { att = ws.deserializeAttachment(); } catch (e) {}
    const myId = att && att.id;
    if (msg.type === 'HEARTBEAT' || msg.type === 'ping') {
      try { ws.send(JSON.stringify({ type: msg.type })); } catch (e) {}
      return;
    }
    const dst = msg.dst;
    if (!dst) return;
    const target = this.socketsById().get(dst);
    if (target && target !== ws) {
      try { target.send(JSON.stringify({ type: msg.type, src: myId, dst, payload: msg.payload })); } catch (e) {}
    }
  }

  async webSocketClose(ws) {
    this._sockMap = null; // invalidate socket cache
    let att = null;
    try { att = ws.deserializeAttachment(); } catch (e) {}
    const gone = att && att.id;
    if (!gone) return;
    // A stale socket replaced by a same-id reconnect must not broadcast LEAVE
    // for the live registration.
    const current = this.socketsById().get(gone);
    if (current && current !== ws) return;
    for (const other of this.ctx.getWebSockets()) {
      if (other !== ws) {
        try { other.send(JSON.stringify({ type: 'LEAVE', src: gone })); } catch (e) {}
      }
    }
  }

  async webSocketError(ws) {
    return this.webSocketClose(ws);
  }
}

export default {
  async fetch(request, env) {
    const stub = env.SIGNAL.get(env.SIGNAL.idFromName('emberfall-signal-v1'));
    return stub.fetch(request);
  },
};
