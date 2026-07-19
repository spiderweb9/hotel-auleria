# Hotel Aurelia — sajt demonstrimi (2 faqe, SQ/EN)

## Si ta hapësh në VS Code

1. Shpaketo dosjen `hotel-aurelia`.
2. Hap VS Code → **File → Open Folder** → zgjidh `hotel-aurelia`.
3. Instalo shtesën **Live Server** nëse s'e ke, kliko djathtas mbi `index.html` → **Open with Live Server**.

## Struktura

```
hotel-aurelia/
├── index.html         → faqja kryesore (hero, rreth nesh, dhomat, restorant, bar)
├── booking.html        → faqja e rezervimit (kalendar + formë)
├── css/style.css
├── js/
│   ├── data.js          → dhomat, çmimet, rezervimet (localStorage), fjalori SQ/EN
│   ├── main.js           → faqja kryesore (karuselet, menu)
│   └── booking.js        → kalendari dhe logjika e rezervimit
└── README.md
```

## Si funksionon

- **Faqja kryesore**: hero me foto deti, arsyet pse të zgjedhësh hotelin, dy blloqe dhomash (Dyshe → Katërshe) me karusel foto që kalon vetë, restorant dhe bar me karuselet e tyre.
- Butoni **Rezervo** te çdo dhomë të çon te `booking.html?room=dyshe` ose `booking.html?room=katerreshe`.
- **Faqja e rezervimit**: kalendar mujor — kliko datën e hyrjes, pastaj të daljes. Datat e kaluara dhe ato tashmë të rezervuara për atë dhomë janë të bllokuara (gri, të vijëzuara) dhe nuk zgjidhen dot.
- Çmimi llogaritet automatikisht: e shtunë/e diel = çmimi i fundjavës.
- Poshtë çmimit plotësohen të dhënat e klientit (emër, telefon, email) dhe konfirmohet rezervimi.
- **Gjuha**: butoni SQ/EN në header ndryshon tekstin e gjithë faqes (përfshirë kalendarin dhe format e datave), ruhet edhe kur rifreskon faqen.
- Rezervimet ruhen në `localStorage` të browser-it — funksional për demonstrim, jo sistem prodhimi real (ai kërkon bazë të dhënash + server).

## Ndryshimi i të dhënave

Të gjitha çmimet, fotot dhe përshkrimet e dhomave/restorantit/barit janë te `js/data.js` (lart, `ROOMS`, `RESTAURANT_IMAGES`, `BAR_IMAGES`) dhe përkthimet te objekti `I18N.dict`.
