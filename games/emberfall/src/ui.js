// Emberfall transient DOM feedback: toasts + center banners (extracted from index.html).
window.EMBERFALL_UI = function ($) {
let bannerTimer = null;
function toast(msg, ms) {
  const box = $('toasts');
  if (!box) return;
  box.innerHTML = ''; // one toast at a time: a new message replaces, never stacks into a pile
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => { if (el.parentNode === box) el.remove(); }, 450); }, ms || 2800);
}
function showBanner(text, big) {
  const b = $('banner');
  b.textContent = text;
  b.classList.toggle('clear', !!big);
  b.classList.add('on');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => { b.classList.remove('on'); b.classList.remove('clear'); }, big ? 2600 : 2100);
}
return { toast, showBanner };
};
