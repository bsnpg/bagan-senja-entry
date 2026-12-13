// Peta kecil perairan: 6 spot dan posisi baganmu sekarang.
import { SPOTS } from '../data/spots.js';
import { panel } from './hud.js';
const POS = { muara: [70, 66], bakau: [52, 118], dermaga: [128, 44], bagan: [168, 92], karang: [226, 58], 'laut-lepas': [252, 124] };
export function drawMinimap(ctx, g) {
  panel(ctx, 966, 500, 298, 150, 0.72);
  ctx.fillStyle = '#123a5e';
  ctx.beginPath(); ctx.roundRect(978, 512, 274, 100, 10); ctx.fill();
  ctx.fillStyle = '#2e6b4a';
  ctx.beginPath(); ctx.ellipse(1020, 545, 52, 30, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(1085, 600, 64, 22, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 14px system-ui';
  ctx.fillText('PETA PERAIRAN — 6 SPOT', 982, 532);
  SPOTS.forEach((s, i) => {
    const [dx, dy] = POS[s.id];
    const x = 966 + dx, y = 500 + dy;
    const here = g.spot === s.id, locked = g.day < s.unlockDay;
    ctx.fillStyle = here ? '#ffb300' : locked ? '#6b6b7a' : '#8be28b';
    ctx.beginPath(); ctx.arc(x, y, here ? 8 : 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#10101c'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), x, y + 3.5);
    ctx.fillStyle = here ? '#ffd98a' : '#c9d8e8'; ctx.font = here ? 'bold 12px system-ui' : '11px system-ui';
    ctx.fillText(s.name, x, y + 20);
  });
}
