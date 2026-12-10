(() => {
  'use strict';

  // ---------------- AdSense / H5 Ads Configuration ----------------
  // Live traffic: test mode is off (no data-adbreak-test="on" in index.html).
  const AD_CONFIG = {
    enabled: true,
    client: 'ca-pub-3803025185556307',
    testMode: false,
    slots: {
      right: '3050991267',
      bottom: '' // Paste your 728x90 AdSense slot ID here
    },
    rewardedUnit: '' // Set non-empty once H5 Rewarded Ads are approved for this property
  };

  let adsInited = false;
  let rewardedShowing = false;

  function adsEnabled() {
    return !!(AD_CONFIG.enabled && AD_CONFIG.client);
  }
  function isRewardedReady() {
    return adsEnabled() && !!AD_CONFIG.rewardedUnit && typeof window.adBreak === 'function';
  }
  function initH5Ads() {
    if (adsInited || !adsEnabled() || typeof window.adConfig !== 'function') return;
    adsInited = true;
    try { window.adConfig({ preloadAdBreaks: 'on', sound: 'on' }); } catch (e) {}
  }

  function showRewarded(onComplete) {
    if (!isRewardedReady() || rewardedShowing) {
      if (onComplete) onComplete(false);
      return false;
    }
    rewardedShowing = true;
    initH5Ads();
    let granted = false, done = false;
    const finish = ok => {
      if (done) return;
      done = true;
      rewardedShowing = false;
      if (onComplete) onComplete(!!ok && granted);
    };
    try {
      window.adBreak({
        type: 'reward',
        name: 'playhive_reward',
        beforeReward: showFn => { try { showFn(); } catch (e) { finish(false); } },
        adViewed: () => { granted = true; },
        adDismissed: () => { granted = false; },
        adBreakDone: () => finish(granted)
      });
    } catch (e) {
      finish(false);
    }
    setTimeout(() => { if (!done) finish(false); }, 90000);
    return true;
  }

  function mountDisplayAds() {
    document.querySelectorAll('[data-ad-slot]').forEach(el => {
      if (!el.getClientRects().length) return; // hidden (e.g. rail ad on homepage) — mounting now errors with width 0
      const kind = el.getAttribute('data-ad-slot');
      const slot = AD_CONFIG.slots[kind];
      const ready = !!(adsEnabled() && slot);
      el.setAttribute('data-ad-ready', ready ? 'true' : 'false');
      if (!ready) return;
      if (el.querySelector('ins.adsbygoogle')) return;
      el.innerHTML = `<ins class="adsbygoogle" style="display:block;width:100%;height:100%" data-ad-client="${AD_CONFIG.client}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
    });
  }

  window.PlayHiveAds = { isRewardedReady, showRewarded };

  // ---------------- Game Registry with Custom SVG Emblems ----------------
  const GAMES = [
    {
      id: 'emberfall',
      title: 'Emberfall',
      url: 'games/emberfall/index.html',
      author: 'Nishant Dahal',
      genre: 'Wave Survival · Solo & Co-op',
      cats: ['action', 'coop'],
      grad: 'linear-gradient(145deg, #2b1a0e, #b54d12)',
      art: '<svg class="art-svg" viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="250" fill="#2b1608"/><circle cx="158" cy="46" r="34" fill="#ffd166" opacity="0.15"/><circle cx="158" cy="46" r="23" fill="#ffd166" opacity="0.9"/><path d="M0 210 Q60 185 120 205 T200 200 V250 H0 Z" fill="#12241a"/><path d="M0 228 Q70 210 140 226 T200 222 V250 H0 Z" fill="#0b1a12"/><g fill="#1d3325"><rect x="18" y="150" width="7" height="55"/><circle cx="21" cy="142" r="20"/><rect x="168" y="158" width="7" height="48"/><circle cx="171" cy="150" r="17"/></g><path d="M100 62c7 22 30 32 30 58a30 30 0 0 1-60 0c0-16 10-24 16-34 2 8 4 14 9 18-3-15-1-29 5-42Z" fill="#ff8a2a"/><path d="M100 150c-8-6-12-14-8-24 2-6 8-10 8-18 6 8 14 16 14 26a14 14 0 0 1-14 16Z" fill="#ffd166"/><g fill="#ffb020"><circle cx="52" cy="120" r="3"/><circle cx="150" cy="105" r="2.5"/><circle cx="132" cy="165" r="3"/><circle cx="62" cy="180" r="2.2"/><circle cx="94" cy="86" r="2"/></g></svg>',
      svg: '<svg viewBox="0 0 64 64" fill="none"><path d="M32 8c6 10 15 16 15 28a15 15 0 1 1-30 0c0-8 4-14 9-20 1 5 4 7 6 7 0-6 0-11 0-15z" fill="#ffd166"/><path d="M32 24c4 5 7 9 7 15a7 7 0 1 1-14 0c0-5 3-10 7-15z" fill="#ff7a29"/></svg>',
      desc: 'Keep the last flame alive in a hungry forest. Auto-firing boons, bosses, permanent upgrades, and WebRTC co-op.',
      controls: 'WASD / Arrows / Drag to move · Space or Shift to dash · P to pause · F for fullscreen',
      tips: 'Prioritize movement speed or dash cooldown early so you can kite waves and scoop starlight safely.'
    },
    {
      id: 'circuit-shift',
      title: 'Circuit Shift',
      url: 'games/circuit-shift/index.html',
      author: 'PlayHive Originals',
      genre: 'Conduit Logic Puzzle',
      cats: ['puzzle'],
      grad: 'linear-gradient(145deg, #102030, #0d6e66)',
      art: '<svg class="art-svg" viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="250" fill="#0d2b33"/><g fill="#115e63" opacity="0.55"><circle cx="28" cy="34" r="2.5"/><circle cx="84" cy="34" r="2.5"/><circle cx="140" cy="34" r="2.5"/><circle cx="56" cy="96" r="2.5"/><circle cx="156" cy="96" r="2.5"/><circle cx="28" cy="158" r="2.5"/><circle cx="168" cy="158" r="2.5"/><circle cx="56" cy="220" r="2.5"/><circle cx="140" cy="220" r="2.5"/></g><path d="M34 62 H104 V128 H160" fill="none" stroke="#00d2b4" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 62 H104 V128 H160" fill="none" stroke="#7dfce4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/><path d="M104 128 V192" fill="none" stroke="#00d2b4" stroke-width="10" stroke-linecap="round"/><circle cx="34" cy="62" r="15" fill="#ff9f43" stroke="#7a4a12" stroke-width="3"/><circle cx="34" cy="62" r="6" fill="#2b1608"/><rect x="152" y="112" width="32" height="32" rx="8" fill="#0d1822" stroke="#00d2b4" stroke-width="5"/><circle cx="168" cy="128" r="7" fill="#00d2b4"/><circle cx="104" cy="192" r="10" fill="#00d2b4"/><circle cx="104" cy="192" r="4.5" fill="#0d2b33"/></svg>',
      svg: '<svg viewBox="0 0 64 64" fill="none"><circle cx="16" cy="18" r="7" fill="#ff9f43"/><rect x="41" y="39" width="14" height="14" rx="4" stroke="#00d2b4" stroke-width="5"/><path d="M23 18h14a6 6 0 0 1 6 6v15" stroke="#00d2b4" stroke-width="6" stroke-linecap="round"/><circle cx="43" cy="18" r="4" fill="#f2e9d8"/></svg>',
      desc: 'Rotate power conduits and over/under bridges to energize every terminal within par moves. 10 sectors + Endless 6×6.',
      controls: 'Click to rotate 90° · Right-click or Shift+Click to reverse · Z to undo · R to reset',
      tips: 'Work backwards from the teal terminals first—they only have one valid incoming direction.'
    },
    {
      id: 'apex-drift',
      title: 'Apex Drift',
      url: 'games/apex-drift/index.html',
      author: 'PlayHive Originals',
      genre: 'Arcade Time-Trial Racing',
      cats: ['racing', 'action'],
      grad: 'linear-gradient(145deg, #262930, #b82937)',
      art: '<svg class="art-svg" viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="250" fill="#23402a"/><path d="M100 34 C152 34 176 64 176 108 C176 156 142 180 100 180 C58 180 24 156 24 108 C24 64 48 34 100 34 Z" fill="none" stroke="#ded8c6" stroke-width="54"/><path d="M100 34 C152 34 176 64 176 108 C176 156 142 180 100 180 C58 180 24 156 24 108 C24 64 48 34 100 34 Z" fill="none" stroke="#c22f3d" stroke-width="54" stroke-dasharray="20 20"/><path d="M100 34 C152 34 176 64 176 108 C176 156 142 180 100 180 C58 180 24 156 24 108 C24 64 48 34 100 34 Z" fill="none" stroke="#3a3f46" stroke-width="40"/><g fill="#3c7d3c"><circle cx="36" cy="216" r="13"/><circle cx="58" cy="228" r="10"/><circle cx="148" cy="222" r="13"/><circle cx="168" cy="206" r="9"/><circle cx="100" cy="232" r="11"/></g><g fill="#2f6b34"><circle cx="30" cy="30" r="11"/><circle cx="172" cy="28" r="10"/></g><g transform="translate(150 72) rotate(38)"><rect x="-19" y="-10" width="38" height="20" rx="7" fill="#e8324a" stroke="#5e0a18" stroke-width="2"/><rect x="-6" y="-6" width="15" height="12" rx="4" fill="#141d28"/><rect x="-19" y="-2" width="38" height="4" fill="#ffffff" opacity="0.85"/></g></svg>',
      svg: '<svg viewBox="0 0 64 64" fill="none"><path d="M12 46C16 24 30 16 52 18" stroke="#f4f1ea" stroke-width="7" stroke-linecap="round"/><path d="M12 46C16 24 30 16 52 18" stroke="#ff4757" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/><rect x="26" y="20" width="18" height="10" rx="3" transform="rotate(-18 26 20)" fill="#ffa502"/></svg>',
      desc: 'Three circuits, real drift slip physics, boost pads, and a live ghost car of your personal best lap.',
      controls: 'WASD / Arrows to drive · Space for handbrake drift · R to restart session',
      tips: 'Tap Space just before entering a hairpin to kick the tail out, then release to power out of the apex.'
    },
    {
      id: 'bastion-grid',
      title: 'Bastion Grid',
      url: 'games/bastion-grid/index.html',
      author: 'PlayHive Originals',
      genre: 'Tactical Tower Defense',
      cats: ['strategy'],
      grad: 'linear-gradient(145deg, #1f2e24, #6b5320)',
      art: '<svg class="art-svg" viewBox="0 0 200 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="250" fill="#335631"/><path d="M-6 66 H68 V122 H126 V196 H206" fill="none" stroke="#a67c48" stroke-width="30" stroke-linejoin="round"/><path d="M-6 66 H68 V122 H126 V196 H206" fill="none" stroke="#c8a166" stroke-width="21" stroke-linejoin="round"/><g transform="translate(132 160)"><rect x="-27" y="-4" width="17" height="36" rx="3" fill="#7d848d" stroke="#22262c" stroke-width="2"/><rect x="10" y="-4" width="17" height="36" rx="3" fill="#7d848d" stroke="#22262c" stroke-width="2"/><polygon points="-29,-3 -18,-24 -7,-3" fill="#96392f" stroke="#22262c" stroke-width="1.6"/><polygon points="8,-3 19,-24 30,-3" fill="#96392f" stroke="#22262c" stroke-width="1.6"/><rect x="-13" y="2" width="26" height="30" rx="3" fill="#8d949c" stroke="#22262c" stroke-width="2"/><path d="M-6 32 V16 a6 6 0 0 1 12 0 V32 Z" fill="#17130f"/><rect x="-18" y="-8" width="7" height="7" fill="#7d848d" stroke="#22262c"/><rect x="-6" y="-8" width="7" height="7" fill="#7d848d" stroke="#22262c"/><rect x="6" y="-8" width="7" height="7" fill="#7d848d" stroke="#22262c"/></g><g fill="#3c7d3c"><circle cx="30" cy="214" r="12"/><circle cx="52" cy="226" r="9"/><circle cx="168" cy="52" r="11"/></g><g fill="#ffb020"><circle cx="40" cy="120" r="2.6"/><circle cx="158" cy="140" r="2.6"/><circle cx="96" cy="214" r="2.6"/></g></svg>',
      svg: '<svg viewBox="0 0 64 64" fill="none"><path d="M16 20h32v28H16z" fill="#f6c453" opacity=".25"/><path d="M16 16h8v8h8v-8h8v8h8v-8h4v34H12V16h4z" stroke="#f6c453" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="36" r="6" fill="#56ccf2"/></svg>',
      desc: 'Build and upgrade Sentry, Frost, Mortar, and Arc Coil towers — retarget them, pierce armor with splash, face the Warden boss, and push your luck in Endless Mode.',
      controls: 'Click a tile to build · Click a tower to upgrade, retarget, or sell · 1–4 pick tower · Space send wave · P pause',
      tips: 'Bulwarks shrug off light hits — Mortar splash pierces armor. Slow a bend with Frost, then splash the clump.'
    }
  ];

  // ---------------- Local Persistence ----------------
  const STORAGE_KEY = 'playhivePortalV1';
  let store = { plays: {}, votes: {}, stats: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && raw.plays) store = raw;
  } catch (e) {}
  function saveStore() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) {}
  }

  window.PlayHiveReportStats = (gameId, payload) => {
    store.stats[gameId] = Object.assign(store.stats[gameId] || {}, payload);
    saveStore();
    renderCatalog();
  };

  // ---------------- State & DOM ----------------
  const $ = id => document.getElementById(id);
  let activeId = '';
  let activeCat = 'all';
  let sortMode = 'featured';

  function getGame(id) {
    return GAMES.find(g => g.id === id) || GAMES[0];
  }

  function loadGame(id, pushHash = true) {
    const game = getGame(id);
    activeId = game.id;
    store.plays[game.id] = (store.plays[game.id] || 0) + 1;
    saveStore();

    const params = new URLSearchParams(window.location.search);
    let src = game.url;
    if (game.id === 'emberfall' && params.get('room')) {
      src += '?room=' + encodeURIComponent(params.get('room'));
    }
    $('gameFrame').src = src;
    $('gameFrame').title = game.title;

    $('gbBadge').innerHTML = game.svg;
    $('gbBadge').style.background = game.grad;
    $('gbTitle').textContent = game.title;
    $('gbSub').textContent = `${game.author} · ${game.genre}`;

    if (pushHash) {
      const url = new URL(window.location.href);
      url.searchParams.set('game', game.id);
      window.history.replaceState({}, '', url.toString());
    }

    renderVotes();
    renderQuickList();
    renderSideTiles();
    renderCatalog();
  }

  // Poki-style views: homepage is about the site; a game opens full-viewport with no page scroll.
  function enterGame(id) {
    document.body.classList.add('game-mode');
    mountDisplayAds();
    loadGame(id, true);
    window.scrollTo(0, 0);
  }
  function showHome() {
    document.body.classList.remove('game-mode');
    const fr = $('gameFrame');
    if (fr) fr.src = 'about:blank';
    const url = new URL(window.location.href);
    url.searchParams.delete('game');
    url.searchParams.delete('room');
    window.history.replaceState({}, '', url.toString());
    window.scrollTo(0, 0);
    document.getElementById('catalog')?.scrollIntoView();
  }

  function renderVotes() {
    const btn = $('likeBtn');
    if (btn) btn.classList.toggle('liked', (store.votes[activeId] || '') === 'like');
  }

  function toggleVote() {
    store.votes[activeId] = (store.votes[activeId] === 'like') ? '' : 'like';
    saveStore();
    renderVotes();
  }

  function renderSideTiles() {
    const box = $('sideTiles');
    if (!box) return;
    const others = GAMES.filter(g => g.id !== activeId);
    const big = others.slice(0, 2).map(g => `<button type="button" class="side-big" data-game="${g.id}" title="${g.title}" aria-label="${g.title}" style="background:${g.grad}">${g.art}</button>`).join('');
    const small = others.slice(2).map(g => `<button type="button" class="side-mini" data-game="${g.id}" title="${g.title}" aria-label="${g.title}" style="background:${g.grad}">${g.art}</button>`).join('');
    box.innerHTML = big + (small ? `<div class="side-grid">${small}</div>` : '');
  }

  function renderQuickList() {
    const box = $('quickList');
    box.innerHTML = '';
    GAMES.forEach(g => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-item' + (g.id === activeId ? ' active' : '');
      btn.title = g.title;
      btn.setAttribute('aria-label', g.title);
      btn.innerHTML = `<span class="quick-thumb" style="background:${g.grad}">${g.svg}</span>`;
      btn.addEventListener('click', () => loadGame(g.id));
      box.appendChild(btn);
    });
  }

  function formatStat(g) {
    const st = store.stats[g.id];
    if (g.id === 'emberfall' && st && st.bestWave) return `Best: Wave ${st.bestWave}`;
    if (g.id === 'circuit-shift' && st && st.cleared) return `${st.cleared}/10 sectors`;
    if (g.id === 'apex-drift' && st && st.bestTime) return `Best: ${Number(st.bestTime).toFixed(2)}s`;
    if (g.id === 'bastion-grid' && st && st.wave) return st.wave > 10 ? `Endless · wave ${st.wave}` : (st.won ? 'Keep defended' : `Wave ${st.wave}/10`);
    const plays = store.plays[g.id] || 0;
    return plays ? `${plays} local ${plays === 1 ? 'play' : 'plays'}` : 'Ready to play';
  }

  function renderCatalog() {
    const grid = $('gamesGrid');
    const q = ($('searchInput').value || '').trim().toLowerCase();
    const sort = sortMode;

    const list = GAMES.filter(g => {
      const catOk = activeCat === 'all' || g.cats.includes(activeCat);
      const qOk = !q || g.title.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === 'plays') list.sort((a, b) => (store.plays[b.id] || 0) - (store.plays[a.id] || 0));

    grid.innerHTML = '';
    if (!list.length) {
      grid.innerHTML = '<p style="color:var(--muted);font-weight:700;">No games match that filter.</p>';
      return;
    }

    list.forEach((g, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'game-tile' + (g.id === activeId ? ' active' : '');
      const stat = formatStat(g);
      card.title = `${g.title} — ${stat}`;
      card.setAttribute('aria-label', g.title);
      card.innerHTML = `
        <div class="tile-art" style="background:${g.grad}">${g.art}<span class="tile-play"><svg viewBox="0 0 24 24" fill="#e85d24"><path d="M8 5v14l11-7z"/></svg></span></div>
      `;
      card.addEventListener('click', () => enterGame(g.id));
      grid.appendChild(card);
    });
  }

  // ---------------- Event Wiring ----------------
  $('railHomeBtn').addEventListener('click', showHome);
  $('railSearchBtn').addEventListener('click', () => { showHome(); document.getElementById('searchInput')?.focus(); });
  $('likeBtn').addEventListener('click', toggleVote);
  $('fsBtn').addEventListener('click', () => {
    const pf = $('playerFrame');
    if (document.fullscreenElement) document.exitFullscreen();
    else if (pf.requestFullscreen) pf.requestFullscreen();
  });
  $('sideTiles').addEventListener('click', e => {
    const b = e.target.closest('[data-game]');
    if (b) loadGame(b.dataset.game);
  });

  $('searchInput').addEventListener('input', renderCatalog);
  $('hotBtn').addEventListener('click', () => {
    sortMode = sortMode === 'plays' ? 'featured' : 'plays';
    $('hotBtn').classList.toggle('on', sortMode === 'plays');
    renderCatalog();
  });
  $('searchToggleBtn').addEventListener('click', () => {
    document.body.classList.toggle('search-open');
    if (document.body.classList.contains('search-open')) $('searchInput')?.focus();
  });
  $('homeResetBtn').addEventListener('click', () => {
    sortMode = 'featured';
    $('hotBtn').classList.remove('on');
    const si = $('searchInput');
    if (si) { si.value = ''; }
    document.body.classList.remove('search-open');
    activeCat = 'all';
    renderCatalog();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      document.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b === btn));
      renderCatalog();
    });
  });

  // ---------------- Init ----------------
  const params = new URLSearchParams(window.location.search);
  initH5Ads();
  if (params.get('room')) { document.body.classList.add('game-mode'); mountDisplayAds(); loadGame('emberfall', false); }
  else if (params.get('game')) { document.body.classList.add('game-mode'); mountDisplayAds(); loadGame(params.get('game'), false); }
  else renderCatalog();
})();
