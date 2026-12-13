// Lemparan: tenaga menentukan jarak, joran menentukan jangkauan maksimum.
export const ROD_TIP = { x: 318, y: 318 };
export const WATER_Y = 452;
export function castRange(g) { return 340 + g.gear.rod * 62; }
export function launchCast(g) {
  const dist = 120 + (g.power / 100) * castRange(g);
  const tx = Math.min(1240, ROD_TIP.x + dist * (0.55 + (g.aimX - 640) / 1400));
  g.bobber = { x: ROD_TIP.x, y: ROD_TIP.y, tx, ty: WATER_Y + 14 + g.power * 0.5, t: 0, landed: false };
  g.phase = 'casting';
}
export function updateCast(g, dt, onLand) {
  const b = g.bobber; if (!b) return;
  b.t += dt * 1.15;
  const t = Math.min(1, b.t);
  b.x = ROD_TIP.x + (b.tx - ROD_TIP.x) * t;
  b.y = ROD_TIP.y + (b.ty - ROD_TIP.y) * t - Math.sin(t * Math.PI) * 150;
  if (t >= 1 && !b.landed) { b.landed = true; onLand(b); }
}
