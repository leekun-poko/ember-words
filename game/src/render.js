// Ember Words — everything the player sees. The fire is drawn with
// layered SVG flames whose height follows the time left, so the clock
// is something you can feel, not just read.

import { rackOf, currentWord, displayLetters, rankFor, ROUND_SECONDS } from './game.js';
import { longestWord } from './words.js';

const $ = (id) => document.getElementById(id);

export function flameSVG(scale) {
  // Three layered flame tongues. scale 0..1 follows the fire's health.
  const h = 40 + scale * 130;
  const w = 54 + scale * 26;
  const cx = 110;
  const base = 218;
  const tip = base - h;
  const inner = base - h * 0.62;
  const core = base - h * 0.34;
  return `
  <svg viewBox="0 0 220 230" class="flames" aria-hidden="true">
    <ellipse cx="${cx}" cy="216" rx="86" ry="12" class="ash"/>
    <path class="flame outer" d="M ${cx - w} 214 Q ${cx - w * 0.9} ${base - h * 0.55} ${cx} ${tip}
      Q ${cx + w * 0.9} ${base - h * 0.55} ${cx + w} 214 Q ${cx} ${base + 14} ${cx - w} 214 Z"/>
    <path class="flame mid" d="M ${cx - w * 0.62} 214 Q ${cx - w * 0.55} ${base - h * 0.4} ${cx} ${inner}
      Q ${cx + w * 0.55} ${base - h * 0.4} ${cx + w * 0.62} 214 Q ${cx} ${base + 10} ${cx - w * 0.62} 214 Z"/>
    <path class="flame core" d="M ${cx - w * 0.32} 214 Q ${cx - w * 0.3} ${base - h * 0.22} ${cx} ${core}
      Q ${cx + w * 0.3} ${base - h * 0.22} ${cx + w * 0.32} 214 Q ${cx} ${base + 6} ${cx - w * 0.32} 214 Z"/>
    <g class="logs">
      <rect x="34" y="206" width="152" height="17" rx="8" transform="rotate(-4 110 214)"/>
      <rect x="40" y="200" width="140" height="16" rx="8" transform="rotate(5 110 208)"/>
    </g>
  </svg>`;
}

export function render(state) {
  const rack = rackOf(state);
  const frac = Math.max(0, state.timeLeft / ROUND_SECONDS);

  $('firebox').innerHTML = flameSVG(frac);
  $('firebox').classList.toggle('flare', state.flare > 0 && state.phase === 'play');
  $('timebar-fill').style.width = `${frac * 100}%`;
  $('timebar-fill').className = frac < 0.25 ? 'low' : '';
  $('timelabel').textContent = `${Math.ceil(state.timeLeft)}s of fire left`;
  $('rackname').textContent = state.phase === 'title' ? 'A word game by the campfire' : `Rack: ${rack.name}`;
  $('score').textContent = state.score;
  $('foundcount').textContent = state.found.length;

  // Tiles, in display order. A tile in the current word is lifted and lit.
  const tiles = displayLetters(state);
  $('tiles').innerHTML = tiles
    .map(({ letter, rackIndex }) => {
      const used = state.current.includes(rackIndex);
      return `<button class="tile${used ? ' used' : ''}" data-rack="${rackIndex}">${letter}</button>`;
    })
    .join('');

  // The word being built, as slots.
  const word = currentWord(state);
  $('wordslots').innerHTML = word
    ? [...word].map((ch) => `<span class="slot filled">${ch}</span>`).join('')
    : '<span class="slotghost">type or tap letters…</span>';

  const msg = $('message');
  msg.textContent = state.message || '';
  msg.className = `msg ${state.messageKind || ''}`;
  if (state.shake) {
    msg.classList.remove('shake');
    void msg.offsetWidth;
    msg.classList.add('shake');
  }

  // Found words as little embers, newest last.
  $('foundlist').innerHTML = state.found.length
    ? state.found
        .map((w) => `<span class="ember${w.length === 7 ? ' big' : ''}">${w.toUpperCase()}</span>`)
        .join('')
    : '<span class="none-yet">No words yet — the fire is hungry.</span>';

  // Rack intel strip: how much is still hiding in these logs.
  const remaining = rack.words.filter((w) => !state.found.includes(w)).length;
  $('intel-hiding').textContent = state.phase === 'play' ? remaining : '–';
  $('intel-bonfires').textContent = state.found.filter((w) => w.length === 7).length;
  $('intel-best').textContent = state.bestWord ? state.bestWord.toUpperCase() : '—';
  $('intel-longest').textContent = `${longestWord(rack).length} letters`;

  $('goal').textContent =
    state.phase === 'play'
      ? `Find ${Math.max(0, 6 - state.foundOnRack.length)} more on this rack for fresh logs — or one 7-letter BONFIRE word.`
      : '';

  $('title-screen').classList.toggle('show', state.phase === 'title');
  $('end-screen').classList.toggle('show', state.phase === 'end');
  if (state.phase === 'end') {
    $('end-score').textContent = state.score;
    $('end-rank').textContent = rankFor(state);
    $('end-words').textContent = state.found.length;
    $('end-best').textContent = state.bestWord ? state.bestWord.toUpperCase() : '—';
    $('end-list').innerHTML = state.found
      .map((w) => `<span class="ember${w.length === 7 ? ' big' : ''}">${w.toUpperCase()}</span>`)
      .join('');
  }

  // A status line a screenshot harness (and screen readers) can read.
  $('status').textContent =
    `phase=${state.phase} score=${state.score} found=${state.found.length} ` +
    `time=${Math.ceil(state.timeLeft)} rack=${rack.name} word=${word}`;
}
