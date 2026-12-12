// Emberfall transient DOM feedback: toasts + center banners (extracted from index.html).
window.EMBERFALL_UI = function ($) {
let bannerTimer = null;
function toast(msg, ms) {
  const box = $('toasts');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 450); }, ms || 2800);
  while (box.children.length > 3) box.firstChild.remove();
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
