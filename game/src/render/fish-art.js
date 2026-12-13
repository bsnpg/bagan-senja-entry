// Ikan digambar prosedural per spesies: bentuk badan, pola, sirip, dan ukuran mengikuti berat.
export function drawFish(ctx, species, x, y, size, angle = 0, flip = 1, wiggle = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(flip, 1);
  const L = size, H = size * 0.36;
  const tailSwing = Math.sin(wiggle) * H * 0.35;
  ctx.fillStyle = species.fin;
  ctx.beginPath();
  ctx.moveTo(-L * 0.42, 0);
  ctx.quadraticCurveTo(-L * 0.72, -H * 0.85 + tailSwing, -L * 0.78, -H * 0.95 + tailSwing);
  ctx.quadraticCurveTo(-L * 0.62, tailSwing * 0.6, -L * 0.78, H * 0.95 + tailSwing);
  ctx.quadraticCurveTo(-L * 0.72, H * 0.85 + tailSwing, -L * 0.42, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-L * 0.08, -H * 0.42);
  ctx.quadraticCurveTo(L * 0.08, -H * 1.05, L * 0.3, -H * 0.4);
  ctx.closePath(); ctx.fill();
  const body = ctx.createLinearGradient(0, -H, 0, H);
  body.addColorStop(0, species.body);
  body.addColorStop(0.55, species.body);
  body.addColorStop(1, '#f4ead8');
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-L * 0.5, 0);
  ctx.quadraticCurveTo(-L * 0.1, -H, L * 0.34, -H * 0.62);
  ctx.quadraticCurveTo(L * 0.58, -H * 0.2, L * 0.58, 0);
  ctx.quadraticCurveTo(L * 0.58, H * 0.25, L * 0.34, H * 0.62);
  ctx.quadraticCurveTo(-L * 0.1, H, -L * 0.5, 0);
  ctx.fill();
  drawPattern(ctx, species, L, H);
  ctx.fillStyle = species.fin;
  ctx.beginPath();
  ctx.ellipse(L * 0.05, H * 0.32, L * 0.13, H * 0.3, 0.7 + Math.sin(wiggle) * 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,30,40,0.45)'; ctx.lineWidth = Math.max(1.4, size * 0.014);
  ctx.beginPath(); ctx.arc(L * 0.3, 0, H * 0.62, -1.1, 1.1); ctx.stroke();
  ctx.fillStyle = '#14202a';
  ctx.beginPath(); ctx.arc(L * 0.42, -H * 0.22, Math.max(2.4, size * 0.035), 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(L * 0.435, -H * 0.27, Math.max(1, size * 0.014), 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(30,30,40,0.6)';
  ctx.beginPath(); ctx.arc(L * 0.56, H * 0.08, H * 0.16, 0.4, 2.4); ctx.stroke();
  ctx.restore();
}
function drawPattern(ctx, species, L, H) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-L * 0.5, 0);
  ctx.quadraticCurveTo(-L * 0.1, -H, L * 0.34, -H * 0.62);
  ctx.quadraticCurveTo(L * 0.58, -H * 0.2, L * 0.58, 0);
  ctx.quadraticCurveTo(L * 0.58, H * 0.25, L * 0.34, H * 0.62);
  ctx.quadraticCurveTo(-L * 0.1, H, -L * 0.5, 0);
  ctx.clip();
  if (species.pattern === 'stripe') {
    ctx.fillStyle = 'rgba(20,40,60,0.4)';
    for (let i = 0; i < 5; i++) ctx.fillRect(-L * 0.42 + i * L * 0.17, -H, L * 0.055, H * 2);
  } else if (species.pattern === 'spots' || species.pattern === 'dots' || species.pattern === 'dots-blue') {
    ctx.fillStyle = species.pattern === 'dots-blue' ? 'rgba(90,200,255,0.9)' : 'rgba(40,26,16,0.55)';
    const n = species.pattern === 'spots' ? 16 : 22;
    for (let i = 0; i < n; i++) {
      const px = -L * 0.45 + ((i * 53) % 95) / 100 * L;
      const py = -H * 0.7 + ((i * 37) % 80) / 100 * H * 1.5;
      ctx.beginPath(); ctx.arc(px, py, species.pattern === 'spots' ? H * 0.16 : H * 0.09, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.ellipse(0, -H * 0.45, L * 0.42, H * 0.3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
export function fishSizeForKg(kg) { return 62 + Math.pow(kg, 0.55) * 46; }
