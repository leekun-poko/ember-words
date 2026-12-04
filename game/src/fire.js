// fire.js - the campfire itself, drawn on a canvas every animation frame.
// Layered gradient tongues with additive blending, rising ember
// particles, smoke that takes over as the fire dies, glowing logs.
// The fire's level (0..1) follows the time left, so the clock is
// something you can see burning down. A bonfire triggers a flare:
// taller tongues, a burst of embers and a bright pulse of light.

const TONGUES = [
  { x: 0.50, w: 0.46, h: 1.00, sp: 1.15, ph: 0.0 },
  { x: 0.36, w: 0.34, h: 0.78, sp: 1.45, ph: 1.7 },
  { x: 0.64, w: 0.34, h: 0.82, sp: 1.32, ph: 3.1 },
  { x: 0.44, w: 0.24, h: 0.60, sp: 1.80, ph: 4.4 },
  { x: 0.57, w: 0.22, h: 0.55, sp: 1.95, ph: 5.6 },
];

function tonguePath(ctx, cx, baseY, w, h, sway) {
  ctx.beginPath();
  ctx.moveTo(cx - w, baseY);
  ctx.bezierCurveTo(cx - w * 0.95, baseY - h * 0.45, cx - w * 0.28 + sway * 0.4, baseY - h * 0.72, cx + sway, baseY - h);
  ctx.bezierCurveTo(cx + w * 0.28 + sway * 0.4, baseY - h * 0.72, cx + w * 0.95, baseY - h * 0.45, cx + w, baseY);
  ctx.closePath();
}

function tongueGradient(ctx, baseY, h, level) {
  const g = ctx.createLinearGradient(0, baseY, 0, baseY - h);
  g.addColorStop(0.0, 'rgba(214, 69, 18, 0.95)');
  g.addColorStop(0.35, 'rgba(240, 100, 35, 0.92)');
  g.addColorStop(0.68, 'rgba(255, 176, 58, 0.90)');
  g.addColorStop(1.0, 'rgba(255, 214, 110, 0)');
  return g;
}

function coreGradient(ctx, baseY, h) {
  const g = ctx.createLinearGradient(0, baseY, 0, baseY - h);
  g.addColorStop(0.0, 'rgba(255, 176, 58, 0.95)');
  g.addColorStop(0.55, 'rgba(255, 233, 168, 0.95)');
  g.addColorStop(1.0, 'rgba(255, 248, 214, 0)');
  return g;
}

