// Cuaca dan pasang berganti tiap hari dan menggeser peluang spesies.
const WEATHERS = ['cerah', 'berawan', 'gerimis', 'angin kencang', 'senja keemasan'];
const TIDES = ['pasang naik', 'pasang penuh', 'surut', 'arus tenang'];
export function rollDayConditions(g, rng) {
  g.weather = WEATHERS[Math.floor(rng() * WEATHERS.length)];
  g.tide = TIDES[Math.floor(rng() * TIDES.length)];
}
export function weatherBiteFactor(g) {
  let f = 1;
  if (g.weather === 'gerimis') f *= 1.25;
  if (g.weather === 'angin kencang') f *= 0.8;
  if (g.weather === 'senja keemasan') f *= 1.15;
  if (g.tide === 'pasang naik') f *= 1.2;
  if (g.tide === 'surut') f *= 0.85;
  if (g.clock >= 17.5) f *= 1 + g.gear.lamp * 0.2;
  return f;
}
