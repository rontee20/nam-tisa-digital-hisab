# TISA DIGITAL SERVICES — Hisab (Standalone, FREE)

**Puro alada app — Muse er vitore na, kono taka lagbe na.**
Shop: TISA DIGITAL SERVICES · Owner: Ranarudra

Ei folder er sob file ek sathe rakhlei app cholbe. Internet charao cholbe (single file hisabe khulle), ar hosting korle phone/PC te app er moto install hobe.

## File gulo ki ki

| File | Kaj |
|---|---|
| `index.html` | Puro app — Dashboard, Diner Hisab, Maser Hisab, Baki, Customer List, Search, AEPS, Backup |
| `manifest.json` | PWA install er jonno (home screen icon, app nam) |
| `sw.js` | Offline + install er jonno service worker (hosting e cholle kaj kore) |
| `icon.svg`, `icon-192.png`, `icon-512.png` | App icon |
| `firebase-config.js` | Google Login / cloud sync er config — ON ache (project: tisa-hisab) |
| `README-BN.md` | Ei file ta |

## Ja ja ache

- **Lav vs Amar Taka — sob entry te alada:** Recharge, Bill Payment, Dhar, AEPS, Xerox/Print — sob khetre. ₹100 recharge, lav ₹10 hole lav-e ₹10-i jabe, baki ₹90 amar taka. Dashboard, Maser Hisab, Customer Leaderboard — sob jaigai lav mane sudhu profit.
- **Baki:** Ekjon customer er sob baki eki row te, mot baki soho. Payment dile sobcheye purono baki age shodh hobe, ar payment er lav/amar taka vag alada kore hisab hobe.
- **Daily rong:** Protidin app er rong auto bodle jabe (7 ta rong, tarikh onujayi). Kichu korte hobe na.
- **Payment sound — sudhu mobile e:** Phone e income / Baki payment / AEPS entry korle beep + English e bole — “10 received”, “20 received”. PC te kokhonoi bajbe na. Backup page e Sound test button ar ON/OFF toggle ache.
- **Shutter:** Dokan khola/bondho — shutter dhore upore tulle ba “Dokan Kholo” button e khulbe.
- **Data:** Prottek entry sathe sathe ei device er browser e auto save hoy. Backup page theke JSON backup download / restore kora jabe, ar purono HTML file (`tisa-digital-services-hisab.html`) thekeo restore kora jabe.

## 1) Phone / PC te app hisabe bosano (FREE, kono APK lagbe na)

**Phone (Android):**
1. Age niche “Free hosting” step e app ta online koro (na korle file hisabeo khola jay, kintu install hobe na).
2. Phone er Chrome diye app er link kholo.
3. Chrome menu (⋮) → **Install app** / **Add to Home screen** chaplei home screen e TISA icon bosbe. Tap korlei app er moto khulbe.

**Phone (iPhone):**
1. Safari diye app er link kholo.
2. Share button → **Add to Home Screen** → Add.

**PC (Windows / Mac):**
1. Chrome/Edge diye app er link kholo.
2. Address bar er dan dike **Install** icon (computer + down arrow) chaple alada app er moto khulbe, taskbar e pin o kora jabe.
3. Na hole: `index.html` file ta double-click korlei browser e khulbe — install lagbe na.

## 2) Free hosting — Netlify Drop / GitHub Pages (kono taka na)

**Sobcheye shohoj — Netlify Drop (2 minute):**
1. `app.netlify.com/drop` e jao (nijer Gmail diye free account kholo).
2. Ei puro folder ta zip koro (`tisa-digital-standalone` folder ta select kore zip).
3. Zip file ta Netlify Drop page e drag kore chhere dao.
4. Ekta link pabe, jemon `https://tisa-hisab.netlify.app` — ei link tai tomar app er link. Phone/PC te ei link thekei install korbe.

**GitHub Pages (alternative, free):**
1. github.com e free account kholo → notun repository banao (jemon `tisa-hisab`) → Public rakho.
2. Ei folder er sob file upload koro.
3. Repo → Settings → Pages → Branch: `main`, Folder: `/ (root)` → Save.
4. Kichukhon por link pabe: `https://<tomar-username>.github.io/tisa-hisab/` — ei link tai app er link.