export function createFire(canvas, getLevel) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const baseY = H * 0.86;
  const maxH = H * 0.74;
  let flareT = 0;        // seconds of flare left
  let last = performance.now();
  const embers = [];
  const smokes = [];
  let emberAcc = 0;
  let smokeAcc = 0;

  function spawnEmber(burst) {
    embers.push({
      x: W * (0.32 + Math.random() * 0.36),
      y: baseY - Math.random() * 14,
      vx: (Math.random() - 0.5) * 12,
      vy: -(26 + Math.random() * 46) * (burst ? 1.7 : 1),
      r: 1.1 + Math.random() * 2.3,
      life: 0,
      max: 1.4 + Math.random() * 1.8,
      hue: 18 + Math.random() * 26,
    });
  }

  function spawnSmoke() {
    smokes.push({
      x: W * (0.4 + Math.random() * 0.2),
      y: baseY - maxH * 0.35,
      vx: 5 + Math.random() * 7,
      vy: -(13 + Math.random() * 12),
      r: 13 + Math.random() * 17,
      life: 0,
      max: 2.6 + Math.random() * 1.6,
    });
  }

  function drawLogs(t) {
    // two crossed logs with a glowing heart between them
    const logGrad = (x0, y0, x1, y1) => {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, '#5a3a20');
      g.addColorStop(0.5, '#7d5230');
      g.addColorStop(1, '#4a2e18');
      return g;
    };
    ctx.save();
    ctx.translate(W / 2, baseY + 16);
    for (const [rot, len] of [[-0.13, W * 0.52], [0.16, W * 0.46]]) {
      ctx.save();
      ctx.rotate(rot);
      ctx.fillStyle = logGrad(0, -13, 0, 13);
      ctx.beginPath();
      ctx.roundRect(-len / 2, -13, len, 26, 12);
      ctx.fill();
      // cut end with rings
      ctx.fillStyle = '#c9a06b';
      ctx.beginPath();
      ctx.ellipse(len / 2 - 2, 0, 7, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(90, 58, 32, 0.8)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(len / 2 - 2, 0, 4, 7.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    // glowing coals between the logs
    const level = getLevel();
    const pulse = 0.75 + 0.25 * Math.sin(t * 3.1);
    for (let i = 0; i < 7; i++) {
      const cx = W * (0.38 + i * 0.04) + Math.sin(i * 7.3) * 4;
      const cy = baseY + 12 + Math.cos(i * 5.1) * 3;
      const r = 3.2 + (i % 3);
      const a = (0.25 + 0.55 * level) * pulse;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 2.4);
      g.addColorStop(0, `rgba(255, 170, 60, ${a})`);
      g.addColorStop(1, 'rgba(255, 90, 20, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;
    const level = Math.max(0, Math.min(1, getLevel()));
    if (flareT > 0) flareT = Math.max(0, flareT - dt);
    const flare = flareT > 0 ? Math.min(1, flareT / 0.9) : 0;

    ctx.clearRect(0, 0, W, H);

    // halo of light behind the fire, breathing with it; the radius
    // runs past the canvas edges so the falloff never clips visibly
    const haloR = W * (0.95 + 0.3 * level + 0.25 * flare);
    const halo = ctx.createRadialGradient(W / 2, baseY - maxH * 0.3, 10, W / 2, baseY - maxH * 0.3, haloR);
    halo.addColorStop(0, `rgba(255, 150, 50, ${0.30 * level + 0.22 * flare + 0.03})`);
    halo.addColorStop(0.4, `rgba(230, 90, 25, ${0.12 * level + 0.07 * flare})`);
    halo.addColorStop(0.75, `rgba(210, 75, 22, ${0.04 * level + 0.02 * flare})`);
    halo.addColorStop(1, 'rgba(200, 70, 20, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, W, H);

    // ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(W / 2, baseY + 34, W * 0.34, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    drawLogs(t);

    // flame tongues, back to front, additive so overlaps glow
    if (level > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const hBase = maxH * (0.22 + 0.78 * level) * (1 + 0.38 * flare);
      for (let i = 0; i < TONGUES.length; i++) {
        const tg = TONGUES[i];
        const flick = 1 + 0.10 * Math.sin(t * tg.sp * 3.4 + tg.ph) + 0.05 * Math.sin(t * 9.1 + tg.ph * 2.0);
        const h = hBase * tg.h * flick;
        const w = W * tg.w * 1.18 * (0.55 + 0.45 * level) * (1 + 0.1 * flare);
        const sway = Math.sin(t * 1.9 + tg.ph) * 7 * (0.4 + level);
        tonguePath(ctx, W * tg.x, baseY + 8, w / 2, h, sway);
        ctx.fillStyle = tongueGradient(ctx, baseY + 8, h, level);
        ctx.fill();
      }
      // bright core, two small tongues
      for (const tg of [TONGUES[3], TONGUES[4]]) {
        const flick = 1 + 0.12 * Math.sin(t * tg.sp * 4.2 + tg.ph);
        const h = hBase * tg.h * 1.25 * flick;
        const sway = Math.sin(t * 2.3 + tg.ph) * 5;
        tonguePath(ctx, W * tg.x, baseY + 8, W * tg.w * 0.30, h, sway);
        ctx.fillStyle = coreGradient(ctx, baseY + 8, h);
        ctx.fill();
      }
      ctx.restore();
    }

    // embers
    emberAcc += dt * (2 + level * 16 + flare * 30);
    while (emberAcc >= 1) { emberAcc -= 1; if (embers.length < 130) spawnEmber(false); }
    for (let i = embers.length - 1; i >= 0; i--) {
      const e = embers[i];
      e.life += dt;
      if (e.life >= e.max) { embers.splice(i, 1); continue; }
      e.x += e.vx * dt + Math.sin(t * 3 + e.max * 7) * 9 * dt;
      e.y += e.vy * dt;
      const fade = 1 - e.life / e.max;
      ctx.fillStyle = `hsla(${e.hue}, 100%, ${55 + fade * 20}%, ${fade * 0.9})`;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r * fade + 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // smoke: always a little, much more as the fire dies
    smokeAcc += dt * (1.2 + (1 - level) * 3.2);
    while (smokeAcc >= 1) { smokeAcc -= 1; if (smokes.length < 40) spawnSmoke(); }
    for (let i = smokes.length - 1; i >= 0; i--) {
      const s = smokes[i];
      s.life += dt;
      if (s.life >= s.max) { smokes.splice(i, 1); continue; }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.r += 7 * dt;
      const fade = Math.sin(Math.PI * Math.min(1, s.life / s.max));
      ctx.fillStyle = `rgba(168, 178, 190, ${0.10 * fade})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // soft edge fade: erase alpha near the canvas borders so the
    // painting melts into the panel behind it, with no visible seam
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const fade = (x0, y0, x1, y1, horizontal) => {
      const g = horizontal
        ? ctx.createLinearGradient(x0, 0, x1, 0)
        : ctx.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, 'rgba(0, 0, 0, 1)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0) || W, Math.abs(y1 - y0) || H);
    };
    fade(0, 0, 0, 52, false);          // top
    fade(0, H, 0, H - 26, false);      // bottom
    fade(0, 0, 30, 0, true);           // left
    fade(W, 0, W - 30, 0, true);       // right
    ctx.restore();

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  return {
    flare() {
      flareT = 1.4;
      for (let i = 0; i < 42; i++) spawnEmber(true);
    },
  };
}
