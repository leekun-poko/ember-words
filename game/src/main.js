// Ember Words — wiring: keyboard, tile clicks, buttons, the fire's
// clock, and the staged scenes used for the entry screenshots.

import {
  newGame, startGame, pickTile, typeLetter, backspace, clearWord,
  shuffleTiles, submitWord, useHint, tick,
} from './game.js';
import { render } from './render.js';
import { sfx } from './audio.js';
import { createFire } from './fire.js';
import { ROUND_SECONDS } from './game.js';

const state = newGame();

// The canvas fire: full and calm on the title, burning with the clock
// in play, embers and smoke when it is out.
const fire = createFire(document.getElementById('fireCanvas'), () => {
  if (state.phase === 'title') return 0.85;
  if (state.phase === 'end') return 0;
  return Math.max(0, state.timeLeft / ROUND_SECONDS);
});
let lastTs = null;
let lastWholeSecond = null;

function loop(ts) {
  if (lastTs == null) lastTs = ts;
  const dt = Math.min(0.1, (ts - lastTs) / 1000);
  lastTs = ts;
  if (state.phase === 'play') {
    const before = state.phase;
    tick(state, dt);
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) sfx.tick();
      render(state);
    }
    if (before === 'play' && state.phase === 'end') {
      sfx.end();
      render(state);
    }
  }
  requestAnimationFrame(loop);
}

function doSubmit() {
  const r = submitWord(state);
  if (r === 'good') sfx.good(state.lastWord.length);
  else if (r === 'bonfire') { sfx.bonfire(); fire.flare(); }
  else if (r === 'bad') sfx.bad();
  render(state);
}

document.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const key = e.key;
  if (state.phase === 'title' && (key === 'Enter' || key === ' ')) {
    startGame(state); sfx.good(3); render(state); return;
  }
  if (state.phase === 'end' && (key.toLowerCase() === 'r' || key === 'Enter')) {
    startGame(state); render(state); return;
  }
  if (state.phase !== 'play') return;
  if (/^[a-zA-Z]$/.test(key)) {
    if (typeLetter(state, key.toUpperCase()) === 'pick') sfx.pick();
    render(state);
  } else if (key === 'Backspace') {
    e.preventDefault(); backspace(state); sfx.drop(); render(state);
  } else if (key === 'Enter') {
    doSubmit();
  } else if (key === 'Escape') {
    clearWord(state); render(state);
  } else if (key.toLowerCase() === 'h') {
    // H is also a letter key, but no rack contains H — safe as Hint.
    if (useHint(state)) sfx.pick();
    render(state);
  } else if (key.toLowerCase() === 'm') {
    sfx.toggleMute(); render(state);
  }
});

document.getElementById('tiles').addEventListener('click', (e) => {
  const btn = e.target.closest('.tile');
  if (!btn) return;
  const r = pickTile(state, Number(btn.dataset.rack));
  if (r === 'pick') sfx.pick(); else if (r === 'drop') sfx.drop();
  render(state);
});

document.getElementById('btn-submit').addEventListener('click', doSubmit);
document.getElementById('btn-clear').addEventListener('click', () => { clearWord(state); render(state); });
document.getElementById('btn-shuffle').addEventListener('click', () => { shuffleTiles(state); sfx.drop(); render(state); });
document.getElementById('btn-hint').addEventListener('click', () => { if (useHint(state)) sfx.pick(); render(state); });
document.getElementById('btn-start').addEventListener('click', () => { startGame(state); sfx.good(3); render(state); });
document.getElementById('btn-again').addEventListener('click', () => { startGame(state); render(state); });

// ---- staged scenes for screenshots (?shot=cover|play|bonus|end) ----
function stage(name) {
  if (name === 'cover') {
    state.phase = 'title';
    state.timeLeft = 88;
    state.message = '';
  } else if (name === 'play' || name === 'bonus' || name === 'end') {
    startGame(state);
    state.rackOrder = [0, 1, 2, 3, 4, 5];
    state.rackIndex = 0;
    state.displayOrder = null;
    // A believable mid-game: three words already found on rack one.
    state.found = ['alert', 'plate', 'petal'];
    state.foundOnRack = ['alert', 'plate', 'petal'];
    state.score = 30 + 50 + 80 + 120; // includes one earlier 6-letter word
    state.bestWord = 'alert';
    if (name === 'play') {
      state.timeLeft = 63;
      state.current = [0, 5, 1]; // P, E, L — a word on its way
      state.message = 'PETAL feeds the fire — +80 points, +2s.';
      state.messageKind = 'good';
    } else if (name === 'bonus') {
      // The moment just after a BONFIRE word: the old rack is spent,
      // fresh logs (the next rack) have already rolled in.
      state.timeLeft = 71;
      state.score += 200;
      state.found.push('plaster');
      state.bestWord = 'plaster';
      state.flare = 1;
      state.rackIndex = 1;
      state.foundOnRack = [];
      state.displayOrder = null;
      state.message = 'BONFIRE! PLASTER uses every log — +200 and +8s of fire! Fresh logs roll in!';
      state.messageKind = 'bonfire';
      fire.flare();
    } else {
      state.phase = 'end';
      state.timeLeft = 0;
      state.score = 1480;
      state.found = ['alert', 'plate', 'petal', 'staple', 'plaster', 'train', 'satin', 'snare', 'blast', 'table', 'certain', 'nectar'];
      state.bestWord = 'plaster';
    }
  }
  render(state);
  window.__shotReady = true;
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stage(shot); else render(state);
requestAnimationFrame(loop);
