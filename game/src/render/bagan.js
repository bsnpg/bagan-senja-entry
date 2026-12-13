// Bagan bambu: tiang, lantai anyaman, gubuk, lampu petromaks menyala, keranjang hasil.
import { basketKg } from '../core/state.js';
export function drawBagan(ctx, g, now) {
  ctx.strokeStyle = '#6b4a2a'; ctx.lineCap = 'round';
  for (const [x, lean] of [[70, -14], [150, 8], [245, -8], [345, 16]]) {
    ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(x + lean, 452); ctx.lineTo(x, 640); ctx.stroke();
    ctx.lineWidth = 5; ctx.strokeStyle = '#8a6238';
    ctx.beginPath(); ctx.moveTo(x + lean + 3, 452); ctx.lineTo(x + 3, 640); ctx.stroke();
    ctx.strokeStyle = '#6b4a2a';
  }
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(52, 560); ctx.lineTo(368, 548); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(60, 452); ctx.lineTo(340, 640); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(350, 452); ctx.lineTo(90, 640); ctx.stroke();
  ctx.fillStyle = '#9a6b3a'; ctx.fillRect(28, 438, 356, 16);
  ctx.fillStyle = '#b07f45';
  for (let x = 32; x < 380; x += 22) ctx.fillRect(x, 438, 12, 16);
  ctx.fillStyle = '#7a5230'; ctx.fillRect(28, 452, 356, 7);
  drawHut(ctx, now);
  drawLamp(ctx, g, now);
  drawBasket(ctx, g);
  drawNet(ctx, now);
}
function drawHut(ctx, now) {
  ctx.fillStyle = '#8a5f36'; ctx.fillRect(52, 348, 118, 92);
  ctx.fillStyle = '#6e4a2a';
  for (let y = 356; y < 436; y += 16) ctx.fillRect(52, y, 118, 3);
  ctx.fillStyle = '#3d2c1c'; ctx.fillRect(96, 382, 34, 58);
  ctx.fillStyle = '#ffd98a'; ctx.fillRect(62, 366, 24, 24);
  ctx.strokeStyle = '#5a3f22'; ctx.lineWidth = 3; ctx.strokeRect(62, 366, 24, 24);
  ctx.fillStyle = '#a8452e';
  ctx.beginPath();
  ctx.moveTo(38, 352); ctx.lineTo(111, 300); ctx.lineTo(186, 352); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c25538';
  ctx.beginPath();
  ctx.moveTo(38, 352); ctx.lineTo(111, 300); ctx.lineTo(128, 352); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,220,0.75)'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(150, 318);
  ctx.quadraticCurveTo(158 + Math.sin(now * 1.6) * 5, 292, 146 + Math.sin(now * 1.6 + 1) * 9, 268);
  ctx.stroke();
}
function drawLamp(ctx, g, now) {
  const x = 372, y = 356, flicker = 0.9 + Math.sin(now * 11) * 0.06 + Math.sin(now * 23) * 0.04;
  ctx.strokeStyle = '#5a3f22'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(384, 452); ctx.lineTo(384, 330); ctx.lineTo(372, 330); ctx.stroke();
  const glow = ctx.createRadialGradient(x, y, 4, x, y, 130 * flicker * (1 + g.gear.lamp * 0.18));
  glow.addColorStop(0, 'rgba(255,220,150,0.85)');
  glow.addColorStop(0.4, 'rgba(255,180,90,0.28)');
  glow.addColorStop(1, 'rgba(255,160,70,0)');
  ctx.fillStyle = glow; ctx.fillRect(x - 160, y - 160, 320, 320);
  ctx.fillStyle = '#2e2a26'; ctx.fillRect(x - 11, y - 26, 22, 8);
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath(); ctx.ellipse(x, y, 11, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff7dd';
  ctx.beginPath(); ctx.ellipse(x, y + 2, 6, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e2a26'; ctx.fillRect(x - 13, y + 16, 26, 9);
}
function drawBasket(ctx, g) {
  const x = 196, y = 396;
  ctx.fillStyle = '#b98a4e';
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + 74, y); ctx.lineTo(x + 64, y + 44); ctx.lineTo(x + 10, y + 44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a6238'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + 2 + i * 2, y + 8 + i * 10); ctx.lineTo(x + 72 - i * 2, y + 8 + i * 10); ctx.stroke(); }
  const shown = Math.min(6, g.basket.length);
  for (let i = 0; i < shown; i++) {
    const f = g.basket[g.basket.length - 1 - i];
    ctx.save(); ctx.translate(x + 14 + i * 10, y - 2 - (i % 2) * 5); ctx.rotate(-0.5 + i * 0.16);
    ctx.fillStyle = f.species.body;
    ctx.beginPath(); ctx.ellipse(0, 0, 17, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-25, -7); ctx.lineTo(-25, 7); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
  ctx.fillText(`${g.basket.length} ekor · ${basketKg(g).toFixed(1).replace('.', ',')} kg`, x + 37, y + 62);
}
function drawNet(ctx, now) {
  ctx.strokeStyle = 'rgba(230,220,190,0.55)'; ctx.lineWidth = 1.4;
  const sway = Math.sin(now * 1.2) * 4;
  for (let i = 0; i <= 6; i++) {
    ctx.beginPath(); ctx.moveTo(300 + i * 12, 452);
    ctx.quadraticCurveTo(300 + i * 12 + sway, 500, 312 + i * 9 + sway, 548); ctx.stroke();
  }
  for (let j = 0; j <= 4; j++) {
    ctx.beginPath(); ctx.moveTo(300, 452 + j * 24);
    ctx.quadraticCurveTo(336 + sway, 462 + j * 24, 372, 452 + j * 24); ctx.stroke();
  }
}
