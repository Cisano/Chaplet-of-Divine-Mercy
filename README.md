# Coroncina della Divina Misericordia – PWA

Versione Progressive Web App dell’app Android originale.

## Come usarla

### In locale (per test)
Apri un terminale nella cartella `pwa` e avvia un server locale:

```bash
# Con Python
python3 -m http.server 8080

# oppure con Node
npx serve .
```

Poi apri il browser su `http://localhost:8080`.

### Su telefono
1. Carica i file su un hosting (Netlify, GitHub Pages, Vercel, oppure anche un semplice spazio web).
2. Apri l’URL dal browser del telefono.
3. Su Android: menu → “Aggiungi a schermata Home” / “Installa app”.
4. Su iOS: Condividi → “Aggiungi a Home”.

## Funzionalità
- Coroncina interattiva disegnata su canvas
- Tocco per avanzare di grano in grano
- Testi delle preghiere (nascondibili se si sa già come si recita)
- Voce (TTS) con Web Speech API
- Vibrazione
- 8 lingue (testi e voce), scelta in alto a destra; i testi sono in `js/i18n.js`
- Avanzamento automatico (quando l’audio è attivo)
- Pagina delle Promesse
- Funziona offline (Service Worker)
- Installabile come app

## Struttura file
```
pwa/
├── index.html
├── css/style.css
├── js/app.js
├── js/i18n.js
├── manifest.json
├── sw.js
├── images/
│   ├── gesumisericordioso.jpg
│   ├── faustina.jpg
│   ├── gesu.jpg
│   └── bkbutton.png
└── icons/
    ├── icon-192.png
    └── icon-512.png
```
