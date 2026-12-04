// Ember Words — tiny WebAudio sound kit. No audio files, no network:
// every sound is synthesized on the spot. M toggles mute.

let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type, vol, when = 0, slideTo = null) {
  const a = ac();
  if (!a || muted) return;
  const t0 = a.currentTime + when;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  pick() { tone(520 + Math.random() * 120, 0.07, 'triangle', 0.12); },
  drop() { tone(300, 0.06, 'triangle', 0.08); },
  bad() { tone(160, 0.16, 'sawtooth', 0.07, 0, 110); },
  good(len = 3) {
    const base = 440 + len * 40;
    tone(base, 0.1, 'triangle', 0.14);
    tone(base * 1.25, 0.12, 'triangle', 0.14, 0.07);
    tone(base * 1.5, 0.16, 'triangle', 0.12, 0.14);
  },
  bonfire() {
    tone(392, 0.14, 'triangle', 0.16);
    tone(523, 0.14, 'triangle', 0.16, 0.09);
    tone(659, 0.14, 'triangle', 0.16, 0.18);
    tone(784, 0.3, 'triangle', 0.18, 0.27);
    tone(1046, 0.34, 'sine', 0.1, 0.27);
  },
  tick() { tone(880, 0.05, 'square', 0.05); },
  end() {
    tone(523, 0.2, 'triangle', 0.14);
    tone(440, 0.2, 'triangle', 0.14, 0.16);
    tone(349, 0.42, 'triangle', 0.14, 0.32);
  },
  toggleMute() {
    muted = !muted;
    return muted;
  },
  isMuted() { return muted; },
};
