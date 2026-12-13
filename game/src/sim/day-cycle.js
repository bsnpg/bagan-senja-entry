// Satu hari mancing 06.00–20.00; gelap = pulang, jual hasil, hari berikutnya.
import { questForDay } from '../data/quests.js';
import { rollDayConditions } from './weather.js';
import { sellBasket } from './economy.js';
export const DAY_START = 6, DAY_END = 20;
export function advanceClock(g, dt) {
  g.clock += dt * 0.011;
  return g.clock >= DAY_END;
}
export function clockLabel(g) {
  const h = Math.floor(g.clock), m = Math.floor((g.clock - h) * 60);
  return String(h).padStart(2, '0') + '.' + String(m).padStart(2, '0');
}
export function nextDay(g, rng) {
  const sold = sellBasket(g);
  g.day += 1; g.clock = 15.2; g.caughtToday = [];
  g.quest = questForDay(g.day); g.questDone = false;
  g.phase = 'aim'; g.hooked = null; g.bobber = null; g.panel = null;
  rollDayConditions(g, rng);
  return sold;
}
export function sunHeight(g) {
  return Math.max(0, Math.sin(((g.clock - 6) / 14) * Math.PI));
}
