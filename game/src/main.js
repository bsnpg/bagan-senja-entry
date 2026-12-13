// Bagan Senja — loop utama: bidik, lempar, baca gigitan, lawan ikan, jual hasil, naik tingkat.
import { newGame, say, addLog } from './core/state.js';
import { makeRng, formatRupiah, formatKg } from './core/rng.js';
import { attachInput } from './core/input.js';
import { sfx } from './core/audio.js';
import { saveGame, loadGame } from './core/save.js';
import { launchCast, updateCast } from './sim/cast.js';
import { rollBite, biteDelay, hookWindow } from './sim/bite.js';
import { newFight, updateFishAi } from './sim/fish-ai.js';
import { updateReel } from './sim/reel.js';
import { sellBasket, buyGear, buyBait, basketFull, checkQuest } from './sim/economy.js';
import { advanceClock, nextDay } from './sim/day-cycle.js';
import { rollDayConditions } from './sim/weather.js';
import { drawSky } from './render/sky.js';
import { drawSea, drawSplashes } from './render/sea.js';
import { drawBagan } from './render/bagan.js';
import { drawAngler, drawLine } from './render/angler.js';
import { drawFish, fishSizeForKg } from './render/fish-art.js';
import { drawHud } from './render/hud.js';
import { drawCatchCard, drawAimGuide } from './render/effects.js';
import { drawMinimap } from './render/minimap.js';
import { drawShop, SHOP_ROWS } from './ui/shop.js';
import { drawLogbook, drawDayLog } from './ui/logbook.js';
import { drawSpotMap, SPOT_ROWS } from './ui/spot-map.js';
import { drawTitle } from './ui/title.js';
import { stageShot } from './shots.js';
import { SPOTS } from './data/spots.js';
import { BAITS } from './data/baits.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);
const rng = makeRng(seed * 7919 + 13);
const g = newGame(seed);
const shot = params.get('shot');
if (shot) stageShot(g, shot, rng);
else { loadGame(g); g.phase = 'title'; rollDayConditions(g, rng); }

let holding = false, lean = 0, pendingFish = null, last = performance.now() / 1000;
const now = () => performance.now() / 1000;

