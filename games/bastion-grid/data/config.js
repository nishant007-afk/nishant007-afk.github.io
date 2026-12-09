// Bastion Grid — all tuning/data lives here (see ../AGENTS.md: Data-Driven Design).
// Loaded before the game script; the game reads window.BASTION_CONFIG only.
window.BASTION_CONFIG = {
  tuning: {
    startGold: 160,
    keepHp: 20,
    maxTowerLevel: 3,
    upgradeCostRatio: 0.85,
    sellRatio: 0.7,
    waveBonusBase: 25,
    waveBonusPerWave: 5,
    interestRate: 0.04,
    interestCap: 30,
    hpGrowthEarly: 0.18,
    hpGrowthLate: 0.12,
    hpGrowthThreshold: 20
  },
  towers: {
    sentry: { name: 'Sentry', cost: 60, range: 145, rate: 0.55, dmg: 18, color: '#f6c453', desc: 'Fast single' },
    frost: { name: 'Frost', cost: 85, range: 125, rate: 0.95, dmg: 10, slow: 0.58, color: '#56ccf2', desc: 'Slows foes' },
    mortar: { name: 'Mortar', cost: 110, range: 185, rate: 1.65, dmg: 44, splash: 62, color: '#eb5757', desc: 'Splash shell' },
    arc: { name: 'Arc Coil', cost: 130, range: 135, rate: 1.05, dmg: 26, chain: 3, color: '#bb6bd9', desc: 'Chains 3x' }
  },
  enemies: {
    scout:    { hp: 48,   spd: 68,  reward: 12,  col: '#e8853d', r: 10, leak: 1 },
    sprinter: { hp: 38,   spd: 108, reward: 11,  col: '#eec39a', r: 8,  leak: 1 },
    brute:    { hp: 145,  spd: 46,  reward: 22,  col: '#d95763', r: 13, leak: 2 },
    bulwark:  { hp: 215,  spd: 52,  reward: 30,  col: '#9aa3ab', r: 14, leak: 2, armor: 9 },
    siege:    { hp: 380,  spd: 34,  reward: 45,  col: '#9b59b6', r: 16, leak: 3 },
    warden:   { hp: 1500, spd: 30,  reward: 180, col: '#e8a33d', r: 20, leak: 5, armor: 5 }
  },
  waves: [
    [{ type: 'scout', count: 7, interval: 0.9 }],
    [{ type: 'scout', count: 10, interval: 0.75 }],
    [{ type: 'scout', count: 8, interval: 0.65 }, { type: 'brute', count: 3, interval: 1.3 }],
    [{ type: 'sprinter', count: 10, interval: 0.55 }, { type: 'brute', count: 4, interval: 1.2 }],
    [{ type: 'brute', count: 7, interval: 1.0 }, { type: 'scout', count: 10, interval: 0.5 }],
    [{ type: 'sprinter', count: 14, interval: 0.45 }, { type: 'bulwark', count: 3, interval: 1.6 }, { type: 'siege', count: 2, interval: 2.2 }],
    [{ type: 'brute', count: 10, interval: 0.8 }, { type: 'bulwark', count: 4, interval: 1.5 }, { type: 'siege', count: 3, interval: 1.9 }],
    [{ type: 'sprinter', count: 18, interval: 0.38 }, { type: 'bulwark', count: 5, interval: 1.4 }, { type: 'siege', count: 4, interval: 1.7 }],
    [{ type: 'brute', count: 12, interval: 0.65 }, { type: 'bulwark', count: 6, interval: 1.3 }, { type: 'siege', count: 6, interval: 1.4 }],
    [{ type: 'warden', count: 1, interval: 1 }, { type: 'siege', count: 6, interval: 1.25 }, { type: 'bulwark', count: 4, interval: 1.2 }, { type: 'sprinter', count: 20, interval: 0.32 }]
  ]
};
