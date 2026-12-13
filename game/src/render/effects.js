// Efek: kartu hasil tangkapan, kilau ikan langka, angka nilai melayang.
import { drawFish, fishSizeForKg } from './fish-art.js';
import { panel } from './hud.js';
import { formatRupiah, formatKg } from '../core/rng.js';
import { RARITY_COLOR } from '../data/species.js';
export function drawCatchCard(ctx, g, now) {
  const c = g.catchCard;
  if (!c || now > c.until) return;
  const age = now - (c.until - 3.4);
  const slide = Math.min(1, age * 3);
  const x = 640, y = 300 - (1 - slide) * 60;
  panel(ctx, x - 265, y - 108, 530, 216, 0.92);
  ctx.strokeStyle = RARITY_COLOR[c.fish.species.rarity]; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x - 265, y - 108, 530, 216, 14); ctx.stroke();
  if (c.fish.species.rarity === 'Legendaris' || c.fish.species.rarity === 'Epik') {
    ctx.fillStyle = 'rgba(255,200,80,0.85)';
    for (let i = 0; i < 18; i++) {
      const a = i * 2.4 + now * 2, d = 120 + (i % 4) * 34;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y - 18 + Math.sin(a) * d * 0.42, 3, 0, Math.PI * 2); ctx.fill();
    }
  }
  drawFish(ctx, c.fish.species, x, y - 34, Math.min(240, fishSizeForKg(c.fish.kg) * 1.35), -0.06, 1, now * 9);
  ctx.textAlign = 'center';
  ctx.fillStyle = RARITY_COLOR[c.fish.species.rarity]; ctx.font = 'bold 30px system-ui';
  ctx.fillText(`${c.fish.species.name} ${formatKg(c.fish.kg)}`, x, y + 48);
  ctx.fillStyle = '#e8ddff'; ctx.font = 'italic 16px system-ui';
  ctx.fillText(`${c.fish.species.latin} · ${c.fish.species.rarity}${c.isNew ? ' · SPESIES BARU!' : ''}`, x, y + 72);
  ctx.fillStyle = '#8be28b'; ctx.font = 'bold 22px system-ui';
  ctx.fillText(`Harga pasar ${formatRupiah(c.fish.value)} · keranjang ${g.basket.length} ekor`, x, y + 98);
}
export function drawAimGuide(ctx, g, now) {
  if (g.phase !== 'aim') return;
  const tx = Math.max(470, Math.min(1230, g.aimX));
  ctx.strokeStyle = 'rgba(255,230,170,0.75)'; ctx.lineWidth = 2.4;
  ctx.setLineDash([7, 8]);
  ctx.beginPath();
  ctx.moveTo(318, 318);
  ctx.quadraticCurveTo((318 + tx) / 2, 150, tx, 466);
  ctx.stroke(); ctx.setLineDash([]);
  const pulse = 12 + Math.sin(now * 5) * 3;
  ctx.strokeStyle = '#ffd98a';
  ctx.beginPath(); ctx.ellipse(tx, 466, pulse * 1.7, pulse * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('titik jatuh kail', tx, 500);
}
