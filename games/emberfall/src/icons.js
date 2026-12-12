// Emberfall custom SVG icon set (extracted from index.html; zero-build static module).
window.EMBERFALL_ICONS = (() => {
const OUTLINE = '#2a1a0e';
function svgWrap(inner, cls) {
  return '<svg class="svgicon ' + (cls||'') + '" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + inner + '</svg>';
}
function G(inner, w) {
  return '<g stroke="' + OUTLINE + '" stroke-width="' + (w||2.6) + '" stroke-linejoin="round" stroke-linecap="round">' + inner + '</g>';
}
const ICONS = {
  flame: svgWrap(G('<path d="M32 5c3 11 15 16 15 29a15 15 0 0 1-30 0c0-8 5-12 8-17 1 4 2 7 5 9-2-8-1-15 2-21Z" fill="#ff8a2a"/><path d="M32 39c-4-3-6-7-4-12 1-3 4-5 4-9 3 4 7 8 7 13a7 7 0 0 1-7 8Z" fill="#ffd166" stroke="none"/>')),
  heart: svgWrap(G('<path d="M32 54S12 40 12 26a10 10 0 0 1 20-5 10 10 0 0 1 20 5c0 14-20 28-20 28Z" fill="#ff5a6e"/>')),
  skull: svgWrap(G('<path d="M18 30a14 13 0 0 1 28 0c0 6-2 9-5 11v7H23v-7c-3-2-5-5-5-11Z" fill="#e8e4d8"/><circle cx="25" cy="31" r="3.4" fill="#2a1a0e" stroke="none"/><circle cx="39" cy="31" r="3.4" fill="#2a1a0e" stroke="none"/><path d="M32 38l-2.4 4h4.8Z" fill="#2a1a0e" stroke="none"/>')),
  pause: svgWrap(G('<rect x="18" y="12" width="10" height="40" rx="3" fill="currentColor"/><rect x="36" y="12" width="10" height="40" rx="3" fill="currentColor"/>')),
  expand: svgWrap(G('<path d="M22 10H10v12M42 10h12v12M54 42v12H42M22 54H10V42" fill="none" stroke="currentColor" stroke-width="5"/>')),
  gear: svgWrap('<path fill="currentColor" fill-rule="evenodd" d="M26.4 5.6L37.6 5.6L42 14.7L52.1 13.9L57.7 23.7L52 32L57.7 40.3L52.1 50.1L42 49.3L37.6 58.4L26.4 58.4L22 49.3L11.9 50.1L6.3 40.3L12 32L6.3 23.7L11.9 13.9L22 14.7Z M32 25a7 7 0 1 0 0 14 7 7 0 1 0 0-14Z"/>'),
  clock: svgWrap(G('<circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M32 20v12l8 5" fill="none" stroke="currentColor" stroke-width="4"/>')),
  play: svgWrap(G('<path d="M20 12l32 20-32 20Z" fill="#f5eedd"/>')),
  dash: svgWrap(G('<path d="M6 22h14M2 34h18M8 46h12" fill="none" stroke="#ff9a3c" stroke-width="5"/><path d="M27 14l14 18-14 18M43 14l14 18-14 18" fill="none" stroke="#ffb020" stroke-width="6"/>')),
  move: svgWrap(G('<path d="M32 12v9M32 43v9M12 32h9M43 32h9" stroke="#ffb020" stroke-width="5" fill="none"/><path d="M23 18l9-9 9 9M23 46l9 9 9-9M18 23l-9 9 9 9M46 23l9 9-9 9" fill="none" stroke="#ff9a3c" stroke-width="4.2"/>')),
  gem: svgWrap(G('<path d="M14 22h36l-6 26H20Z" fill="#67e8f9"/><path d="M20 22l6-10h12l6 10M20 22l12 26M44 22L32 48M14 22h36" fill="none" stroke="#2b7d94" stroke-width="2"/>')),
  speaker: svgWrap(G('<path d="M10 26h7l12-10v32L17 38h-7Z" fill="currentColor"/><path d="M36 24c4 4 4 12 0 16M42 19c7 7 7 19 0 26" fill="none" stroke="currentColor" stroke-width="3"/>')),
  speakerOff: svgWrap(G('<path d="M10 26h7l12-10v32L17 38h-7Z" fill="currentColor" opacity="0.55"/><path d="M38 26l16 16M54 26L38 42" stroke="currentColor" stroke-width="3.4" fill="none"/>')),
  sword: svgWrap(G('<path d="M46 8L18 38l-4 12 12-4L50 18Z" fill="#dbe7ee"/><path d="M14 42l8 8M18 34l12 12" stroke="#8a5a33" stroke-width="5" fill="none"/>')),
  bolt: svgWrap(G('<path d="M36 4L14 36h14l-6 24 26-34H32Z" fill="#ffb020"/>')),
  split: svgWrap(G('<path d="M32 58C24 44 22 30 32 8c10 22 8 36 0 50Z" fill="#ff8a2a"/><path d="M14 40C10 30 12 20 20 12c4 10 2 22-6 28Z" fill="#ffb020"/><path d="M50 40c4-10 2-20-6-28-4 10-2 22 6 28Z" fill="#ffb020"/>')),
  orbit: svgWrap(G('<circle cx="32" cy="32" r="7" fill="#ff8a2a"/><circle cx="32" cy="10" r="5" fill="#ffd166"/><circle cx="51" cy="42" r="5" fill="#ffd166"/><circle cx="13" cy="42" r="5" fill="#ffd166"/><path d="M32 15a17 17 0 0 1 15 23M43 48a17 17 0 0 1-24 2M17 47a17 17 0 0 1-1-24" fill="none" stroke="#ff9a3c" stroke-width="2.4" stroke-dasharray="4 5"/>')),
  nova: svgWrap(G('<circle cx="32" cy="32" r="6" fill="#ffd166"/><circle cx="32" cy="32" r="13" fill="none" stroke="#ff8a2a" stroke-width="4"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5" stroke="#ffb020" stroke-width="4" fill="none"/>')),
  wisp: svgWrap(G('<path d="M32 8a16 16 0 0 1 16 16c0 9-3 13-5 20l-5-6-6 6-6-6-5 6c-2-7-5-11-5-20a16 16 0 0 1 16-16Z" fill="#67e8f9"/><circle cx="26" cy="26" r="2.6" fill="#0b2b33" stroke="none"/><circle cx="38" cy="26" r="2.6" fill="#0b2b33" stroke="none"/>')),
  boot: svgWrap(G('<path d="M20 8h14v24l16 6c5 2 6 6 6 10v8H20Z" fill="#8a5a33"/><path d="M20 48h36" stroke="#6e4525" stroke-width="6"/><path d="M8 24h8M5 34h8M8 44h8" stroke="#67e8f9" stroke-width="3.4" fill="none"/>')),
  magnet: svgWrap(G('<path d="M18 8v22a14 14 0 0 0 28 0V8" fill="none" stroke="#e8503a" stroke-width="11"/><rect x="12" y="6" width="12" height="12" rx="3" fill="#dbe7ee" stroke="none"/><rect x="40" y="6" width="12" height="12" rx="3" fill="#dbe7ee" stroke="none"/>')),
  shield: svgWrap(G('<path d="M32 6l20 7v16c0 13-8 24-20 29C20 53 12 42 12 29V13Z" fill="#14b8a6"/><path d="M22 32l7 7 14-15" fill="none" stroke="#ffffff" stroke-width="4.4"/>')),
  star: svgWrap(G('<path d="M32 6l7.2 16.8L57 25l-13.2 12 3.9 17.6L32 45.4 16.3 54.6 20.2 37 7 25l17.8-2.2Z" fill="#ffd166"/>')),
  wind: svgWrap(G('<path d="M8 22h30a8 8 0 1 0-8-8M4 34h40a8 8 0 1 1-8 8M10 46h22" fill="none" stroke="#67e8f9" stroke-width="5"/>')),
  globe: svgWrap(G('<circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" stroke-width="4"/><path d="M8 32h48M32 8c9 8 9 40 0 48M32 8c-9 8-9 40 0 48M14 20h36M14 44h36" fill="none" stroke="currentColor" stroke-width="3.2"/>')),
  trophy: svgWrap(G('<path d="M16 10h32v14a16 16 0 0 1-32 0Z" fill="#ffd166"/><path d="M16 14H8a8 8 0 0 0 9 14M48 14h8a8 8 0 0 1-9 14" fill="none" stroke="#ffd166" stroke-width="4"/><path d="M32 40v8M22 54h20M28 48h8v6h-8Z" fill="#ffb020"/>'), 'trophy-icon'),
  thumbsUp: svgWrap(G('<path d="M18 38h10V56H14V32h6l6-18c5 0 8 3 8 8l-2 8h18a6 6 0 0 1 6 7l-3 13a6 6 0 0 1-6 5H24" fill="none" stroke="currentColor" stroke-width="3.4"/>')),
  thumbsDown: svgWrap(G('<path d="M46 26H36V8h14v24h-6l-6 18c-5 0-8-3-8-8l2-8H14a6 6 0 0 1-6-7l3-13a6 6 0 0 1 6-5h13" fill="none" stroke="currentColor" stroke-width="3.4" transform="rotate(180 32 32)"/>')),
  video: svgWrap(G('<rect x="8" y="14" width="36" height="36" rx="8" fill="none" stroke="currentColor" stroke-width="4"/><path d="M44 28l14-8v24l-14-8" fill="none" stroke="currentColor" stroke-width="4"/>')),
  map: svgWrap(G('<path d="M8 14l16-5 16 6 16-5v40l-16 5-16-6-16 5Z" fill="none" stroke="currentColor" stroke-width="4"/><path d="M24 9v40M40 15v40" fill="none" stroke="currentColor" stroke-width="3.2"/>')),
  pin: svgWrap(G('<path d="M32 56S14 36 14 24a18 18 0 0 1 36 0c0 12-18 32-18 32Z" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="32" cy="24" r="6" fill="currentColor"/>'))
};
return ICONS;
})();
