// Emberfall tactical minimap renderer (extracted from index.html).
// Pure-ish: all game state arrives via the context object C.
window.EMBERFALL_MINIMAP = function (C) {
  const { mmctx, minimap, state, mapVisible, mapBig, player, remotes, enemies, gems, pickups, ponds, paths, braziers, lanterns, COVER, SHRINES, eventMark, pings, WORLD, WX, WY, cam, VIEW_W, VIEW_H, FLAME_COLORS, dist2, clamp, localCol } = C;
  if (state !== 'playing' && state !== 'draft' && state !== 'paused') return;
  if (!mapVisible || !minimap.offsetParent) return;
  const mw = minimap.width / 2, mh = minimap.height / 2;
  mmctx.setTransform(2, 0, 0, 2, 0, 0);
  mmctx.clearRect(0, 0, mw, mh);
  mmctx.fillStyle = '#0f1c15';
  mmctx.fillRect(0, 0, mw, mh);
  const sx = mw / WORLD.w, sy = mh / WORLD.h;
  // subtle regional biome washes on the minimap
  const mmZones = [
    [520*WX, 420*WY, 28, 'rgba(56,142,138,0.18)'],
    [2030*WX, 360*WY, 24, 'rgba(125,216,125,0.15)'],
    [430*WX, 1370*WY, 24, 'rgba(103,232,249,0.14)'],
    [1680*WX, 1000*WY, 26, 'rgba(168,85,247,0.15)']
  ];
  for (const z of mmZones) {
    mmctx.fillStyle = z[3];
    mmctx.beginPath(); mmctx.arc(z[0]*sx, z[1]*sy, z[2], 0, Math.PI * 2); mmctx.fill();
  }
  // border forest band
  mmctx.strokeStyle = '#08130d';
  mmctx.lineWidth = 6;
  mmctx.strokeRect(3, 3, mw-6, mh-6);
  // ponds
  mmctx.fillStyle = '#25525f';
  for (const pd of ponds) { mmctx.beginPath(); mmctx.ellipse(pd.x*sx, pd.y*sy, pd.rx*sx, pd.ry*sy, 0, 0, Math.PI*2); mmctx.fill(); }
  // dirt paths
  mmctx.strokeStyle = 'rgba(212,175,110,0.34)';
  mmctx.lineWidth = 1.4;
  mmctx.lineCap = 'round';
  mmctx.lineJoin = 'round';
  for (const path of paths) {
    mmctx.beginPath();
    path.forEach((pt,i) => i === 0 ? mmctx.moveTo(pt.x*sx, pt.y*sy) : mmctx.lineTo(pt.x*sx, pt.y*sy));
    if (path.closed) mmctx.closePath();
    mmctx.stroke();
  }
  // cover obstacles
  mmctx.fillStyle = 'rgba(190,180,160,0.7)';
  for (const c of COVER) { mmctx.beginPath(); mmctx.arc(c.x*sx, c.y*sy, Math.max(1.6, c.r*sx*0.6), 0, Math.PI*2); mmctx.fill(); }
  // world event + pings
  if (eventMark) {
    const ex = eventMark.x*sx, ey = eventMark.y*sy, pr2 = 4 + Math.sin(performance.now()/180)*1.6;
    mmctx.fillStyle = eventMark.kind === 'rift' ? '#ff5a4d' : '#67e8f9';
    mmctx.beginPath(); mmctx.arc(ex, ey, pr2, 0, Math.PI*2); mmctx.fill();
    mmctx.strokeStyle = 'rgba(255,255,255,0.7)'; mmctx.lineWidth = 0.8; mmctx.stroke();
  }
  for (const pg of pings) {
    mmctx.fillStyle = '#f5eedd';
    mmctx.beginPath(); mmctx.arc(pg.x*sx, pg.y*sy, 2.6, 0, Math.PI*2); mmctx.fill();
  }
  if (mapBig) {
    mmctx.font = '700 9px Nunito, sans-serif';
    mmctx.textAlign = 'center';
    mmctx.fillStyle = 'rgba(245,238,221,0.85)';
    mmctx.fillText('MIST POND', 520*WX*sx, 300*WY*sy);
    mmctx.fillText('STANDING STONES', 2030*WX*sx, 240*WY*sy);
    mmctx.fillText('RUINED PILLARS', 430*WX*sx, 1230*WY*sy);
    mmctx.fillText('CRYSTAL HOLLOW', 1680*WX*sx, 880*WY*sy);
    mmctx.fillText('HEARTH', (WORLD.w/2)*sx, (WORLD.h/2)*sy - 8);
  }
  // lanterns
  mmctx.fillStyle = 'rgba(255,176,32,0.55)';
  for (const ln of lanterns) mmctx.fillRect(ln.x*sx - 0.8, ln.y*sy - 0.8, 1.6, 1.6);
  // campfire hearth at the clearing centre
  mmctx.fillStyle = 'rgba(255,154,60,0.16)';
  mmctx.beginPath(); mmctx.arc(WORLD.w/2*sx, WORLD.h/2*sy, 130*sx, 0, Math.PI*2); mmctx.fill();
  mmctx.fillStyle = '#ff9a3c';
  mmctx.beginPath(); mmctx.arc(WORLD.w/2*sx, WORLD.h/2*sy, 3, 0, Math.PI*2); mmctx.fill();
  mmctx.strokeStyle = '#ffd166';
  mmctx.lineWidth = 1.1;
  mmctx.beginPath(); mmctx.arc(WORLD.w/2*sx, WORLD.h/2*sy, 5, 0, Math.PI*2); mmctx.stroke();
  // shrines: green (heal), cyan (shield), violet (xp)
  const mmShrineCols = { heal: '#7dd87d', shield: '#67e8f9', xp: '#c084fc' };
  for (const b of braziers) { // braziers: lit = warm dot, unlit = faint hollow
    const bx = b.x * sx, by = b.y * sy;
    if (b.litT > 0) { mmctx.fillStyle = '#ff9a3c'; mmctx.beginPath(); mmctx.arc(bx, by, 2.4, 0, Math.PI * 2); mmctx.fill(); }
    else { mmctx.strokeStyle = 'rgba(255,209,102,0.5)'; mmctx.lineWidth = 0.9; mmctx.beginPath(); mmctx.arc(bx, by, 2.2, 0, Math.PI * 2); mmctx.stroke(); }
  }
  for (let i = 0; i < SHRINES.length; i++) {
    const sh = SHRINES[i], col = mmShrineCols[sh.type] || '#ffd166';
    const ready = !(player.shrineCd && player.shrineCd[i] > 0);
    const x = sh.x * sx, y = sh.y * sy;
    if (ready) {
      mmctx.fillStyle = col;
      mmctx.beginPath(); mmctx.arc(x, y, 3, 0, Math.PI*2); mmctx.fill();
      mmctx.strokeStyle = 'rgba(255,255,255,0.6)';
      mmctx.lineWidth = 0.8;
      mmctx.stroke();
    } else {
      mmctx.strokeStyle = col;
      mmctx.globalAlpha = 0.45;
      mmctx.lineWidth = 1;
      mmctx.beginPath(); mmctx.arc(x, y, 2.8, 0, Math.PI*2); mmctx.stroke();
      mmctx.globalAlpha = 1;
    }
  }
  // nearby gems only (keeps the map readable)
  mmctx.fillStyle = 'rgba(103,232,249,0.72)';
  for (const g of gems) {
    if (dist2(g.x, g.y, player.x, player.y) > 520*520) continue;
    mmctx.fillRect(g.x*sx - 0.9, g.y*sy - 0.9, 1.8, 1.8);
  }
  mmctx.fillStyle = '#ff5a6e';
  for (const p of pickups) { mmctx.beginPath(); mmctx.arc(p.x*sx, p.y*sy, 2, 0, Math.PI*2); mmctx.fill(); }
  // enemies: nearby threats, elites a bit further out, boss always tracked at the edge
  for (const e of enemies) {
    if (e.dead) continue;
    let ex = e.x*sx, ey = e.y*sy;
    if (e.type === 'boss') {
      const cxp = clamp(ex, 8, mw-8), cyp = clamp(ey, 8, mh-8);
      const pr = 4.5 + Math.sin(performance.now()/200) * 1.1;
      mmctx.fillStyle = '#ff5a4d';
      mmctx.beginPath(); mmctx.arc(cxp, cyp, pr, 0, Math.PI*2); mmctx.fill();
      mmctx.strokeStyle = '#ffd166';
      mmctx.lineWidth = 1.4;
      mmctx.beginPath(); mmctx.arc(cxp, cyp, pr + 2.2, 0, Math.PI*2); mmctx.stroke();
      continue;
    }
    const d2p = dist2(e.x, e.y, player.x, player.y);
    if (!e.elite && d2p > 700*700) continue;
    if (e.elite && d2p > 1000*1000) continue;
    if (e.elite) {
      mmctx.fillStyle = '#ffd166';
      mmctx.fillRect(ex - 2.2, ey - 2.2, 4.4, 4.4);
    } else {
      mmctx.fillStyle = '#ff6b5e';
      const sz = e.type === 'brute' ? 3.5 : 2.3;
      mmctx.fillRect(ex - sz/2, ey - sz/2, sz, sz);
    }
  }
  // partners
  for (const r of remotes) {
    if (!r.alive) continue;
    const rxm = r.x*sx, rym = r.y*sy;
    if (r.downed) {
      mmctx.strokeStyle = '#ff5a4d';
      mmctx.lineWidth = 1.4;
      mmctx.beginPath(); mmctx.arc(rxm, rym, 5.2 + Math.sin(performance.now()/160)*1.1, 0, Math.PI*2); mmctx.stroke();
    }
    mmctx.fillStyle = (r.fcolCols && r.fcolCols.inner) || (FLAME_COLORS[r.netIndex === 0 ? 1 : Math.min(r.netIndex || 1, 3)] || FLAME_COLORS[1]).inner;
    mmctx.beginPath(); mmctx.arc(rxm, rym, 3.2, 0, Math.PI*2); mmctx.fill();
    mmctx.strokeStyle = '#0a0f0c';
    mmctx.lineWidth = 1.2;
    mmctx.stroke();
  }
  // camera view
  mmctx.strokeStyle = 'rgba(255,255,255,0.34)';
  mmctx.lineWidth = 1;
  mmctx.strokeRect(cam.x*sx, cam.y*sy, VIEW_W*sx, VIEW_H*sy);
  // local player: view cone wedge + dot
  const pxm = player.x*sx, pym = player.y*sy;
  const fa = player.moveAngle || 0;
  mmctx.fillStyle = 'rgba(255,176,32,0.18)';
  mmctx.beginPath();
  mmctx.moveTo(pxm, pym);
  mmctx.arc(pxm, pym, 14, fa - 0.55, fa + 0.55);
  mmctx.closePath(); mmctx.fill();
  mmctx.fillStyle = localCol || '#ffb020';
  mmctx.beginPath(); mmctx.arc(pxm, pym, 3.2, 0, Math.PI*2); mmctx.fill();
  mmctx.strokeStyle = '#0a0f0c';
  mmctx.lineWidth = 1.2;
  mmctx.stroke();
  // compass pip
  mmctx.fillStyle = 'rgba(245,238,221,0.72)';
  mmctx.font = '800 7.5px Nunito, sans-serif';
  mmctx.textAlign = 'center';
  mmctx.fillText('N', mw/2, 9);
};
