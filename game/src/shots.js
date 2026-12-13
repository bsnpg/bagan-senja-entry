// Panggung screenshot: keadaan akhir hari yang sungguhan dari sistem permainan sendiri.
import { speciesById } from './data/species.js';
import { formatRupiah, formatKg } from './core/rng.js';
import { addLog } from './core/state.js';
import { newFight } from './sim/fish-ai.js';
function catchOf(id, kg) {
  const sp = speciesById(id);
  return { species: sp, kg, value: Math.round(kg * sp.price / 500) * 500, stamina: 60 };
}
export function stageShot(g, name, rng) {
  const haul = [
    ['kerapu-macan', 6.2], ['kakap-merah', 3.8], ['tongkol', 2.6], ['cumi', 1.1], ['kembung', 0.4],
    ['selar', 0.5], ['kakap-putih', 4.4], ['layur', 1.8], ['tembang', 0.3], ['bawal', 1.6],
    ['tenggiri', 5.1], ['baronang', 1.0], ['cumi', 0.9], ['kembung', 0.5], ['tongkol', 2.2],
    ['kakap-merah', 2.9], ['selar', 0.4], ['layur', 1.4], ['tembang', 0.3], ['cumi', 1.3],
    ['kembung', 0.4], ['bawal', 1.2], ['kakap-putih', 3.1],
  ].map(([id, kg]) => catchOf(id, kg));
  g.day = 7; g.clock = 18.35; g.money = 1284000; g.reputation = 4;
  g.spot = 'karang'; g.bait = 'cumi-umpan';
  g.baitStock = { lumut: 18, udang: 14, 'cumi-umpan': 9, 'ikan-kecil': 7 };
  g.gear = { rod: 3, line: 3, lamp: 2, basket: 2, boat: 1 };
  g.basket = haul; g.caughtToday = haul.slice();
  g.totalCaught = 147;
  g.collection = {};
  for (const sp of ['bandeng','belanak','kakap-putih','kakap-merah','kerapu-macan','kerapu-sunu','tongkol','tenggiri','kembung','selar','baronang','cumi','rajungan','lele-laut','gabus','tembang','layur','bawal']) {
    g.collection[sp] = { count: 3 + Math.floor(rng() * 14), bestKg: Math.round((1 + rng() * 6) * 10) / 10 };
  }
  g.quest = { day: 7, text: 'Tangkap 25 ekor — hari pasar besar', goal: 25, kind: 'count', reward: 400000 };
  g.questDone = false; g.weather = 'senja keemasan'; g.tide = 'pasang naik';
  g.log = [];
  for (const f of haul.slice(-8).reverse()) {
    addLog(g, `${f.species.name} ${formatKg(f.kg)} — ${formatRupiah(f.value)}`);
  }
  if (name === 'cover') {
    g.phase = 'fight'; g.panel = null;
    const fish = catchOf('kerapu-macan', 8.4);
    fish.value = Math.round(8.4 * fish.species.price / 500) * 500;
    g.bobber = { x: 905, y: 470, tx: 905, ty: 470, t: 1, landed: true };
    g.hooked = newFight(g, fish, rng);
    g.hooked.x = 760; g.hooked.y = 372; g.hooked.leap = 0.72;
    g.hooked.surging = 0.8; g.hooked.direction = 1;
    g.hooked.stamina = g.hooked.maxStamina * 0.46;
    g.tension = 67; g.lineOut = 34;
    g.splash.push({ x: 760, y: 462, born: performance.now() / 1000 - 0.25 });
    g.ripples.push({ x: 760, y: 466, born: performance.now() / 1000 - 0.4 });
  } else if (name === 'shop') {
    g.phase = 'aim'; g.panel = 'shop';
  } else if (name === 'log') {
    g.phase = 'aim'; g.panel = 'log';
  } else if (name === 'spots') {
    g.phase = 'aim'; g.panel = 'spots'; g.aimX = 1010;
  } else {
    g.phase = 'title'; g.panel = null;
  }
}
