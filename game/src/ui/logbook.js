// Buku log tangkapan: 24 spesies, yang sudah tertangkap menyala, harga pasar hari ini.
import { panel } from '../render/hud.js';
import { SPECIES, RARITY_COLOR } from '../data/species.js';
import { drawFish } from '../render/fish-art.js';
import { formatRupiah, formatKg } from '../core/rng.js';
import { basketValue, basketKg } from '../core/state.js';
export function drawLogbook(ctx, g) {
  ctx.fillStyle = 'rgba(10,6,26,0.62)'; ctx.fillRect(0, 0, 1280, 720);
  panel(ctx, 90, 52, 1100, 616, 0.96);
  const found = Object.keys(g.collection).length;
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 32px system-ui';
  ctx.fillText('BUKU LOG TANGKAPAN', 128, 100);
  ctx.fillStyle = '#e8ddff'; ctx.font = '17px system-ui';
  ctx.fillText(`Koleksi ${found}/24 spesies (${Math.round(found / 24 * 100)}%) · hari ini ${g.caughtToday.length} ekor · keranjang ${formatKg(basketKg(g))} senilai ${formatRupiah(basketValue(g))}`, 128, 128);
  SPECIES.forEach((sp, i) => {
    const col = i % 4, rowI = Math.floor(i / 4);
    const x = 122 + col * 272, y = 146 + rowI * 80;
    const rec = g.collection[sp.id];
    ctx.fillStyle = rec ? 'rgba(58,74,122,0.85)' : 'rgba(40,36,58,0.85)';
    ctx.beginPath(); ctx.roundRect(x, y, 258, 70, 10); ctx.fill();
    ctx.strokeStyle = RARITY_COLOR[sp.rarity] + '88'; ctx.lineWidth = 1.4; ctx.stroke();
    if (rec) drawFish(ctx, sp, x + 52, y + 30, 78, 0, 1, 1.2);
    else {
      ctx.fillStyle = '#8a86a0'; ctx.font = 'bold 26px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('?', x + 52, y + 42);
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = rec ? RARITY_COLOR[sp.rarity] : '#9a96b0'; ctx.font = 'bold 16px system-ui';
    ctx.fillText(rec ? sp.name : 'Belum tertangkap', x + 104, y + 24);
    ctx.fillStyle = '#d8cff0'; ctx.font = '13px system-ui';
    ctx.fillText(rec ? `×${rec.count} · terbesar ${formatKg(rec.bestKg)}` : `${sp.rarity} · ${sp.spots.join(', ')}`, x + 104, y + 43);
    ctx.fillText(`Pasar ${formatRupiah(sp.price)}/kg`, x + 104, y + 60);
  });
  ctx.fillStyle = '#c9b8e8'; ctx.font = '15px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('[L]/[Esc] kembali mancing — umpan dan jam yang tepat membuka spesies langka', 640, 648);
}
export function drawDayLog(ctx, g) {
  panel(ctx, 16, 430, 352, 222, 0.72);
  ctx.textAlign = 'left'; ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 17px system-ui';
  ctx.fillText(`LOG HARI ${g.day} — HASIL & HARGA PASAR`, 32, 458);
  ctx.font = '15px system-ui';
  g.log.slice(0, 8).forEach((line, i) => {
    ctx.fillStyle = i === 0 ? '#fff3d6' : '#c9d8e8';
    ctx.fillText(line, 32, 484 + i * 21);
  });
  if (!g.log.length) { ctx.fillStyle = '#c9d8e8'; ctx.fillText('Belum ada tangkapan hari ini.', 32, 484); }
}
