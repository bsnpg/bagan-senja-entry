// Langit senja bergradasi, matahari turun, awan, burung camar, hover angkot lewat di latar 2520.
import { spotById } from '../data/spots.js';
import { sunHeight } from '../sim/day-cycle.js';
export function drawSky(ctx, g, now) {
  const spot = spotById(g.spot);
  const grad = ctx.createLinearGradient(0, 0, 0, 452);
  grad.addColorStop(0, spot.sky[0]);
  grad.addColorStop(0.55, '#8a4a7a');
  grad.addColorStop(0.85, spot.sky[1]);
  grad.addColorStop(1, '#ffc46b');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1280, 452);
  const sunY = 430 - sunHeight(g) * 300, sunX = 980;
  const glow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 220);
  glow.addColorStop(0, 'rgba(255,214,140,0.95)');
  glow.addColorStop(0.25, 'rgba(255,160,80,0.45)');
  glow.addColorStop(1, 'rgba(255,140,60,0)');
  ctx.fillStyle = glow; ctx.fillRect(sunX - 230, sunY - 230, 460, 460);
  ctx.fillStyle = '#ffe3a3';
  ctx.beginPath(); ctx.arc(sunX, sunY, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(90,40,90,0.55)';
  for (let i = 0; i < 7; i++) {
    const cx = ((i * 230 + now * (4 + i)) % 1450) - 90, cy = 60 + (i % 3) * 52;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 95, 17, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 55, cy + 8, 70, 13, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  drawHoverAngkot(ctx, g, now);
  drawBirds(ctx, now);
  drawFarIslands(ctx);
}
function drawFarIslands(ctx) {
  ctx.fillStyle = 'rgba(58,32,84,0.85)';
  ctx.beginPath();
  ctx.moveTo(0, 452); ctx.lineTo(0, 408); ctx.quadraticCurveTo(150, 362, 320, 404);
  ctx.quadraticCurveTo(470, 436, 620, 452); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(1280, 452); ctx.lineTo(1280, 396); ctx.quadraticCurveTo(1140, 356, 1010, 402);
  ctx.quadraticCurveTo(920, 434, 840, 452); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,20,64,0.9)'; ctx.lineWidth = 4;
  for (const px of [120, 210, 1080, 1170]) {
    ctx.beginPath(); ctx.moveTo(px, 412); ctx.quadraticCurveTo(px + 6, 378, px + 16, 366); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const a = -0.4 - i * 0.5;
      ctx.beginPath(); ctx.moveTo(px + 16, 366);
      ctx.quadraticCurveTo(px + 16 + Math.cos(a) * 26, 366 + Math.sin(a) * 18 - 6, px + 16 + Math.cos(a) * 42, 366 + Math.sin(a) * 26 + 8);
      ctx.stroke();
    }
  }
}
function drawHoverAngkot(ctx, g, now) {
  const x = ((now * 26) % 1700) - 260, y = 168 + Math.sin(now * 1.3) * 7;
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(255,180,90,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 34, 74, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2a541';
  ctx.beginPath(); ctx.roundRect(-62, -22, 124, 40, 14); ctx.fill();
  ctx.fillStyle = '#2e7d6b'; ctx.fillRect(-62, 4, 124, 14);
  ctx.fillStyle = '#bfe9ff';
  for (let i = 0; i < 4; i++) ctx.fillRect(-50 + i * 27, -16, 20, 15);
  ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(60, 8, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a3a1a'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('ANGKOT 2520', 0, 15);
  ctx.restore();
}
function drawBirds(ctx, now) {
  ctx.strokeStyle = 'rgba(40,24,60,0.85)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 6; i++) {
    const x = ((i * 310 + now * 34) % 1400) - 60, y = 96 + (i % 3) * 34 + Math.sin(now * 2 + i) * 6;
    const flap = Math.sin(now * 7 + i * 1.7) * 6;
    ctx.beginPath();
    ctx.moveTo(x - 13, y - flap); ctx.quadraticCurveTo(x - 4, y + 3, x, y);
    ctx.quadraticCurveTo(x + 4, y + 3, x + 13, y - flap); ctx.stroke();
  }
}
