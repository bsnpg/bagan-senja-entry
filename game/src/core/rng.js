// RNG berbenih: screenshot dan playtest bisa diulang persis.
export function makeRng(seed) {
  let a = seed >>> 0 || 1;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const range = (rng, lo, hi) => lo + rng() * (hi - lo);
export const pickWeighted = (rng, items, weightOf) => {
  let total = 0; for (const it of items) total += weightOf(it);
  let roll = rng() * total;
  for (const it of items) { roll -= weightOf(it); if (roll <= 0) return it; }
  return items[items.length - 1];
};
export const formatRupiah = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
export const formatKg = (kg) => kg.toFixed(1).replace('.', ',') + ' kg';
