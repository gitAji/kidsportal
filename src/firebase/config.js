import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getDatabase } from 'firebase/database';
import { getAnalytics, isSupported, setAnalyticsCollectionEnabled } from "firebase/analytics";

// The live project, used when no other is configured.
const LIVE = {
  apiKey: "AIzaSyAoce0dLOVSq6QDiK9E4DtETtbTZAeAb9g",
  authDomain: "kidsportal-afc7a.firebaseapp.com",
  databaseURL: "https://kidsportal-afc7a-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "kidsportal-afc7a",
  storageBucket: "kidsportal-afc7a.firebasestorage.app",
  messagingSenderId: "608263508296",
  appId: "1:608263508296:web:42845851b1f2898a34a37d",
  measurementId: "G-YHF3ZG66LX",
};

// Written out one by one: Next.js only inlines variables named in full.
const fromEnv = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// All or nothing for another project (testing): filling its gaps with live
// values would let a test site read and write real families' data.
const otherProject = !!fromEnv.projectId && fromEnv.projectId !== LIVE.projectId;
const firebaseConfig = Object.fromEntries(
  Object.keys(LIVE)
    .map((key) => [key, otherProject ? fromEnv[key] : fromEnv[key] || LIVE[key]])
    .filter(([, value]) => value),
);

// Initialize Firebase
let app;
let auth;
let db;
let realtimeDb;
let storage;
let analytics;

if (typeof window !== 'undefined' || Object.keys(firebaseConfig).every(key => firebaseConfig[key])) {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }

  if (app) {
    auth = getAuth(app);
    db = getFirestore(app);
    try {
      realtimeDb = getDatabase(app);
    } catch (e) { }
    storage = getStorage(app);
  }
}

// Analytics loads Google's tracking script and sets cookies, so it only starts
// when CookieManager says the visitor allowed it, and can be paused again.
let analyticsAllowed = false;
function setAnalyticsAllowed(allowed) {
  if (typeof window === 'undefined' || !app) return;
  analyticsAllowed = allowed;
  window[`ga-disable-${firebaseConfig.measurementId}`] = !allowed;
  if (analytics) setAnalyticsCollectionEnabled(analytics, allowed);
  else if (allowed) {
    isSupported().then(supported => {
      if (supported && analyticsAllowed && !analytics) analytics = getAnalytics(app);
    });
  }
}

export { app, auth, db, realtimeDb, storage, analytics, setAnalyticsAllowed };