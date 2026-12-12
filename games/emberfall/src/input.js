// Emberfall action-mapped input tables (extracted from index.html).
window.EMBERFALL_INPUT = (() => {
const MOVE_KEYS = { left: ['arrowleft', 'a'], right: ['arrowright', 'd'], up: ['arrowup', 'w'], down: ['arrowdown', 's'] };
const KEY_ACTIONS = [
  { action: 'confirm', keys: ['enter', ' '] },
  { action: 'draft1', keys: ['1'] },
  { action: 'draft2', keys: ['2'] },
  { action: 'draft3', keys: ['3'] },
  { action: 'reroll', keys: ['r'] },
  { action: 'toggleMap', keys: ['tab'] },
  { action: 'fullscreen', keys: ['f'] },
  { action: 'mute', keys: ['m'] },
  { action: 'ping', keys: ['g'] },
  { action: 'pause', keys: ['p', 'escape'] }
];
return { MOVE_KEYS, KEY_ACTIONS };
})();
