// Nelayan di ujung bagan: topi caping, joran melengkung mengikuti tegangan senar.
import { ROD_TIP } from '../sim/cast.js';
export function rodTipFor(g, now) {
  const bend = g.phase === 'fight' ? Math.min(46, g.tension * 0.42) : g.charging ? g.power * 0.3 : Math.sin(now * 1.8) * 3;
  return { x: ROD_TIP.x + bend * 0.55, y: ROD_TIP.y + bend };
}
export function drawAngler(ctx, g, now) {
  const x = 268, y = 438;
  const lean = g.phase === 'fight' ? -0.14 - Math.min(0.12, g.tension / 700) : g.charging ? -g.power / 500 : Math.sin(now * 1.8) * 0.02;
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = '#31435c'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(-13, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(17, -2); ctx.stroke();
  ctx.rotate(lean);
  ctx.fillStyle = '#d9542e';
  ctx.beginPath(); ctx.roundRect(-17, -108, 36, 60, 12); ctx.fill();
  ctx.fillStyle = '#f2b13d'; ctx.fillRect(-17, -72, 36, 9);
  ctx.fillStyle = '#8a5a38';
  ctx.beginPath(); ctx.arc(3, -122, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e3c078';
  ctx.beginPath(); ctx.ellipse(3, -132, 30, 9, -0.08, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-14, -132); ctx.quadraticCurveTo(3, -152, 20, -132); ctx.closePath(); ctx.fill();
  const tip = rodTipFor(g, now);
  const handX = 34, handY = -88;
  ctx.strokeStyle = '#8a5a38'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(10, -96); ctx.lineTo(handX, handY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -84); ctx.lineTo(handX - 9, handY + 9); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = '#5a3f22'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 22, y - 76);
  ctx.quadraticCurveTo(x + 62, y - 112, tip.x, tip.y);
  ctx.stroke();
  ctx.fillStyle = '#2e2a26';
  ctx.beginPath(); ctx.arc(x + 30, y - 82, 8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x + 30, y - 82, 5, 0, Math.PI * 2); ctx.stroke();
  return tip;
}
export function drawLine(ctx, g, tip, now) {
  let end = null;
  if (g.phase === 'fight' && g.hooked) end = { x: g.hooked.x + 30, y: g.hooked.y };
  else if (g.bobber) end = { x: g.bobber.x, y: g.bobber.y };
  if (!end) return;
  const sag = g.phase === 'fight' ? Math.max(4, 42 - g.tension * 0.4) : 46;
  ctx.strokeStyle = g.phase === 'fight' && g.tension > 78 ? 'rgba(255,120,90,0.95)' : 'rgba(255,250,235,0.92)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  ctx.quadraticCurveTo((tip.x + end.x) / 2, Math.max(tip.y, end.y) + sag, end.x, end.y);
  ctx.stroke();
  if (g.bobber && g.phase !== 'fight') {
    const bob = g.phase === 'bite' ? Math.sin(now * 26) * 5 : Math.sin(now * 3) * 2.4;
    ctx.fillStyle = '#e23b2e';
    ctx.beginPath(); ctx.arc(end.x, end.y + bob, 7, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#fff7ea';
    ctx.beginPath(); ctx.arc(end.x, end.y + bob, 7, 0, Math.PI); ctx.fill();
  }
}
