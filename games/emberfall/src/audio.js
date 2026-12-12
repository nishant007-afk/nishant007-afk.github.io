// Emberfall procedural audio (extracted from index.html).
// Factory takes live getters for settings/muted so the main script keeps
// the single source of truth for both.
window.EMBERFALL_AUDIO = function (getSettings, isMuted) {
let audioCtx = null, lastSnd = {};
function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e) { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}
function tone(freq, dur, type, vol, slideTo, delay, throttleKey, throttleMs) {
  if (!audioCtx || isMuted()) return;
  if (throttleKey) {
    const now = performance.now();
    if (now - (lastSnd[throttleKey] || 0) < (throttleMs || 80)) return;
    lastSnd[throttleKey] = now;
  }
  const t = audioCtx.currentTime + (delay || 0);
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type || 'triangle';
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
  g.gain.setValueAtTime((vol || 0.06) * getSettings().sfxVol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(t); o.stop(t + dur);
}
const sndShoot = () => tone(720, .07, 'square', .018, 260, 0, 'shoot', 90);
const sndHitE = () => tone(300, .05, 'square', .02, 160, 0, 'hite', 70);
const sndDie = () => tone(240, .18, 'sawtooth', .045, 60, 0, 'die', 60);
const sndHurt = () => tone(150, .22, 'sawtooth', .09, 55);
const sndDash = () => tone(280, .18, 'sine', .07, 900);
const sndLevel = () => { [523,659,784,1046].forEach((f,i)=>tone(f,.16,'triangle',.08,null,i*.08)); };
const sndDraft = () => { tone(880,.1,'triangle',.08); tone(1318,.16,'triangle',.08,null,.08); };
const sndOver = () => { tone(392,.3,'triangle',.09); tone(311,.3,'triangle',.09,null,.22); tone(233,.5,'triangle',.09,null,.44); };
let pickupStreak = 0, pickupStreakT = 0;
function sndPickup() {
  const now = performance.now();
  if (now - pickupStreakT > 900) pickupStreak = 0;
  pickupStreakT = now;
  pickupStreak = Math.min(pickupStreak + 1, 24);
  tone(620 + pickupStreak*36, .07, 'sine', .035, null, 0, 'pick', 45);
}
return { ensureAudio, tone, sndShoot, sndHitE, sndDie, sndHurt, sndDash, sndLevel, sndDraft, sndOver, sndPickup, resetStreak: () => { pickupStreak = 0; pickupStreakT = 0; }, ctx: () => audioCtx };
};
