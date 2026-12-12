// Emberfall procedural audio (extracted from index.html).
// Factory takes live getters for settings/muted so the main script keeps
// the single source of truth for both.
window.EMBERFALL_AUDIO = function (getSettings, isMuted, pick) {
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
  // Explicitly disconnect ended nodes: destination-connected graphs are retained
  // by some engines (notably WebKit), which leaked CPU/memory over long sessions.
  o.onended = () => { try { o.disconnect(); g.disconnect(); } catch (e) {} };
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
let musicNext = 0, musicStep = 0;
const CHORDS = [[110, 164.81, 220, 261.63], [87.31, 130.81, 174.61, 220], [98, 146.83, 196, 246.94], [110, 164.81, 220, 329.63]];
function musicTick() {
    if (!audioCtx || isMuted() || !getSettings().music || document.hidden) return;
  const now = audioCtx.currentTime;
  if (now < musicNext) return;
  const chord = CHORDS[musicStep % CHORDS.length];
  const master = audioCtx.createGain();
  master.gain.value = getSettings().musicVol;
  master.connect(audioCtx.destination);
  for (const f of chord) {
    const o = audioCtx.createOscillator(), og = audioCtx.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    og.gain.setValueAtTime(0, now);
    og.gain.linearRampToValueAtTime(0.05, now + 1.2);
    og.gain.linearRampToValueAtTime(0.0001, now + 4.2);
    o.connect(og); og.connect(master);
    o.start(now); o.stop(now + 4.3);
    o.onended = () => { try { o.disconnect(); og.disconnect(); master.disconnect(); } catch (e) {} };
  }
  if (Math.random() < 0.75) {
    const scale = [440, 523.25, 587.33, 659.25, 783.99, 880];
    const o = audioCtx.createOscillator(), og = audioCtx.createGain();
    o.type = 'triangle';
    o.frequency.value = pick(scale);
    og.gain.setValueAtTime(0.028 * getSettings().musicVol * 2, now + 0.8);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    o.connect(og); og.connect(master);
    o.start(now + 0.8); o.stop(now + 2.3);
    o.onended = () => { try { o.disconnect(); og.disconnect(); } catch (e) {} };
  }
  musicStep++;
  musicNext = now + 4;
}
return { ensureAudio, tone, sndShoot, sndHitE, sndDie, sndHurt, sndDash, sndLevel, sndDraft, sndOver, sndPickup, resetStreak: () => { pickupStreak = 0; pickupStreakT = 0; }, ctx: () => audioCtx, tickMusic: musicTick };
};
