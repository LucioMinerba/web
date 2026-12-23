// Genera i CSV per Google Ads Editor e verifica i limiti (titoli 30, descrizioni 90 caratteri). Uso: node marketing/ads.mjs
import fs from 'node:fs'; import path from 'node:path';
import en from '../src/i18n/en.mjs'; import it from '../src/i18n/it.mjs'; import de from '../src/i18n/de.mjs';
const here = import.meta.dirname, dom = JSON.parse(fs.readFileSync(path.join(here, '../config.json'))).domain, T = { en, it, de };
const common = {
  it: { h: ['Viaggi privati su misura','Itinerario giorno per giorno','Preventivo gratuito','Parti quando vuoi tu','Guide locali incluse'], d: ['Scegli un itinerario, cambi le tappe e ricevi un prezzo unico per persona.','Hotel, trasporti, guide e ingressi nel prezzo. Richiesta gratuita e senza impegno.'] },
  en: { h: ['Private, tailor-made tours','Day-by-day itinerary','Free, no-obligation quote','Leave when you like','Local guides included'], d: ['Pick a route, change the stops and get one clear price per person.','Hotels, transport, guides and entry fees included. Free request, no obligation.'] },
  de: { h: ['Private Reisen nach Maß','Reiseverlauf Tag für Tag','Kostenloses Angebot','Reisen, wann Sie wollen','Örtliche Guides inklusive'], d: ['Route wählen, Stationen anpassen und einen klaren Preis pro Person erhalten.','Hotels, Transport, Guides und Eintritte inklusive. Anfrage kostenlos, unverbindlich.'] },
};
const groups = [
  ['it','classic',['Tour Bulgaria 8 giorni','Sofia, Rila e Plovdiv','Tour della Bulgaria'],['Monastero di Rila, Plovdiv romana, Valle delle Rose e Veliko Tarnovo in 8 giorni.'],['tour bulgaria','viaggio organizzato bulgaria','tour bulgaria 8 giorni','viaggio in bulgaria']],
  ['it','rose',['Valle delle Rose, Bulgaria','Festa delle Rose Kazanlak','Raccolta all’alba'],['Cinque giorni durante la fioritura: raccolta, distilleria e festa di Kazanlak.'],['valle delle rose bulgaria','festa delle rose bulgaria','festival delle rose kazanlak']],
  ['it','romania',['Tour Bulgaria e Romania','Da Sofia alla Transilvania','10 giorni, due paesi'],['Sofia, Bucarest, Brașov, Sighișoara e Sibiu in un solo viaggio privato.'],['tour bulgaria romania','viaggio romania bulgaria']],
  ['it','balkans',['Tour dei Balcani','Bulgaria, Ohrid, Albania','Tre paesi in 10 giorni'],['Skopje, il lago di Ohrid, Berat e Tirana con guide locali.'],['tour balcani','tour albania macedonia','viaggio organizzato balcani']],
  ['en','classic',['Bulgaria Tour, 8 Days','Sofia, Rila and Plovdiv','Private Bulgaria Tours'],['Rila Monastery, Roman Plovdiv, the Rose Valley and Veliko Tarnovo in 8 days.'],['bulgaria tours','private tours bulgaria','bulgaria cultural tour','bulgaria itinerary 8 days']],
  ['en','rose',['Bulgaria Rose Festival Tour','Kazanlak Rose Festival','Pick Roses at Dawn'],['Five days during the bloom: dawn picking, a distillery and the Kazanlak festival.'],['bulgaria rose festival tour','rose valley bulgaria tour','kazanlak rose festival 2027']],
  ['en','rila',['Bulgaria Hiking Tour','Seven Rila Lakes and Pirin','Climb Musala, 2,925 m'],['Seven days on foot in Rila and Pirin with a mountain guide, then Melnik wine.'],['bulgaria hiking tour','rila lakes hiking tour','pirin mountains hiking holiday']],
  ['en','romania',['Bulgaria and Romania Tour','Sofia to Transylvania','Two Countries, 10 Days'],['Sofia, Bucharest, Brașov, Sighișoara and Sibiu in one private trip.'],['bulgaria romania tour','romania and bulgaria tours']],
  ['de','classic',['Bulgarien Rundreise 8 Tage','Sofia, Rila und Plovdiv','Private Bulgarien Reise'],['Rila-Kloster, römisches Plovdiv, Rosental und Veliko Tarnovo in 8 Tagen.'],['bulgarien rundreise','rundreise bulgarien 8 tage','kulturreise bulgarien','bulgarien reise']],
  ['de','rose',['Rosenfest Bulgarien','5 Tage im Rosental','Rosenernte in Kasanlak'],['Ernte bei Sonnenaufgang, Destillerie und das Rosenfest in Kasanlak.'],['rosenfest bulgarien','rosental bulgarien reise']],
  ['de','rila',['Wanderreise Bulgarien','Rila-Seen und Pirin','Musala, 2.925 Meter'],['Sieben Tage Wandern in Rila und Pirin mit Bergführer, danach Wein in Melnik.'],['wanderreise bulgarien','wandern bulgarien rila','wandern pirin gebirge']],
];
const neg = ['lavoro','gratis','meteo','cartina','ambasciata','jobs','free','weather','visa','wetter','stellenangebote','immobilien','case in vendita','property for sale'];
const q = v => `"${String(v).replace(/"/g, '""')}"`, csv = r => '\ufeff' + r.map(x => x.map(q).join(',')).join('\r\n') + '\r\n';
const ads = [['Campaign','Ad Group','Final URL',...Array.from({ length: 8 }, (_, i) => `Headline ${i + 1}`),...Array.from({ length: 3 }, (_, i) => `Description ${i + 1}`)]], kw = [['Campaign','Ad Group','Keyword','Match Type']];
let err = 0;
for (const [l, id, h, d, k] of groups) {
  const H = [...h, ...common[l].h], D = [...d, ...common[l].d], c = `Estrosa Search ${l.toUpperCase()}`, g = T[l].items[id].name;
  for (const x of H) if (x.length > 30) { err++; console.log('titolo lungo', x.length, x); } for (const x of D) if (x.length > 90) { err++; console.log('descrizione lunga', x.length, x); }
  ads.push([c, g, `${dom}/${T[l].base}${T[l].tourDir}${T[l].items[id].slug}`, ...H, ...D]);
  for (const x of k) kw.push([c, g, x, 'Phrase'], [c, g, x, 'Exact']);
}
for (const l of ['IT','EN','DE']) for (const n of neg) kw.push([`Estrosa Search ${l}`, '', n, 'Campaign Negative Broad']);
if (err) process.exit(1);
fs.writeFileSync(path.join(here, 'google-ads-annunci.csv'), csv(ads)); fs.writeFileSync(path.join(here, 'google-ads-parole-chiave.csv'), csv(kw));
console.log(ads.length - 1, 'annunci,', kw.length - 1, 'righe parole chiave');
