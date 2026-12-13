// Peta spot besar: kedalaman, arus, dan spesies unggulan tiap perairan.
import { panel } from '../render/hud.js';
import { SPOTS } from '../data/spots.js';
import { SPECIES } from '../data/species.js';
export const SPOT_ROWS = [];
export function drawSpotMap(ctx, g) {
  SPOT_ROWS.length = 0;
  ctx.fillStyle = 'rgba(10,6,26,0.62)'; ctx.fillRect(0, 0, 1280, 720);
  panel(ctx, 170, 60, 940, 600, 0.96);
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 32px system-ui';
  ctx.fillText('PILIH SPOT MANCING', 212, 110);
  ctx.fillStyle = '#e8ddff'; ctx.font = '16px system-ui';
  ctx.fillText('Spot dan jam menentukan spesies yang datang. Karang terbuka hari 3, laut lepas hari 5.', 212, 138);
  SPOTS.forEach((spot, i) => {
    const x = 212 + (i % 2) * 452, y = 158 + Math.floor(i / 2) * 150;
    const locked = g.day < spot.unlockDay, here = g.spot === spot.id;
    const grad = ctx.createLinearGradient(x, y, x, y + 132);
    grad.addColorStop(0, spot.sky[1]); grad.addColorStop(0.55, spot.sea); grad.addColorStop(1, '#081c33');
    ctx.fillStyle = locked ? '#333344' : grad;
    ctx.beginPath(); ctx.roundRect(x, y, 432, 132, 12); ctx.fill();
    ctx.strokeStyle = here ? '#ffb300' : 'rgba(255,220,160,0.45)'; ctx.lineWidth = here ? 3.4 : 1.4; ctx.stroke();
    ctx.fillStyle = '#fff7ea'; ctx.font = 'bold 23px system-ui';
    ctx.fillText(`[${i + 1}] ${spot.name}${here ? ' — DI SINI' : ''}${locked ? ` — buka hari ${spot.unlockDay}` : ''}`, x + 18, y + 36);
    ctx.font = '15px system-ui'; ctx.fillStyle = '#ffe9c9';
    ctx.fillText(`Kedalaman ${spot.depth} · arus ${Math.round(spot.current * 100)}%`, x + 18, y + 62);
    ctx.fillText(spot.note, x + 18, y + 112);
    const stars = SPECIES.filter((s) => s.spots.includes(spot.id)).slice(0, 5).map((s) => s.name).join(' · ');
    ctx.fillStyle = '#d8ecff'; ctx.font = '14px system-ui';
    ctx.fillText(stars, x + 18, y + 88);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.ellipse(x + 360, y + 100, 44, 9, 0, 0, Math.PI * 2); ctx.fill();
    SPOT_ROWS.push({ x, y, w: 432, h: 132, action: 'spot:' + spot.id });
  });
  ctx.fillStyle = '#c9b8e8'; ctx.font = '15px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('Klik spot atau tekan [1–6] · [M]/[Esc] kembali', 640, 638);
}
