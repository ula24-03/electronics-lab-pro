# Electronics Lab Pro 1.0.0

Android va kompyuter brauzerida ishlaydigan virtual elektronika laboratoriyasi. Node.js 20+ yetarli; pullik API, React yoki tashqi npm paketi shart emas.

## Ishga tushirish

```sh
cd frontend
npm ci --offline
npm test
npm run build
npm run dev
```

Chrome: http://127.0.0.1:5173. Demo → Run (DC) orqali 5 mA natijani ko‘ring. Wire rejimida ikkita pinni tanlang. Labs menyusida 18 ta tayyor virtual sxema bor. Transient va AC rejimlarida signalni tanlab grafik oling. JSON, SVG va CSV eksport mavjud.

GitHub Pages uchun repository Settings → Pages → GitHub Actions ni tanlang. CI va deploy workflow paketda bor.

Cheklovlar: bu ta’limiy model, SPICE o‘rnini bosmaydi. BJT, MOSFET, Op-Amp, FastAPI backend, to‘liq lokalizatsiya va professional asboblar hali mavjud emas. PWA kodi tayyor, brauzerda oflayn tekshiruv qolgan. 23 ta avtomatik hisoblash testi va statik build o‘tdi. Real Android qurilmasidagi ushbu yangi versiya hali tekshirilmagan.


## 1.1.0 interfeysi

Wokwi uslubidan ilhomlangan ikki panelli muharrir, rangli simlar, kod qoralamasi va diagram.json ko‘rinishi. ESP32 rasmi faqat namuna: mikrokontroller kodi bajarilmaydi. Start mavjud elektron sxema hisoblagichini ishga tushiradi.

## 2.0.0 — Mikrokontroller laboratoriyasi

ESP32 / Arduino Lab tugmasini bosing. Platani va misolni tanlab, Load example va Start ni bosing. LED, tugma, PWM, virtual DHT22, OLED/LCD, servo va Serial Monitor mavjud. Bu cheklangan Arduino uslubidagi interpretator, haqiqiy C++ yoki CPU emulyatsiyasi emas. Breadboard grafik tasvir va GPIO signal xaritasi sifatida ishlaydi; analog yadro alohida.

### 3.0 — veb-interfeys
Yangi SVG logotip, ikonlar, rangli kod muharriri, komponentlarni sudrash, zoom, JSON import va virtual GPIO signal grafigi. MCU laboratoriyasida jami 9 ta misol. GPIO pinlar tanlov orqali bog‘lanadi; breadboard grafik model, haqiqiy ESP32/AVR firmware emulyatsiyasi emas. Android APK kerak emas. 33 ta mavjud test va statik build o‘tdi; brauzer tekshiruvi muhit cheklovi sababli yakunlanmadi.

MCU Lab’dagi **Logic Analyzer** oynasida GPIO tanlang. **Export CSV** tugmasi ekrandagi oxirgi 100 tagacha o‘lchovni vaqt (ms), pin va raqamli sath ustunlari bilan saqlaydi.
