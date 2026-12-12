// Emberfall — ads + player tuning live here (see ../../AGENTS.md: Data-Driven Design).
// Loaded before the game script; the game reads window.EMBERFALL_CONFIG only.
window.EMBERFALL_CONFIG = {
  ad: {
    enabled: false, // temporarily off while Safe Browsing review is pending
    client: 'ca-pub-3803025185556307',
    testMode: false,
    slots: { menu: '', gameover: '', pause: '', right: '3050991267', bottom: '' },
    rewardedUnit: ''
  },
  tuning: {
    player: {
      baseHp: 100,
      hpPerMetaLevel: 15,
      hpPerHeart: 25,
      baseSpeed: 238,
      speedPerMetaLevel: 0.04,
      speedPerLevel: 1.08,
      dmgPerMetaLevel: 0.1,
      dmgPerLevel: 1.2,
      infernoMul: 1.5,
      ratePerLevel: 1.12,
      rapidMul: 1.4,
      baseMagnetR: 95,
      magnetPerMetaLevel: 0.18,
      magnetPerLevel: 1.35,
      magnetBoostMul: 2.5,
      magnetCap: 420, // hard ceiling: shop x boons x boost otherwise vacuums the whole map
      dashCdBase: 2.2,
      dashCdPerLevel: 0.88,
      armorPerLevel: 0.92,
      xpPerLevel: 1.15
    },
    economy: {
      stardustPerKill: 1.0,
      stardustPerMinute: 40,
      stardustPerLevel: 10,
      cacheStardust: 20,
      greedPerLevel: 0.2
    },
    armory: {
      dmgLvl: { base: 80, max: 10 },
      hpLvl: { base: 80, max: 10 },
      speedLvl: { base: 70, max: 8 },
      magnetLvl: { base: 70, max: 8 },
      greedLvl: { base: 100, max: 8 }
    },
    waves: {
      breakSeconds: 2.5,
      spawnInterval: 0.55,
      baseCount: 7,
      countPerWave: 2,
      countPerTier: 2,
      maxCount: 42,
      eliteEveryWaves: 4,
      clearBonusBase: 4,
      clearBonusPerWave: 1,
      dmgPerTier: 0.08, // enemy damage growth per difficulty tier (contact AND projectiles AND boss)
      hpScaleCap: 40 // ceiling for the exponential HP scale so late runs stay killable
    }
  },
  world: {
    // Shrine charging: stand inside a ready shrine this long to claim it.
    shrineChargeSec: 0.8,
    shrineCdSec: 40,
    shrineHeal: 30,
    shrineShieldSec: 4,
    shrineXp: 25,
    // Ponds/mud slow everyone who crosses (kite-friendly choke points).
    mudSlowMul: 0.72,
    // Lantern braziers at trail bends: dash past or shoot to ignite.
    brazier: { litSec: 25, lightR: 150, igniteR: 52, shootR: 34, scorchR: 115, scorchDps: 14 },
    // Positions are fractions of WORLD (2400x1700 arena).
    braziers: [
      { fx: 0.22, fy: 0.30 }, { fx: 0.78, fy: 0.28 },
      { fx: 0.24, fy: 0.72 }, { fx: 0.76, fy: 0.70 }
    ],
    // Kindling: elites (and scorched elites) drop it; carry it home to stoke.
    kindling: { perDrop: 1, stokeSec: 25, stokeLightBonus: 70, stokeHealMul: 2, shockwaveR: 420 },
    // Ember Surge: chained kills build Heat; hurt bleeds it. Tier thresholds
    // multiply bolt damage and unlock lingering Burn + scorched dash trails.
    heat: { perKill: 4, perElite: 18, decayPerSec: 22, tier1Heat: 40, tier2Heat: 75, tier1Mul: 1.5, tier2Mul: 2.0, burnSec: 3, burnDpsFrac: 0.25, hurtKeepFrac: 0.5 },
    // World events every 60-90s: a Meteor Cache to crack open, or a Shadow Rift.
    worldEvent: { minSec: 60, maxSec: 90, meteorFallSec: 1.1, riftElites: 3 },
    // Quick map ping (G) anti-spam cooldown.
    ping: { cdSec: 5 },
    // Solid cover stones/pillars (shielding vs bodies + projectiles), arena coords.
    cover: [
      { x: 600, y: 1240, r: 30, kind: 'pillar' }, { x: 300, y: 1080, r: 26, kind: 'stone' },
      { x: 1750, y: 520, r: 30, kind: 'stone' }, { x: 2050, y: 640, r: 26, kind: 'pillar' },
      { x: 1580, y: 1180, r: 28, kind: 'stone' }, { x: 700, y: 560, r: 24, kind: 'pillar' }
    ],
    // Biome ground washes anchor each quadrant (standard-arena coords, low contrast).
    biomes: [
      { x: 520,  y: 420,  rx: 290, ry: 200, col: 'rgba(56,142,138,0.14)' },  // NW Mist Ponds
      { x: 2030, y: 360,  rx: 250, ry: 185, col: 'rgba(92,168,120,0.13)' },  // NE Standing Stones (Heal)
      { x: 430,  y: 1370, rx: 260, ry: 195, col: 'rgba(90,175,205,0.12)' },  // SW Ruined Pillars (Shield)
      { x: 1680, y: 1000, rx: 250, ry: 180, col: 'rgba(168,85,247,0.12)' }   // SE Crystal Hollow (XP)
    ]
  },
  shop: {
    // Timed powerups bought with Stardust in the Shop (60s each).
    boosts: {
      inferno: { cost: 120, desc: '+50% damage for 60s' },
      rapid: { cost: 120, desc: '+40% fire rate for 60s' },
      magnet: { cost: 100, desc: '2.5x starlight pickup radius for 60s' }
    },
    // Cosmetic flame colors: ember is owned by everyone, the rest are unlocks.
    flameColors: [
      { id: 'ember', name: 'Ember', cost: 0, outer: '#ff8a2a', inner: '#ffc53d', core: '#fff3c4' },
      { id: 'frost', name: 'Frost', cost: 250, outer: '#2dd4ff', inner: '#67e8f9', core: '#ecfeff' },
      { id: 'violet', name: 'Violet', cost: 450, outer: '#a78bfa', inner: '#c4b5fd', core: '#ede9fe' },
      { id: 'rose', name: 'Rose', cost: 700, outer: '#f472b6', inner: '#f9a8d4', core: '#fce7f3' },
      { id: 'verdant', name: 'Verdant', cost: 1000, outer: '#4ade80', inner: '#86efac', core: '#f0fdf4' }
    ]
  },
  multiplayer: {
    // '' = PeerJS public broker. After deploying ../signal-worker/, set this to
    // its hostname (e.g. 'emberfall-signal.<account>.workers.dev') to use your
    // own signaling server instead of the public broker.
    signalHost: 'emberfall-signal.nishantdahal18.workers.dev',
    // Xirsys free TURN: dynamic credentials are fetched directly by the
    // browser (they are IP-bound to the fetcher; worker-proxied creds fail
    // allocation everywhere except the worker's own egress IP).
    xirsys: { channel: 'channel495fbac6', ident: 'nishant', secret: '47371dfc-f5e2-11f1-a02e-0242ac140002' },
    signalPath: '/',
    leaderboardUrl: '', // '' = derive https://<signalHost>/api/scores (shared board on the same worker)
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:stun3.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' }
      // Real TURN comes from /api/turn (Xirsys via our worker, see signal-worker/).
      // Demo relays removed: PeerJS/Metered demo TURN hosts don't resolve from this region.
    ]
  }
};
