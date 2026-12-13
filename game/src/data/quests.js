// Target harian dari juragan pasar: selesai = bonus rupiah dan reputasi.
export const QUESTS = [
  { day:1, text:'Tangkap 8 ekor ikan apa saja', goal:8, kind:'count', reward:75000 },
  { day:2, text:'Hasil hari ini senilai Rp 400.000', goal:400000, kind:'value', reward:100000 },
  { day:3, text:'Tangkap 3 ekor kelas Langka+', goal:3, kind:'rare', reward:150000 },
  { day:4, text:'Satu ekor di atas 4 kg', goal:4, kind:'bigkg', reward:175000 },
  { day:5, text:'Tangkap 15 ekor sebelum gelap', goal:15, kind:'count', reward:200000 },
  { day:6, text:'Hasil hari ini senilai Rp 900.000', goal:900000, kind:'value', reward:250000 },
  { day:7, text:'Tangkap 25 ekor — hari pasar besar', goal:25, kind:'count', reward:400000 },
];
export const questForDay = (day) => QUESTS[(day - 1) % QUESTS.length];
