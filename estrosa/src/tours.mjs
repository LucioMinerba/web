// Dati comuni a tutte le lingue. I testi sono in src/i18n/*.mjs
// stops: [chiave, lat, lon, lato etichetta]. months: mesi consigliati (1-12). price: euro a persona, indicativo.
export const tours = [
  { id: 'classic', days: 8, price: 1690, months: [4,5,6,7,8,9,10], tags: ['culture'], stops: [
    ['sofia',42.70,23.32,'l'],['rila',42.13,23.34,'b'],['plovdiv',42.14,24.75,'r'],['kazanlak',42.62,25.40,'r'],['tarnovo',43.08,25.63,'t'],['sofia']] },
  { id: 'rose', days: 5, price: 1150, months: [5,6], tags: ['culture','nature'], stops: [
    ['sofia',42.70,23.32,'l'],['koprivshtitsa',42.64,24.36,'t'],['kazanlak',42.62,25.40,'r'],['plovdiv',42.14,24.75,'b'],['sofia']] },
  { id: 'rila', days: 7, price: 1290, months: [7,8,9], tags: ['nature'], stops: [
    ['sofia',42.70,23.32,'r'],['lakes',42.21,23.31,'l'],['borovets',42.27,23.61,'r'],['bansko',41.84,23.49,'r'],['melnik',41.52,23.39,'l'],['sofia']] },
  { id: 'sea', days: 7, price: 1180, months: [6,7,8,9], tags: ['sea','culture'], stops: [
    ['varna',43.21,27.91,'l'],['balchik',43.41,28.16,'l'],['nessebar',42.66,27.73,'l'],['sozopol',42.42,27.70,'l'],['strandzha',42.07,27.75,'l']] },
  { id: 'romania', days: 10, price: 2190, months: [4,5,6,7,8,9,10], tags: ['multi','culture'], stops: [
    ['sofia',42.70,23.32,'l'],['tarnovo',43.08,25.63,'r'],['bucharest',44.43,26.10,'r'],['brasov',45.65,25.60,'r'],['sighisoara',46.22,24.79,'t'],['sibiu',45.80,24.15,'l']] },
  { id: 'balkans', days: 10, price: 2150, months: [4,5,6,9,10], tags: ['multi','nature'], stops: [
    ['sofia',42.70,23.32,'r'],['skopje',42.00,21.43,'r'],['ohrid',41.12,20.80,'r'],['berat',40.71,19.95,'b'],['tirana',41.33,19.82,'t']] },
  { id: 'capitals', days: 12, price: 2690, months: [4,5,6,7,8,9,10,12], tags: ['multi','culture'], stops: [
    ['budapest',47.50,19.04,'r'],['krakow',50.06,19.94,'r'],['warsaw',52.23,21.01,'l'],['vilnius',54.69,25.28,'r'],['riga',56.95,24.11,'l'],['tallinn',59.44,24.75,'r']] },
];
// Calendario stagionale della Bulgaria (mesi) e tour collegato
export const seasons = [
  { id: 'kukeri', months: [1,2,3] }, { id: 'ski', months: [12,1,2,3] },
  { id: 'cities', months: [4,5,6,7,8,9,10], tour: 'classic' }, { id: 'roses', months: [5,6], tour: 'rose' },
  { id: 'sea', months: [6,7,8,9], tour: 'sea' }, { id: 'hiking', months: [7,8,9], tour: 'rila' },
  { id: 'wine', months: [9,10], tour: 'classic' },
];
