import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getDatabase } from 'firebase/database';
import { getAnalytics, isSupported } from "firebase/analytics";

// Which Firebase project the app uses comes only from the environment (see
// docs/FIREBASE-SETUP.md). The placeholders let a build finish without it;
// signing in and saving fail until the real values are set.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'not-configured',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'not-configured.firebaseapp.com',
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'not-configured',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
  console.warn('Firebase is not configured: set the NEXT_PUBLIC_FIREBASE_* variables.');
}

// Initialize Firebase
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
// The Realtime Database and Storage are optional.
const realtimeDb = firebaseConfig.databaseURL ? getDatabase(app) : undefined;
const storage = firebaseConfig.storageBucket ? getStorage(app) : undefined;
let analytics;

// Analytics loads Google's tracking script and sets cookies/identifiers, so
// it must only start after the visitor has given cookie consent (see
// CookieConsentBanner) — never on page load, unlike auth/db/storage above.
function initAnalytics() {
  if (analytics || typeof window === 'undefined' || !firebaseConfig.measurementId) return;
  isSupported().then(supported => {
    if (supported) analytics = getAnalytics(app);
  });
}

export { app, auth, db, realtimeDb, storage, analytics, initAnalytics };