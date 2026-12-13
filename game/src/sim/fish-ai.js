// Perilaku ikan saat melawan: lari menyamping, menyelam, melompat — tiap spesies beda galaknya.
export function newFight(g, fish, rng) {
  return {
    fish, x: g.bobber ? g.bobber.x : 900, y: 500, vx: 0, depth: 0.55,
    surgeTimer: 1 + rng() * 2, surging: 0, direction: rng() < 0.5 ? -1 : 1,
    leap: 0, stamina: fish.stamina, maxStamina: fish.stamina,
  };
}
export function updateFishAi(g, dt, rng, now) {
  const f = g.hooked; if (!f) return;
  const fight = f.fish.species.fight;
  f.surgeTimer -= dt;
  if (f.surgeTimer <= 0) {
    f.surging = 0.7 + rng() * 0.9;
    f.direction = rng() < 0.5 ? -1 : 1;
    f.surgeTimer = Math.max(0.8, 2.6 - fight * 1.5) + rng() * 1.4;
    if (rng() < fight * 0.4) f.leap = 1;
  }
  if (f.surging > 0) {
    f.surging -= dt;
    f.vx += f.direction * (140 + fight * 260) * dt;
    g.tension += (10 + fight * 26) * dt;
  }
  f.vx *= Math.pow(0.35, dt);
  f.x = Math.max(430, Math.min(1230, f.x + f.vx * dt));
  f.depth = Math.max(0.15, Math.min(1, f.depth + Math.sin(now * 1.7) * 0.12 * dt + (f.surging > 0 ? 0.25 * dt : -0.05 * dt)));
  if (f.leap > 0) f.leap = Math.max(0, f.leap - dt * 1.4);
  f.y = 452 + f.depth * 150 - Math.sin(Math.min(1, f.leap) * Math.PI) * 120;
}
