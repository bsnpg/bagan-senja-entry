// 6 spot mancing: kedalaman, arus, dan karakter airnya mengubah peluang gigitan.
export const SPOTS = [
  { id:'muara', name:'Muara Sungai', depth:'3 m', current:0.3, unlockDay:1, sky:['#2b4a6b','#e8906a'], sea:'#1d5a6e', note:'Air payau, bandeng & kakap putih' },
  { id:'bakau', name:'Rawa Bakau', depth:'2 m', current:0.15, unlockDay:1, sky:['#274a3f','#e8a06a'], sea:'#1a5a4a', note:'Rajungan dan udang windu bersembunyi' },
  { id:'dermaga', name:'Dermaga Tua', depth:'5 m', current:0.4, unlockDay:1, sky:['#3a3a6b','#f0a868'], sea:'#20506e', note:'Kembung bergerombol saat lampu menyala' },
  { id:'bagan', name:'Bagan Senja', depth:'12 m', current:0.55, unlockDay:1, sky:['#40245e','#ff9a56'], sea:'#173f63', note:'Lampu petromaks menarik cumi & layur' },
  { id:'karang', name:'Karang Senja', depth:'18 m', current:0.7, unlockDay:3, sky:['#331f5e','#ff8a4a'], sea:'#123a5e', note:'Rumah kerapu macan dan napoleon' },
  { id:'laut-lepas', name:'Laut Lepas', depth:'40 m', current:0.9, unlockDay:5, sky:['#241a4e','#ff7a44'], sea:'#0e2f52', note:'Marlin dan hiu karang lewat di sini' },
];
export const spotById = (id) => SPOTS.find((s) => s.id === id);
