/* ============================================================
   TISA DIGITAL SERVICES — Firebase config (FREE, Spark plan)
   ------------------------------------------------------------
   Google Login + cloud sync ON ache.
   Project: tisa-hisab (account: unlimited3trick@gmail.com)
   Google sign-in Enabled, Firestore: asia-south1 (Mumbai),
   production mode, Analytics OFF, kono billing nei.

   Firestore Rules e sudhu nijer document e access dite hobe
   (Firestore Database → Rules) — na dile sync cholbe na:
     match /users/{userId} {
       allow read, write: if request.auth != null
         && request.auth.uid == userId;
     }

   NOTE: niche apiKey ta Firebase web app er public identifier —
   eta password/key na. Data ke protect kore Firestore Rules
   (uporer rule), apiKey diye na. Tao ei file ta sudhu tomar
   nijer hosting/file e rakho, public jaigai share koro na.
   ============================================================ */
window.TISA_FIREBASE_CONFIG = {
  enabled: true,
  apiKey: "AIzaSyCu4_a8qlgOkwt_IydWg84w1jZd9oewVGw",
  authDomain: "tisa-hisab.firebaseapp.com",
  projectId: "tisa-hisab",
  storageBucket: "tisa-hisab.firebasestorage.app",
  messagingSenderId: "788848315709",
  appId: "1:788848315709:web:cf92941cffb42f44d58954"
};
