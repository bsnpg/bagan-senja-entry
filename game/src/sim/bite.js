// Gigitan: spesies dipilih dari spot + jam + umpan; jendela sentak harus dibaca, bukan di-spam.
import { SPECIES } from '../data/species.js';
import { pickWeighted, range } from '../core/rng.js';
import { weatherBiteFactor } from './weather.js';
export function candidatesAt(g) {
  return SPECIES.filter((s) => s.spots.includes(g.spot) && g.clock >= s.hours[0] - 1 && g.clock <= s.hours[1] + 0.5);
}
export function rollBite(g, rng) {
  const pool = candidatesAt(g);
  if (!pool.length) return null;
  const sp = pickWeighted(rng, pool, (s) => {
    let w = s.rarity === 'Umum' ? 10 : s.rarity === 'Langka' ? 4.5 : s.rarity === 'Epik' ? 1.6 : 0.5;
    if (s.bait === g.bait) w *= 3.2;
    if (g.clock >= s.hours[0] && g.clock <= s.hours[1]) w *= 1.8;
    return w;
  });
  const kg = Math.round(range(rng, sp.kg[0], sp.kg[0] + (sp.kg[1] - sp.kg[0]) * Math.pow(rng(), 1.6)) * 10) / 10;
  return { species: sp, kg, value: Math.round(kg * sp.price * range(rng, 0.9, 1.15) / 500) * 500, stamina: 40 + kg * 14 + sp.fight * 55 };
}
export function biteDelay(g, rng) {
  return Math.max(1.2, range(rng, 2.5, 7) / weatherBiteFactor(g));
}
export function hookWindow(g, fish) {
  return Math.max(0.45, 1.15 - fish.species.fight * 0.45);
}
