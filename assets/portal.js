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
      thumb: 'assets/thumbs/emberfall.jpg',
      url: 'games/emberfall/index.html',
      author: 'Nishant Dahal',
      genre: 'Wave Survival · Solo & Co-op',
      cats: ['action', 'coop'],
      grad: 'linear-gradient(145deg, #2b1a0e, #b54d12)',
      svg: '<svg viewBox="0 0 64 64" fill="none"><path d="M32 8c6 10 15 16 15 28a15 15 0 1 1-30 0c0-8 4-14 9-20 1 5 4 7 6 7 0-6 0-11 0-15z" fill="#ffd166"/><path d="M32 24c4 5 7 9 7 15a7 7 0 1 1-14 0c0-5 3-10 7-15z" fill="#ff7a29"/></svg>',
      desc: 'Keep the last flame alive in a hungry forest. Auto-firing boons, bosses, permanent upgrades, and WebRTC co-op.',
      controls: 'WASD / Arrows / Drag to move · Space or Shift to dash · P to pause · F for fullscreen',
      tips: 'Prioritize movement speed or dash cooldown early so you can kite waves and scoop starlight safely.'
    },
    {
      id: 'circuit-shift',
      title: 'Circuit Shift',
      thumb: 'assets/thumbs/circuit-shift.jpg',
      url: 'games/circuit-shift/index.html',
      author: 'PlayHive Originals',
      genre: 'Conduit Logic Puzzle',
      cats: ['puzzle'],
      grad: 'linear-gradient(145deg, #102030, #0d6e66)',
      svg: '<svg viewBox="0 0 64 64" fill="none"><circle cx="16" cy="18" r="7" fill="#ff9f43"/><rect x="41" y="39" width="14" height="14" rx="4" stroke="#00d2b4" stroke-width="5"/><path d="M23 18h14a6 6 0 0 1 6 6v15" stroke="#00d2b4" stroke-width="6" stroke-linecap="round"/><circle cx="43" cy="18" r="4" fill="#f2e9d8"/></svg>',
      desc: 'Rotate power conduits and over/under bridges to energize every terminal within par moves. 10 sectors + Endless 6×6.',
      controls: 'Click to rotate 90° · Right-click or Shift+Click to reverse · Z to undo · R to reset',
      tips: 'Work backwards from the teal terminals first—they only have one valid incoming direction.'
    },
    {
      id: 'apex-drift',
      title: 'Apex Drift',
      thumb: 'assets/thumbs/apex-drift.jpg',
      url: 'games/apex-drift/index.html',
      author: 'PlayHive Originals',
      genre: 'Arcade Time-Trial Racing',
      cats: ['racing', 'action'],
      grad: 'linear-gradient(145deg, #262930, #b82937)',
      svg: '<svg viewBox="0 0 64 64" fill="none"><path d="M12 46C16 24 30 16 52 18" stroke="#f4f1ea" stroke-width="7" stroke-linecap="round"/><path d="M12 46C16 24 30 16 52 18" stroke="#ff4757" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/><rect x="26" y="20" width="18" height="10" rx="3" transform="rotate(-18 26 20)" fill="#ffa502"/></svg>',
      desc: 'Three circuits, real drift slip physics, boost pads, and a live ghost car of your personal best lap.',
      controls: 'WASD / Arrows to drive · Space for handbrake drift · R to restart session',
      tips: 'Tap Space just before entering a hairpin to kick the tail out, then release to power out of the apex.'
    },
    {
      id: 'bastion-grid',
      title: 'Bastion Grid',
      thumb: 'assets/thumbs/bastion-grid.jpg',
      url: 'games/bastion-grid/index.html',
      author: 'PlayHive Originals',
      genre: 'Tactical Tower Defense',
      cats: ['strategy'],
      grad: 'linear-gradient(145deg, #1f2e24, #6b5320)',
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
    const big = others.slice(0, 2).map(g => `<button type="button" class="side-big" data-game="${g.id}" title="${g.title}" aria-label="${g.title}" style="background:${g.grad}">${g.thumb ? `<img class="tile-img" src="${g.thumb}" alt="">` : g.svg}</button>`).join('');
    const small = others.slice(2).map(g => `<button type="button" class="side-mini" data-game="${g.id}" title="${g.title}" aria-label="${g.title}" style="background:${g.grad}">${g.thumb ? `<img class="tile-img" src="${g.thumb}" alt="">` : g.svg}</button>`).join('');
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
      card.className = 'game-tile' + (idx === 0 ? ' featured' : '') + (idx === 3 ? ' wide' : '') + (g.id === activeId ? ' active' : '');
      const stat = formatStat(g);
      card.title = `${g.title} — ${stat}`;
      card.setAttribute('aria-label', g.title);
      card.innerHTML = `
        <div class="tile-art" style="background:${g.grad}">${g.thumb ? `<img class="tile-img" src="${g.thumb}" alt="" loading="lazy">` : g.svg}<span class="tile-play"><svg viewBox="0 0 24 24" fill="#e85d24"><path d="M8 5v14l11-7z"/></svg></span></div>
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
  mountDisplayAds();
  initH5Ads();
  if (params.get('room')) { document.body.classList.add('game-mode'); loadGame('emberfall', false); }
  else if (params.get('game')) { document.body.classList.add('game-mode'); loadGame(params.get('game'), false); }
  else renderCatalog();
})();
