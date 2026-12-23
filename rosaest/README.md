# Rosaest, viaggi in Bulgaria ed Europa dell'Est

Sito statico in inglese, italiano e tedesco: 27 pagine più la 404, nessuna dipendenza da installare.

| Cartella | Contenuto |
|---|---|
| `site/` | Il sito pronto da pubblicare. Viene rigenerato: non modificarlo a mano |
| `config.json` | Dominio, contatti, licenza, tag Google |
| `src/i18n/` | Tutti i testi, un file per lingua |
| `src/tours.mjs` | Durata, prezzi, mesi e tappe dei viaggi |
| `src/assets/style.css` | Grafica. I colori del marchio sono nella prima riga di `:root` |
| `src/photos/` | Foto reali che sostituiscono le illustrazioni |
| `marketing/` | Strategia, annunci e parole chiave per Google Ads |

## Modificare e vedere il sito

Serve Node 20.11 o successivo.

```
node build.mjs
cd site && python3 -m http.server 8000     # poi apri http://localhost:8000/it/
```

## Sostituire un'illustrazione con una foto

1. Copia la foto in `src/photos/`, orizzontale, circa 1600 × 1200, sotto i 300 KB (JPG o WebP).
2. Crea o completa `src/photos/photos.json`. Le chiavi sono gli `id` dei viaggi: `classic`, `rose`, `rila`, `sea`, `romania`, `balkans`, `capitals`.

```json
{ "classic": { "file": "rila.jpg", "w": 1600, "h": 1200, "title": "Rila Monastery", "author": "Nome Autore", "licence": "CC BY-SA 4.0", "source": "https://..." } }
```

3. `node build.mjs`. La pagina dei crediti fotografici viene creata da sola.

## Prima del lancio

- [ ] Registrare il dominio e aggiornare `domain` ed `email` in `config.json`
- [ ] Inserire `company`, `address`, `licence`, `insurance`
- [ ] Verificare prezzi, itinerari e servizi inclusi (oggi sono esempi), poi `pricesConfirmed: true`
- [ ] Pubblicare un'informativa privacy e inserirne l'indirizzo in `privacyUrl`
- [ ] Collegare un servizio di invio moduli in `formEndpoint` (deve accettare un POST e consentire CORS). Finché è vuoto, il modulo prepara un'email che il cliente deve inviare da sé
- [ ] Inserire `searchConsoleToken`, `googleTagId` ed eventualmente `adsConversion`. Il banner cookie compare solo se c'è un tag, e il tag parte solo dopo il consenso
- [ ] Mettere `live: true`: fino ad allora ogni pagina è `noindex`
- [ ] `node build.mjs`, pubblicare `site/` (Netlify, Cloudflare Pages o qualsiasi hosting) e inviare `sitemap.xml` a Search Console

`node src/social.cjs` rigenera immagini social e icone (richiede Playwright). `node marketing/ads.mjs` rigenera i CSV di Google Ads.

Font: Playfair Display e Inter, licenza SIL OFL. Mappa: Natural Earth, pubblico dominio.
