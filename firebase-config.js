/* ============================================================
   TISA DIGITAL SERVICES — Firebase config (OPTIONAL, FREE)
   ------------------------------------------------------------
   Eta ekhono OFF ache — tai Google Login kaj korbe na, kintu
   app puro cholbe (local save + backup file).

   Google Login + phone/PC cloud sync FREE te ON korte:
   1) console.firebase.google.com e jao (nijer Gmail diye login)
   2) "Add project" → nam dao (jemon: tisa-hisab) → Google Analytics OFF
      kore Create project (Spark plan = FREE, kono card lagbe na)
   3) Project er vitore: Build → Authentication → Sign-in method →
      Google → Enable koro
   4) Build → Firestore Database → Create database → Start in
      production mode → Location: asia-south1 (Mumbai) → Enable
   5) Project settings (gear icon) → Your apps → Web app (</>) add koro
      → sekhan theke firebaseConfig er value gulo pabe
   6) Niche PASTE_... jaigagulote sei value gulo bosao,
      ar enabled: false er bodle enabled: true koro
   7) Tarpor index.html e Firebase SDK jog korte hobe (README-BN.md er
      "Firebase SDK" step ta dekho) — SDK na bosale sudhu key bosaleo
      sync cholbe na.

   KEY / PASSWORD KAUKE DIO NA. Ei file ta sudhu tomar nijer
   hosting e thakbe — public repo te dile key ta sobai dekhte pabe.
   ============================================================ */
window.TISA_FIREBASE_CONFIG = {
  enabled: false,
  apiKey: "PASTE_API_KEY_HERE",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID"
};