function startCast() {
  if (g.baitStock[g.bait] <= 0) { say(g, 'Umpan habis — beli di warung [T]', now()); return; }
  if (basketFull(g)) { say(g, 'Keranjang penuh — jual dulu di warung [T]', now()); return; }
  g.baitStock[g.bait] -= 1;
  launchCast(g);
  sfx.cast();
}
function onBobberLand(b) {
  g.phase = 'waiting';
  g.biteTimer = biteDelay(g, rng);
  pendingFish = rollBite(g, rng);
  g.splash.push({ x: b.x, y: b.y, born: now() });
  g.ripples.push({ x: b.x, y: b.y + 4, born: now() });
  sfx.splash();
}
function hookFish() {
  if (!pendingFish) return;
  g.hooked = newFight(g, pendingFish, rng);
  g.phase = 'fight'; g.tension = 22; g.lineOut = 40;
  g.splash.push({ x: g.hooked.x, y: 462, born: now() });
  say(g, `${pendingFish.species.name} menyambar! Jaga tegangan senar!`, now());
  pendingFish = null;
}
function landFish() {
  const fish = g.hooked.fish;
  const isNew = !g.collection[fish.species.id];
  g.basket.push(fish); g.caughtToday.push(fish); g.totalCaught += 1;
  const rec = g.collection[fish.species.id] || { count: 0, bestKg: 0 };
  rec.count += 1; rec.bestKg = Math.max(rec.bestKg, fish.kg);
  g.collection[fish.species.id] = rec;
  addLog(g, `${fish.species.name} ${formatKg(fish.kg)} — ${formatRupiah(fish.value)}`);
  g.catchCard = { fish, isNew, until: now() + 3.4 };
  g.hooked = null; g.bobber = null; g.phase = 'aim'; g.tension = 0;
  sfx.land();
  if (checkQuest(g)) { say(g, `Target juragan selesai! Bonus ${formatRupiah(g.quest.reward)}`, now()); sfx.coin(); }
  saveGame(g);
}
function loseFish(why) {
  g.hooked = null; g.bobber = null; g.phase = 'aim'; g.tension = 0; pendingFish = null;
  say(g, why, now());
}
function pressAction() {
  if (g.phase === 'title') { g.phase = 'aim'; say(g, 'Bidik titik jatuh kail, tahan untuk tenaga lempar', now()); return; }
  if (g.panel) return;
  if (g.phase === 'aim') { g.charging = true; g.power = 0; }
  else if (g.phase === 'bite') hookFish();
  else if (g.phase === 'fight') holding = true;
}
function releaseAction() {
  if (g.charging && g.phase === 'aim' && !g.panel) { g.charging = false; startCast(); }
  holding = false;
}
function shopAction(action) {
  if (action === 'sell') {
    const sold = sellBasket(g);
    if (sold.count) { say(g, `Terjual ${sold.count} ekor — ${formatRupiah(sold.total)} masuk kantong`, now()); sfx.coin(); }
    else say(g, 'Keranjang masih kosong', now());
  } else if (action.startsWith('gear:')) {
    const r = buyGear(g, action.slice(5));
    say(g, r.ok ? `Naik tingkat: ${r.name}` : r.why, now());
    if (r.ok) sfx.coin();
  } else if (action.startsWith('bait:')) {
    const r = buyBait(g, action.slice(5));
    say(g, r.ok ? 'Umpan ditambah 5' : r.why, now());
    if (r.ok) sfx.coin();
  }
  saveGame(g);
}
function pickSpot(id) {
  const spot = SPOTS.find((s) => s.id === id);
  if (g.day < spot.unlockDay) { say(g, `${spot.name} terbuka hari ${spot.unlockDay}`, now()); return; }
  g.spot = id; g.panel = null; g.phase = 'aim'; g.bobber = null; g.hooked = null;
  if (g.gear.boat === 0) g.clock = Math.min(19.4, g.clock + 0.35);
  say(g, `Pindah ke ${spot.name} — ${spot.note}`, now());
}
attachInput(canvas, {
  move: (p) => { g.aimX = p.x; },
  press: (p) => {
    if (g.panel === 'shop') {
      const row = SHOP_ROWS.find((r) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h);
      if (row) shopAction(row.action);
      return;
    }
    if (g.panel === 'spots') {
      const row = SPOT_ROWS.find((r) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h);
      if (row) pickSpot(row.action.slice(5));
      return;
    }
    if (g.panel) { g.panel = null; return; }
    pressAction();
  },
  release: releaseAction,
  key: (code, down) => {
    if (code === 'ArrowLeft') lean = down ? -1 : (lean < 0 ? 0 : lean);
    if (code === 'ArrowRight') lean = down ? 1 : (lean > 0 ? 0 : lean);
    if (!down) { if (code === 'Space') releaseAction(); return; }
    if (code === 'Space') pressAction();
    if (code === 'Escape') { g.panel = null; if (g.phase === 'waiting') loseFish('Kail ditarik kembali'); }
    if (code === 'KeyT') g.panel = g.panel === 'shop' ? null : 'shop';
    if (code === 'KeyL') g.panel = g.panel === 'log' ? null : 'log';
    if (code === 'KeyM') g.panel = g.panel === 'spots' ? null : 'spots';
    if (code === 'KeyQ') {
      const i = BAITS.findIndex((b) => b.id === g.bait);
      g.bait = BAITS[(i + 1) % BAITS.length].id;
      say(g, `Umpan: ${BAITS[(i + 1) % BAITS.length].name}`, now());
    }
    if (code.startsWith('Digit')) {
      const n = Number(code.slice(5));
      if (g.panel === 'shop' && n >= 1 && n <= 5) shopAction('gear:' + ['rod', 'line', 'lamp', 'basket', 'boat'][n - 1]);
      else if (n >= 1 && n <= 6) pickSpot(SPOTS[n - 1].id);
    }
    if (g.panel === 'shop') {
      if (code === 'KeyJ') shopAction('sell');
      const baitKeys = { KeyF: 'lumut', KeyG: 'udang', KeyH: 'cumi-umpan', KeyK: 'ikan-kecil' };
      if (baitKeys[code]) shopAction('bait:' + baitKeys[code]);
    }
  },
});

