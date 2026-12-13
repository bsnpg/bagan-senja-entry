// Pasar sore: jual keranjang, beli umpan dan upgrade, cek target juragan.
import { basketValue } from '../core/state.js';
import { GEAR, gearPrice, basketCapacity } from '../data/gear.js';
import { BAITS } from '../data/baits.js';
export function sellBasket(g) {
  const total = basketValue(g);
  g.money += total; g.totalEarned += total;
  const count = g.basket.length;
  g.basket = [];
  return { total, count };
}
export function buyGear(g, gearId) {
  const gear = GEAR.find((x) => x.id === gearId);
  const tier = g.gear[gearId];
  if (tier >= 4) return { ok: false, why: 'Sudah tingkat tertinggi' };
  const price = gearPrice(gear, tier);
  if (g.money < price) return { ok: false, why: 'Uang belum cukup' };
  g.money -= price; g.gear[gearId] = tier + 1;
  return { ok: true, price, name: gear.tiers[tier + 1] };
}
export function buyBait(g, baitId, packs = 5) {
  const bait = BAITS.find((b) => b.id === baitId);
  const price = bait.price * packs;
  if (g.money < price) return { ok: false, why: 'Uang belum cukup' };
  g.money -= price; g.baitStock[baitId] += packs;
  return { ok: true, price };
}
export function basketFull(g) { return g.basket.length >= basketCapacity(g.gear.basket); }
export function questProgress(g) {
  const q = g.quest, today = g.caughtToday;
  if (q.kind === 'count') return today.length;
  if (q.kind === 'value') return today.reduce((s, f) => s + f.value, 0);
  if (q.kind === 'rare') return today.filter((f) => f.species.rarity !== 'Umum').length;
  if (q.kind === 'bigkg') return today.reduce((m, f) => Math.max(m, f.kg), 0);
  return 0;
}
export function checkQuest(g) {
  if (g.questDone) return false;
  if (questProgress(g) >= g.quest.goal) {
    g.questDone = true; g.money += g.quest.reward; g.reputation += 1;
    return true;
  }
  return false;
}
