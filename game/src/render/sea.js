// Laut: gradasi kedalaman, kilau matahari, gelombang berlapis, bayangan ikan di bawah permukaan.
import { spotById } from '../data/spots.js';
export function drawSea(ctx, g, now) {
  const spot = spotById(g.spot);
  const grad = ctx.createLinearGradient(0, 452, 0, 720);
  grad.addColorStop(0, '#2a7a9e');
  grad.addColorStop(0.18, spot.sea);
  grad.addColorStop(1, '#081c33');
  ctx.fillStyle = grad; ctx.fillRect(0, 452, 1280, 268);
  ctx.fillStyle = 'rgba(255,190,100,0.30)';
  for (let i = 0; i < 46; i++) {
    const y = 458 + i * 5.6, w = 26 + ((i * 37) % 70);
    const x = 980 - w / 2 + Math.sin(now * 2 + i * 1.9) * (8 + i * 0.7);
    ctx.fillRect(x, y, w, 2.4);
  }
  for (let layer = 0; layer < 4; layer++) {
    ctx.strokeStyle = `rgba(180,230,255,${0.34 - layer * 0.06})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 16) {
      const y = 458 + layer * 34 + Math.sin(x * 0.018 + now * (1.6 + layer * 0.4) + layer * 2) * (3 + layer);
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  drawUnderwaterShadows(ctx, g, now);
  drawRipples(ctx, g, now);
}
function drawUnderwaterShadows(ctx, g, now) {
  ctx.fillStyle = 'rgba(6,26,44,0.5)';
  for (let i = 0; i < 9; i++) {
    const speed = 14 + (i % 4) * 7;
    const x = ((i * 260 + now * speed * (i % 2 ? 1 : -1)) % 1500 + 1500) % 1500 - 110;
    const y = 540 + (i % 5) * 34 + Math.sin(now * 1.4 + i * 2.1) * 7;
    const s = 0.7 + (i % 3) * 0.35, dir = i % 2 ? 1 : -1;
    ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 10, 0, 0, Math.PI * 2);
    ctx.moveTo(-32, 0); ctx.lineTo(-50, -13); ctx.lineTo(-50, 13); ctx.closePath();
    ctx.fill(); ctx.restore();
  }
}
function drawRipples(ctx, g, now) {
  for (const r of g.ripples) {
    const age = now - r.born;
    if (age > 1.6) continue;
    ctx.strokeStyle = `rgba(220,245,255,${0.75 * (1 - age / 1.6)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(r.x, r.y, 8 + age * 46, (8 + age * 46) * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
  }
  g.ripples = g.ripples.filter((r) => now - r.born <= 1.6);
}
export function drawSplashes(ctx, g, now) {
  for (const s of g.splash) {
    const age = now - s.born;
    if (age > 0.9) continue;
    ctx.fillStyle = `rgba(235,250,255,${0.9 * (1 - age / 0.9)})`;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI - Math.PI;
      const d = age * (60 + (i % 5) * 22);
      ctx.beginPath();
      ctx.arc(s.x + Math.cos(a) * d, s.y + Math.sin(a) * d * 0.8 + age * age * 130, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  g.splash = g.splash.filter((s) => now - s.born <= 0.9);
}
