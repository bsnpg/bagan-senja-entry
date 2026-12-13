// Layar judul di atas adegan senja yang hidup: nama besar, janji permainan, cara main.
import { panel } from '../render/hud.js';
export function drawTitle(ctx, g, now) {
  ctx.fillStyle = 'rgba(16,8,38,0.38)'; ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(40,16,60,0.55)';
  ctx.font = 'bold 96px Georgia, serif';
  ctx.fillText('BAGAN SENJA', 644, 204);
  ctx.fillStyle = '#ffd98a';
  ctx.fillText('BAGAN SENJA', 640, 198);
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 25px system-ui';
  ctx.fillText('Mancing dari bagan bambu Nusantara, 2520', 640, 242);
  ctx.font = '19px system-ui'; ctx.fillStyle = '#e8ddff';
  ctx.fillText('24 spesies bernama · 6 spot perairan · pasar sore · warung upgrade · target juragan tiap hari', 640, 274);
  panel(ctx, 340, 306, 600, 168, 0.82);
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff3d6'; ctx.font = '18px system-ui';
  const lines = [
    '🎣  Mouse bidik — TAHAN klik/SPASI untuk tenaga, lepas untuk melempar',
    '❗  Baca riak dan pelampung — sentak tepat saat gigitan datang',
    '🧵  Gulung dengan menahan, lepas saat ikan lari, jaga tegangan senar',
    '💰  Jual hasil di warung Bu Ratna, naikkan joran, senar, dan lampu',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 372, 344 + i * 34));
  const pulse = 0.75 + Math.sin(now * 4) * 0.25;
  ctx.textAlign = 'center';
  ctx.fillStyle = `rgba(255,217,138,${pulse})`; ctx.font = 'bold 27px system-ui';
  ctx.fillText(g.day > 1 || g.totalCaught > 0 ? `Klik / SPASI — lanjut hari ${g.day}` : 'Klik / SPASI — mulai mancing', 640, 536);
}
