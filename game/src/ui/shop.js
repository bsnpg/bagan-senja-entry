// Warung nelayan Bu Ratna: jual hasil hari ini, beli umpan, naikkan perlengkapan.
import { panel } from '../render/hud.js';
import { GEAR, gearPrice } from '../data/gear.js';
import { BAITS } from '../data/baits.js';
import { basketKg, basketValue } from '../core/state.js';
import { formatRupiah, formatKg } from '../core/rng.js';
export const SHOP_ROWS = [];
export function drawShop(ctx, g) {
  SHOP_ROWS.length = 0;
  ctx.fillStyle = 'rgba(10,6,26,0.62)'; ctx.fillRect(0, 0, 1280, 720);
  panel(ctx, 240, 66, 800, 588, 0.96);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 34px system-ui';
  ctx.fillText('WARUNG NELAYAN BU RATNA', 282, 116);
  ctx.fillStyle = '#e8ddff'; ctx.font = '17px system-ui';
  ctx.fillText(`Hasil hari ini: ${g.basket.length} ekor · ${formatKg(basketKg(g))} · senilai ${formatRupiah(basketValue(g))}`, 282, 146);
  ctx.fillStyle = '#8be28b'; ctx.font = 'bold 20px system-ui'; ctx.textAlign = 'right';
  ctx.fillText(formatRupiah(g.money), 998, 116);
  row(ctx, 282, 162, 716, 52, '#2e7d4f', `[J] JUAL SEMUA HASIL — ${formatRupiah(basketValue(g))}`, `${g.basket.length} ekor dari keranjang`, 'sell');
  let y = 228;
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 19px system-ui';
  ctx.fillText('PERLENGKAPAN', 282, y); y += 12;
  GEAR.forEach((gear, i) => {
    const tier = g.gear[gear.id];
    const maxed = tier >= 4;
    const price = maxed ? 0 : gearPrice(gear, tier);
    row(ctx, 282, y, 716, 50, maxed ? '#3a3a4a' : g.money >= price ? '#3a4a7a' : '#4a3a3a',
      `[${i + 1}] ${gear.name} — ${gear.tiers[tier]}${' ●'.repeat(tier)}${' ○'.repeat(4 - tier)}`,
      maxed ? 'Tingkat tertinggi' : `Naik ke ${gear.tiers[tier + 1]} · ${gear.effect} · ${formatRupiah(price)}`,
      'gear:' + gear.id);
    y += 58;
  });
  ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 19px system-ui';
  ctx.fillText('UMPAN (paket 5)', 282, y + 8); y += 20;
  BAITS.forEach((bait, i) => {
    row(ctx, 282 + (i % 2) * 364, y + Math.floor(i / 2) * 58, 352, 50, '#5a4632',
      `[${'FGHK'[i]}] ${bait.name} ×${g.baitStock[bait.id]}`,
      `${bait.note} · ${formatRupiah(bait.price * 5)}`, 'bait:' + bait.id);
  });
  ctx.fillStyle = '#c9b8e8'; ctx.font = '15px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('Klik baris atau tekan tombolnya · [T]/[Esc] kembali mancing', 640, 644);
}
function row(ctx, x, y, w, h, color, title, sub, action) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,160,0.4)'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff7ea'; ctx.font = 'bold 17px system-ui';
  ctx.fillText(title, x + 16, y + 22);
  ctx.fillStyle = '#e8ddff'; ctx.font = '14px system-ui';
  ctx.fillText(sub, x + 16, y + 41);
  SHOP_ROWS.push({ x, y, w, h, action });
}
