// Emberfall deterministic RNG + math/format utilities (extracted from index.html).
window.EMBERFALL_UTILS = (() => {
let rngState = 0;
function nextRand() { rngState = (rngState + 0x6D2B79F5) >>> 0; let t = rngState; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
function seedDaily() { const d = new Date(); rngState = ((d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate()) * 2654435761) >>> 0; }
seedDaily();
const rand = (a,b) => a + nextRand()*(b-a);
const randi = (a,b) => Math.floor(rand(a,b+1));
const clamp = (v,a,b) => Math.max(a, Math.min(b,v));
const dist2 = (ax,ay,bx,by) => { const dx=ax-bx, dy=ay-by; return dx*dx+dy*dy; };
const pick = arr => arr[Math.floor(nextRand() * arr.length)];
const fmtTime = s => { s = Math.floor(s); return Math.floor(s/60) + ':' + String(s%60).padStart(2,'0'); };
const fmt = n => Math.round(n).toLocaleString('en-US');
seedDaily();
return { nextRand, seedDaily, rand, randi, clamp, dist2, pick, fmtTime, fmt };
})();
