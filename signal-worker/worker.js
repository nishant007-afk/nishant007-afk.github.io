// Emberfall signaling server — a tiny PeerJS-protocol relay on Cloudflare.
// Browsers connect here (instead of the public PeerJS broker) only to exchange
// WebRTC offers/answers/candidates; game traffic stays peer-to-peer.
// Deploy: see README.md in this folder. No secrets, no database.

export class SignalHub {
  constructor(ctx) {
    this.ctx = ctx;
  }



  socketsById() {
    const map = new Map();
    for (const ws of this.ctx.getWebSockets()) {
      let att = null;
      try { att = ws.deserializeAttachment(); } catch (e) {}
      if (att && att.id) map.set(att.id, ws);
    }
    return map;
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/api/scores') return this.handleScores(request, url);
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Emberfall signaling server. Connect a PeerJS client here.', { status: 200 });
    }
    let id = url.searchParams.get('id') || '';
    // PeerJS clients created without an explicit id connect with id=null and
    // expect the server to assign one (returned in the OPEN payload), exactly
    // like the official broker. Without this, every such peer registers as
    // the literal id "null" and collides with each other.
    if (!id || id === 'null' || id === 'undefined') {
      id = 'xxxxxxxxxxxxxxxx'.replace(/x/g, () => '0123456789abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 36)]);
    }
    const existing = this.socketsById().get(id);
    if (existing) {
      // Same id reconnecting (PeerJS clients auto-reconnect signaling with the
      // same id after a drop): take over from the stale socket, like the
      // public broker's token reconnect, instead of rejecting the handshake.
      try { existing.close(4000, 'replaced'); } catch (e) {}
    }
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id });
    try { server.send(JSON.stringify({ type: 'OPEN', payload: { id } })); } catch (e) {}
    return new Response(null, { status: 101, webSocket: client });
  }

  async handleScores(request, url) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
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
      const id = url.searchParams.get('id') || '';
      const scores = (await load()).filter((s) => s.id !== id);
      await store.put('scores', scores);
      return json({ ok: true });
    }
    if (request.method === 'POST') {
      const now = Date.now();
      this.postTimes = (this.postTimes || []).filter((t) => now - t < 60000);
      if (this.postTimes.length >= 10) return json({ error: 'rate limited' }, 429);
      let body;
      try { body = await request.json(); } catch (e) { return json({ error: 'bad json' }, 400); }
      const id = String((body && body.id) || '').slice(0, 40);
      if (!id) return json({ error: 'id required' }, 400);
      const entry = {
        id,
        name: (String((body && body.name) || 'Flame').replace(/[<>&"']/g, '').trim().slice(0, 14) || 'Flame'),
        time: clampNum(body && body.time, 604800),
        kills: clampNum(body && body.kills, 1000000),
        level: clampNum(body && body.level, 10000),
        wave: clampNum(body && body.wave, 10000),
      };
      if (entry.time < 1) return json({ error: 'time too small' }, 400);
      this.postTimes.push(now);
      const scores = await load();
      const existing = scores.findIndex((s) => s.id === id);
      if (existing >= 0) scores[existing] = entry; else scores.push(entry);
      scores.sort((a, b) => (b.wave - a.wave) || (b.time - a.time) || (b.kills - a.kills));
      const top = scores.slice(0, 50);
      await store.put('scores', top);
      return json({ ok: true, rank: top.findIndex((s) => s.id === id) + 1 });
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
