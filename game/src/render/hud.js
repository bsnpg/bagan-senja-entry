// HUD: hari, jam, uang, keranjang, target juragan, umpan, tegangan senar, stamina ikan.
import { basketKg, basketValue } from '../core/state.js';
import { formatRupiah, formatKg } from '../core/rng.js';
import { clockLabel } from '../sim/day-cycle.js';
import { questProgress } from '../sim/economy.js';
import { spotById } from '../data/spots.js';
import { baitById } from '../data/baits.js';
import { RARITY_COLOR } from '../data/species.js';
export function panel(ctx, x, y, w, h, alpha = 0.78) {
  ctx.fillStyle = `rgba(24,16,44,${alpha})`;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(255,196,107,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
}
export function drawHud(ctx, g, now) {
  panel(ctx, 16, 14, 430, 86);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 27px system-ui';
  ctx.fillText('BAGAN SENJA', 32, 47);
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 19px system-ui';
  ctx.fillText(`Hari ${g.day} · ${clockLabel(g)} · ${spotById(g.spot).name}`, 32, 76);
  ctx.fillStyle = '#c9b8e8'; ctx.font = '15px system-ui';
  ctx.fillText(`${g.weather} · ${g.tide} · reputasi ${'★'.repeat(Math.min(5, g.reputation)) || '—'}`, 32, 95);
  panel(ctx, 838, 14, 426, 86);
  ctx.fillStyle = '#8be28b'; ctx.font = 'bold 27px system-ui'; ctx.textAlign = 'right';
  ctx.fillText(formatRupiah(g.money), 1248, 47);
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 18px system-ui';
  ctx.fillText(`Keranjang ${g.basket.length} ekor · ${formatKg(basketKg(g))} · ${formatRupiah(basketValue(g))}`, 1248, 76);
  ctx.fillStyle = '#c9b8e8'; ctx.font = '15px system-ui';
  ctx.fillText(`Total tangkapan ${g.totalCaught} ekor · koleksi ${Object.keys(g.collection).length}/24 spesies`, 1248, 95);
  drawQuest(ctx, g);
  drawBaitBar(ctx, g);
  if (g.phase === 'fight' && g.hooked) drawFightMeters(ctx, g, now);
  if (g.charging) drawPower(ctx, g);
  if (g.phase === 'bite') drawBiteAlert(ctx, now);
  if (g.message && now < g.messageUntil) drawMessage(ctx, g.message);
  drawControlsHint(ctx, g);
}
function drawQuest(ctx, g) {
  panel(ctx, 16, 110, 430, 54, 0.66);
  const done = g.questDone, prog = questProgress(g);
  ctx.textAlign = 'left'; ctx.fillStyle = done ? '#8be28b' : '#ffd98a'; ctx.font = 'bold 16px system-ui';
  ctx.fillText(done ? '✓ Target juragan selesai!' : `Target juragan: ${g.quest.text}`, 30, 134);
  ctx.fillStyle = '#e8ddff'; ctx.font = '15px system-ui';
  const shown = g.quest.kind === 'value' ? formatRupiah(prog) + ' / ' + formatRupiah(g.quest.goal) : `${Math.floor(prog)} / ${g.quest.goal}`;
  ctx.fillText(`Kemajuan ${shown} · bonus ${formatRupiah(g.quest.reward)}`, 30, 155);
}
function drawBaitBar(ctx, g) {
  panel(ctx, 838, 110, 426, 54, 0.66);
  ctx.textAlign = 'right'; ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 16px system-ui';
  ctx.fillText(`Umpan: ${baitById(g.bait).name} ×${g.baitStock[g.bait]}  [Q ganti]`, 1248, 134);
  ctx.fillStyle = '#e8ddff'; ctx.font = '15px system-ui';
  ctx.fillText(baitById(g.bait).note, 1248, 155);
}
function drawFightMeters(ctx, g, now) {
  const f = g.hooked, sp = f.fish.species;
  panel(ctx, 400, 560, 560, 118, 0.82);
  ctx.textAlign = 'left';
  ctx.fillStyle = RARITY_COLOR[sp.rarity]; ctx.font = 'bold 24px system-ui';
  ctx.fillText(`${sp.name} · ${formatKg(f.fish.kg)} · ${sp.rarity}`, 424, 594);
  ctx.fillStyle = '#e8ddff'; ctx.font = '15px system-ui';
  ctx.fillText(f.surging > 0 ? (f.direction < 0 ? '◀◀ Ikan lari ke kiri — tahan ←, lepas gulungan!' : 'Ikan lari ke kanan — tahan →, lepas gulungan! ▶▶') : 'Tahan SPASI / klik untuk menggulung', 424, 618);
  meter(ctx, 424, 628, 512, 17, g.tension / 100, g.tension > 78 ? '#ff5252' : g.tension > 55 ? '#ffb300' : '#69f0ae', `Tegangan senar ${Math.round(g.tension)}%`);
  meter(ctx, 424, 650, 512, 13, f.stamina / f.maxStamina, '#4fc3f7', 'Tenaga ikan');
}
function meter(ctx, x, y, w, h, frac, color, label) {
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, w * Math.min(1, frac)), h, h / 2); ctx.fill();
  ctx.fillStyle = '#1a1033'; ctx.font = 'bold 12px system-ui'; ctx.textAlign = 'left';
  ctx.fillText(label, x + 10, y + h - 3.5);
}
function drawPower(ctx, g) {
  panel(ctx, 490, 596, 300, 66, 0.82);
  ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 17px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('TENAGA LEMPAR', 640, 622);
  meter(ctx, 514, 632, 252, 16, g.power / 100, g.power > 85 ? '#ff8a50' : '#69f0ae', `${Math.round(g.power)}%`);
}
function drawBiteAlert(ctx, now) {
  const pulse = 1 + Math.sin(now * 18) * 0.08;
  ctx.save(); ctx.translate(640, 210); ctx.scale(pulse, pulse);
  ctx.fillStyle = '#ff5252';
  ctx.beginPath(); ctx.roundRect(-170, -34, 340, 62, 16); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = 'bold 31px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('GIGITAN! SENTAK!', 0, 10);
  ctx.restore();
}
function drawMessage(ctx, text) {
  ctx.font = 'bold 21px system-ui';
  const w = ctx.measureText(text).width + 44;
  panel(ctx, 640 - w / 2, 178, w, 44, 0.85);
  ctx.fillStyle = '#fff3d6'; ctx.textAlign = 'center';
  ctx.fillText(text, 640, 207);
}
function drawControlsHint(ctx, g) {
  panel(ctx, 16, 664, 1248, 42, 0.6);
  ctx.fillStyle = '#e8ddff'; ctx.font = '16px system-ui'; ctx.textAlign = 'center';
  const hint = g.phase === 'aim'
    ? 'Mouse bidik · TAHAN klik/SPASI tenaga lempar, lepas untuk melempar · [1–6] spot · [Q] umpan · [T] warung · [L] buku log · [M] peta spot'
    : g.phase === 'waiting' ? 'Menunggu gigitan… perhatikan pelampung dan riak air · klik kanan / [Esc] tarik kail'
    : g.phase === 'fight' ? 'TAHAN untuk menggulung · LEPAS saat ikan lari · [←][→] miring melawan arah lari · jaga tegangan di bawah merah'
    : 'Bagan Senja — 24 spesies · 6 spot · pasar sore menunggu hasilmu';
  ctx.fillText(hint, 640, 691);
}
