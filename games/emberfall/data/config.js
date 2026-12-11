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
      clearBonusPerWave: 1
    }
  },
  multiplayer: {
    // '' = PeerJS public broker. After deploying ../signal-worker/, set this to
    // its hostname (e.g. 'emberfall-signal.<account>.workers.dev') to use your
    // own signaling server instead of the public broker.
    signalHost: 'emberfall-signal.nishantdahal18.workers.dev',
    signalPath: '/',
    leaderboardUrl: '', // '' = derive https://<signalHost>/api/scores (shared board on the same worker)
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:stun3.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' },
      { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' },
      { urls: ['turn:openrelay.metered.ca:80', 'turn:openrelay.metered.ca:443', 'turn:openrelay.metered.ca:443?transport=tcp'], username: 'openrelayproject', credential: 'openrelayproject' }
    ]
  }
};
