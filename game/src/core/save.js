// Simpan kemajuan antar hari di localStorage; gagal simpan tidak menghentikan permainan.
const KEY = 'bagan-senja-save-v1';
export function saveGame(g) {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      day: g.day, money: g.money, reputation: g.reputation, gear: g.gear,
      baitStock: g.baitStock, collection: g.collection, totalCaught: g.totalCaught,
      totalEarned: g.totalEarned, spot: g.spot,
    }));
  } catch { /* penyimpanan penuh: abaikan */ }
}
export function loadGame(g) {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    Object.assign(g, JSON.parse(raw));
    return true;
  } catch { return false; }
}
