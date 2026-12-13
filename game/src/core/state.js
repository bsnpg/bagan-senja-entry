// Satu objek state permainan: hari, uang, keranjang, fase kail, ikan yang melawan.
import { questForDay } from '../data/quests.js';
export function newGame(seed = 7) {
  return {
    seed, day: 1, clock: 15.2, money: 250000, reputation: 0,
    spot: 'bagan', bait: 'udang', baitStock: { lumut: 12, udang: 10, 'cumi-umpan': 6, 'ikan-kecil': 4 },
    gear: { rod: 0, line: 0, lamp: 0, basket: 0, boat: 0 },
    basket: [], caughtToday: [], collection: {}, totalCaught: 0, totalEarned: 0,
    phase: 'aim', panel: null, aimX: 880, power: 0, charging: false,
    bobber: null, biteTimer: 0, biteWindow: 0, hooked: null, tension: 0, lineOut: 0,
    message: '', messageUntil: 0, catchCard: null, weather: 'cerah', tide: 'pasang naik',
    quest: questForDay(1), questDone: false, log: [], splash: [], ripples: [],
    hoverAngkotX: -200, birds: [], stars: 0,
  };
}
export const basketKg = (g) => g.basket.reduce((s, f) => s + f.kg, 0);
export const basketValue = (g) => g.basket.reduce((s, f) => s + f.value, 0);
export function say(g, text, now) { g.message = text; g.messageUntil = now + 3.2; }
export function addLog(g, text) { g.log.unshift(text); if (g.log.length > 9) g.log.pop(); }
