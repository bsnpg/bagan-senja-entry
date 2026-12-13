// 4 umpan: tiap umpan menarik keluarga spesies berbeda.
export const BAITS = [
  { id:'lumut', name:'Lumut Tambak', price:5000, note:'Bandeng, belanak, kembung' },
  { id:'udang', name:'Udang Hidup', price:15000, note:'Kakap, rajungan, bawal' },
  { id:'cumi-umpan', name:'Potongan Cumi', price:20000, note:'Kerapu dan napoleon' },
  { id:'ikan-kecil', name:'Ikan Kecil Hidup', price:25000, note:'Tenggiri, marlin, hiu' },
];
export const baitById = (id) => BAITS.find((b) => b.id === id);
