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
    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('Emberfall signaling server. Connect a PeerJS client here.', { status: 200 });
    }
    let id = url.searchParams.get('id') || '';
    if (!id) id = 'p' + Math.random().toString(36).slice(2, 14);
    if (this.socketsById().has(id)) {
      return new Response('ID is taken', { status: 409 });
    }
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id });
    try { server.send(JSON.stringify({ type: 'OPEN' })); } catch (e) {}
    return new Response(null, { status: 101, webSocket: client });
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
