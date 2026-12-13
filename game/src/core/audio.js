// Bunyi procedural WebAudio: cipratan, gigitan, gulungan, koin pasar. Tanpa berkas suara.
let ctx = null;
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type = 'sine', gain = 0.12, slide = 0) {
  const ac = ensure(); if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, ac.currentTime);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), ac.currentTime + dur);
  g.gain.setValueAtTime(gain, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
}
export const sfx = {
  cast: () => tone(620, 0.25, 'sine', 0.06, -380),
  splash: () => tone(180, 0.3, 'triangle', 0.14, -90),
  bite: () => { tone(980, 0.09, 'square', 0.07); setTimeout(() => tone(1180, 0.12, 'square', 0.07), 90); },
  reel: () => tone(240 + Math.random() * 60, 0.05, 'sawtooth', 0.025),
  land: () => { tone(523, 0.14, 'triangle', 0.12); setTimeout(() => tone(784, 0.2, 'triangle', 0.12), 110); },
  coin: () => { tone(1320, 0.08, 'square', 0.06); setTimeout(() => tone(1760, 0.14, 'square', 0.06), 70); },
  snap: () => tone(1400, 0.18, 'sawtooth', 0.1, -1200),
};