> Hosting na korleo app cholbe — kintu tokhon phone ar PC te data alada alada thakbe (ek device er data onno device e jabe na). Sync chaile 4 nombor step (Firebase) lagbe.

## 3) Free APK — PWABuilder diye (Play Store $25 lagbe na)

Play Store e tulte $25 lage, seta lagbe na. Phone e sideload APK banano jay free te:

1. Age app ta Netlify/GitHub Pages e host koro (uporer step).
2. `pwabuilder.com` e jao → app er link ta bosao → **Start**.
3. **Android** package toiri koro → **Download** → `.apk` file pabe.
4. Phone e APK file ta khule **Install** koro. Phone jodi “Unknown sources” niye jigges kore, tokhon “Allow from this source” ON kore dao.
5. Eta Play Store er app na — nijer phone e install korar jonno. Onno karo phone e dite chaile APK file ta pathiye dilei hobe.

> APK na banaleo kono khoti nei — “Add to Home screen” korlei app er motoi cholbe.

## 4) Google Login + phone/PC sync (DONE — FREE, Firebase Spark plan)

**✅ DONE — Firebase project `tisa-hisab` banano ache, Google Login ON, Firestore asia-south1 (Mumbai) e ache.** Google diye login kore phone ar PC — du jaiga thekei same data dekhbe, ar data Google cloud e thakbe bole phone haraleo / bodle geleo hisab harabe na. Kono taka lagbe na (Spark plan free, card lagbe na).

**⚠️ Ekta step baki — Firestore Rules (na korle sync cholbe na):** Firestore production mode e ache, tai default rules sob request deny kore. Console e jao: `console.firebase.google.com` → project `tisa-hisab` → **Build → Firestore Database → Rules** → nicheer rule ta bosiye **Publish** koro:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

Ei rule mane: prottek user sudhu nijer `users/{uid}` document tai porte/likhte parbe, onno karor ta na. **apiKey ta password na** — eta Firebase web app er public identifier; data ke protect kore uporer Rules, apiKey diye na. Tao key ta public jaigai share koro na.

**Kivabe kaj kore:** Backup page e **Google diye Login** chaple Google account diye login hobe; login holei cloud er data phone/PC te chole asbe, ar tarpor theke prottek entry ~1 second er modhye cloud e auto save hobe. **☁ Sync koro** chaple ekhoni manual sync hobe. Logout korle local data ei device ei thakbe, cloud er data muchbe na. Internet na thakle ba `index.html` file hisabe khulle (offline) app puro local ei cholbe — login/sync tokhon kaj korbe na, online hole abar cholbe.

**Agekar step gulo (record hisabe):**
1. `console.firebase.google.com` e giye **Add project** → nam `tisa-hisab` → Google Analytics OFF kore **Create project**.
2. Project er vitore: **Build → Authentication → Sign-in method → Google → Enable**.
3. **Build → Firestore Database → Create database → Start in production mode → Location: asia-south1 (Mumbai) → Enable**.
4. Project settings → **Your apps → Web app (`</>`)** add kore `firebaseConfig` er value gulo `firebase-config.js` e bosano hoyeche, `enabled: true` kora hoyeche, ar `index.html` e Firebase SDK (v10.12.2, compat) jog kora hoyeche.

## 5) Backup — data jeno kono din na hare

- Backup page theke **Backup download koro (.json)** chaple file download hobe.
- File ta Google Drive e rekho — Drive e **“TISA Digital Hisab Backup”** folder ache, okhane rakhlei hobe. Email eo pathiye rakhte paro.
- Phone bodle gele / data muche gele: Backup page theke **Restore** e file ta bachai korlei sob hisab fire asbe.
- Purono app er HTML file thakle **“Purono HTML backup theke restore”** diyeo ana jabe.

## Mone rakhar kotha

- Kono paid account, Play Store $25, ba kono password/key amake dite hobe na.
- Firebase key ta sudhu tomar nijer hosting/file e thakbe — public jaigai share koro na.
- Firebase ON ache (project tisa-hisab) — Google Login button kaj kore; login na korle app local save + backup diyei cholbe.
