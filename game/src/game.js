// Ember Words — game state and rules.
//
// The twist: the campfire IS the clock. You get 100 seconds of fire.
// Every word you feed it earns a little time back, and a seven-letter
// BONFIRE word (one that uses every tile) earns a lot — but the rack
// burns down as you play: find six words on one rack, or its big word,
// and fresh logs (a new rack) roll in. Miss, and the fire just keeps
// sinking. Type with the keyboard or tap the tiles.

import { RACKS, POINTS, canSpell } from './words.js';

export const ROUND_SECONDS = 100;
export const WORDS_PER_RACK = 6;

export function newGame() {
  return {
    phase: 'title', // title | play | end
    timeLeft: ROUND_SECONDS,
    score: 0,
    rackIndex: 0,
    rackOrder: shuffle([...RACKS.keys()]),
    found: [],          // every word found this game, in order
    foundOnRack: [],    // words found on the current rack
    current: [],        // tile indexes chosen for the word being built
    message: '',
    messageKind: '',    // good | bad | bonfire | info
    lastWord: '',
    bestWord: '',
    hintsUsed: 0,
    shake: 0,
    flare: 0,           // fire flare animation counter after a bonfire
  };
}

export function rackOf(state) {
  return RACKS[state.rackOrder[state.rackIndex % state.rackOrder.length]];
}

export function currentWord(state) {
  const rack = rackOf(state);
  return state.current.map((i) => rack.letters[i]).join('');
}

export function startGame(state) {
  Object.assign(state, newGame(), { phase: 'play' });
  state.message = 'The fire is lit. Feed it words!';
  state.messageKind = 'info';
  return state;
}

export function pickTile(state, idx) {
  if (state.phase !== 'play') return 'ignore';
  if (state.current.includes(idx)) {
    state.current = state.current.filter((i) => i !== idx);
    return 'drop';
  }
  if (state.current.length >= 7) return 'ignore';
  state.current.push(idx);
  return 'pick';
}

export function typeLetter(state, letter) {
  if (state.phase !== 'play') return 'ignore';
  const rack = rackOf(state);
  for (let i = 0; i < rack.letters.length; i++) {
    if (rack.letters[i] === letter && !state.current.includes(i)) {
      state.current.push(i);
      return 'pick';
    }
  }
  return 'ignore';
}

export function backspace(state) {
  state.current.pop();
}

export function clearWord(state) {
  state.current = [];
}

export function shuffleTiles(state) {
  // Shuffle is purely visual: it reorders the rack's letters for this
  // visit. The rack's word list does not change. We keep a display
  // order on the state so render and input agree on indexes.
  const order = state.displayOrder
    ? [...state.displayOrder]
    : rackOf(state).letters.map((_, i) => i);
  shuffle(order);
  state.displayOrder = order;
}

export function displayLetters(state) {
  const rack = rackOf(state);
  const order = state.displayOrder || rack.letters.map((_, i) => i);
  return order.map((i) => ({ letter: rack.letters[i], rackIndex: i }));
}

export function submitWord(state) {
  if (state.phase !== 'play') return 'ignore';
  const rack = rackOf(state);
  const word = currentWord(state).toLowerCase();

  if (word.length < 3) {
    return fail(state, 'Too short — the fire wants 3 letters or more.');
  }
  if (!canSpell(word, rack.letters)) {
    return fail(state, 'Those letters are not on the logs.');
  }
  if (state.found.includes(word)) {
    return fail(state, `“${word.toUpperCase()}” already fed the fire.`);
  }
  if (!rack.words.includes(word)) {
    return fail(state, `The fire doesn't know “${word.toUpperCase()}” yet.`);
  }

  const pts = POINTS[word.length] || 30;
  state.score += pts;
  state.found.push(word);
  state.foundOnRack.push(word);
  state.lastWord = word;
  if (word.length >= state.bestWord.length) state.bestWord = word;
  state.current = [];

  if (word.length === 7) {
    state.timeLeft = Math.min(ROUND_SECONDS, state.timeLeft + 8);
    state.flare += 1;
    state.message = `BONFIRE! ${word.toUpperCase()} uses every log — +${pts} and +8s of fire!`;
    state.messageKind = 'bonfire';
    nextRack(state);
    return 'bonfire';
  }

  state.timeLeft = Math.min(ROUND_SECONDS, state.timeLeft + 2);
  state.message = `${word.toUpperCase()} feeds the fire — +${pts} points, +2s.`;
  state.messageKind = 'good';
  if (state.foundOnRack.length >= WORDS_PER_RACK) nextRack(state);
  return 'good';
}

function fail(state, why) {
  state.message = why;
  state.messageKind = 'bad';
  state.shake += 1;
  return 'bad';
}

function nextRack(state) {
  state.rackIndex += 1;
  state.foundOnRack = [];
  state.displayOrder = null;
  state.message += ' Fresh logs roll in!';
}

export function useHint(state) {
  if (state.phase !== 'play') return null;
  const rack = rackOf(state);
  const remaining = rack.words
    .filter((w) => !state.found.includes(w))
    .sort((a, b) => b.length - a.length);
  if (!remaining.length) return null;
  const target = remaining[0];
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 25);
  state.message =
    `Hint (−25): a ${target.length}-letter word hides here, starting ` +
    `${target.slice(0, 2).toUpperCase()}…`;
  state.messageKind = 'info';
  return target;
}

export function tick(state, dt) {
  if (state.phase !== 'play') return;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    state.phase = 'end';
  }
}

export function rankFor(state) {
  const n = state.found.length;
  if (state.score >= 2200) return 'Ember Master';
  if (state.score >= 1500) return 'Flame Bard';
  if (state.score >= 900) return 'Kindling Keeper';
  if (n >= 4) return 'Spark Starter';
  return 'First Spark';
}

export function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
