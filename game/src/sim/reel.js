// Gulungan: tahan untuk menarik, lepas saat ikan lari. Tegangan merah = senar putus.
export function tensionLimit(g) { return 100 + g.gear.line * 15; }
export function updateReel(g, dt, holding, lean) {
  const f = g.hooked; if (!f) return 'none';
  if (holding) {
    g.lineOut = Math.max(0, g.lineOut - (26 + g.gear.rod * 4) * dt);
    g.tension += (f.surging > 0 ? 34 : 13) * dt;
    f.stamina -= (7 + g.gear.rod * 1.6) * dt;
    f.x -= 55 * dt;
  } else {
    g.tension -= 30 * dt;
    g.lineOut += (f.surging > 0 ? 15 : 2) * dt;
    f.stamina = Math.min(f.maxStamina, f.stamina + 2.2 * dt);
  }
  if (lean !== 0 && f.surging > 0 && Math.sign(lean) !== Math.sign(f.direction)) g.tension -= 16 * dt;
  g.tension = Math.max(0, g.tension);
  if (g.tension >= tensionLimit(g)) return 'snap';
  if (g.lineOut > 130) return 'escape';
  if (f.stamina <= 0 || f.x <= 445) return 'landed';
  return 'fighting';
}
