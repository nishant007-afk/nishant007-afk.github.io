// Emberfall — ads + player tuning live here (see ../../AGENTS.md: Data-Driven Design).
// Loaded before the game script; the game reads window.EMBERFALL_CONFIG only.
window.EMBERFALL_CONFIG = {
  ad: {
    enabled: true,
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
      baseMagnetR: 148,
      magnetPerMetaLevel: 0.15,
      magnetPerLevel: 1.35,
      magnetBoostMul: 2.5,
      dashCdBase: 2.2,
      dashCdPerLevel: 0.88,
      armorPerLevel: 0.92,
      xpPerLevel: 1.15
    }
  }
};