function update(dt) {
  const t = now();
  if (g.charging) g.power = Math.min(100, g.power + dt * 85);
  if (g.phase === 'casting') updateCast(g, dt, onBobberLand);
  if (g.phase === 'waiting') {
    g.biteTimer -= dt;
    if (g.biteTimer < 0.9 && Math.random() < dt * 2.4 && g.bobber) {
      g.ripples.push({ x: g.bobber.x + (Math.random() - 0.5) * 60, y: g.bobber.y + 6, born: t });
    }
    if (g.biteTimer <= 0) {
      if (pendingFish) { g.phase = 'bite'; g.biteWindow = hookWindow(g, pendingFish); sfx.bite(); }
      else { g.biteTimer = biteDelay(g, rng); pendingFish = rollBite(g, rng); }
    }
  }
  if (g.phase === 'bite') {
    g.biteWindow -= dt;
    if (g.biteWindow <= 0) loseFish('Terlambat menyentak — ikan lepas membawa umpan');
  }
  if (g.phase === 'fight' && !shot) {
    updateFishAi(g, dt, rng, t);
    if (holding && Math.random() < dt * 9) sfx.reel();
    const result = updateReel(g, dt, holding, lean);
    if (result === 'landed') landFish();
    else if (result === 'snap') { sfx.snap(); loseFish('Senar putus! Tegangan terlalu tinggi'); }
    else if (result === 'escape') loseFish('Ikan lari terlalu jauh — kail lepas');
    if (g.hooked && g.hooked.leap > 0.55 && Math.random() < dt * 6) {
      g.splash.push({ x: g.hooked.x, y: 462, born: t });
    }
  }
  if (!shot && g.phase !== 'title' && advanceClock(g, dt)) {
    const sold = nextDay(g, rng);
    say(g, `Gelap — pulang. Hasil terjual ${formatRupiah(sold.total)}. Hari ${g.day} dimulai`, t);
    saveGame(g);
  }
}
function draw() {
  const t = now();
  drawSky(ctx, g, t);
  drawSea(ctx, g, t);
  drawBagan(ctx, g, t);
  drawAimGuide(ctx, g, t);
  const tip = drawAngler(ctx, g, t);
  drawLine(ctx, g, tip, t);
  if (g.phase === 'fight' && g.hooked) {
    const f = g.hooked;
    drawFish(ctx, f.fish.species, f.x, f.y, fishSizeForKg(f.fish.kg),
      f.leap > 0 ? -0.55 + (1 - f.leap) * 0.9 : Math.sin(t * 6) * 0.12,
      f.direction > 0 ? 1 : -1, t * 11);
  }
  drawSplashes(ctx, g, t);
  if (g.phase === 'title') { drawTitle(ctx, g, t); return; }
  drawDayLog(ctx, g);
  drawMinimap(ctx, g);
  drawHud(ctx, g, t);
  drawCatchCard(ctx, g, t);
  if (g.panel === 'shop') drawShop(ctx, g);
  if (g.panel === 'log') drawLogbook(ctx, g);
  if (g.panel === 'spots') drawSpotMap(ctx, g);
}
function frame() {
  const t = now();
  const dt = Math.min(0.05, t - last);
  last = t;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
