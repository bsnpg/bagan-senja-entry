// Upgrade warung nelayan: joran, senar, lampu, keranjang. Tiap tingkat mengubah rasa lemparan.
export const GEAR = [
  { id:'rod', name:'Joran Bambu Petung', tiers:['Bambu Biasa','Bambu Petung','Karbon Ringan','Karbon Pro 2,7 m','Joran Legenda Pak Haji'], effect:'Jangkauan lempar +18% / tingkat', base:150000 },
  { id:'line', name:'Senar Nilon Kuat', tiers:['Senar 0,25 mm','Senar 0,30 mm','Senar PE 1,5','Senar PE 2,5','Senar Kawat Anti Gigi'], effect:'Batas tegangan aman +15% / tingkat', base:90000 },
  { id:'lamp', name:'Lampu Petromaks', tiers:['Lilin Minyak','Petromaks Kecil','Petromaks Terang','Lampu LED Surya','Lampu Bagan Terang Benderang'], effect:'Gigitan malam +20% / tingkat', base:120000 },
  { id:'basket', name:'Keranjang Anyaman', tiers:['Keranjang Kecil','Keranjang Sedang','Keranjang Besar','Boks Es 60 L','Boks Es + Garam'], effect:'Kapasitas hasil +12 ekor / tingkat', base:80000 },
  { id:'boat', name:'Perahu Ketinting', tiers:['Sampan Dayung','Ketinting 5 PK','Ketinting 9 PK','Perahu Fiber','Perahu Cepat Nelayan'], effect:'Pindah spot tanpa makan waktu', base:350000 },
];
export const gearPrice = (gear, tier) => Math.round(gear.base * Math.pow(2.1, tier) / 1000) * 1000;
export const basketCapacity = (tier) => 18 + tier * 12;
