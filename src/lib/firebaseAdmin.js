// src/lib/firebaseAdmin.js
// Firebase Admin SDK — server side only (API routes & webhooks)
// Uses service account credentials stored in environment variables
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

// Values pasted into a settings page often carry spaces or quotes.
const setting = (name) => process.env[name]?.trim().replace(/^["']|["'],?$/g, '');

/** The project the web app signs people into. Same default as src/firebase/config.js. */
export const WEB_PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'kidsportal-afc7a';

function initAdmin() {
    if (getApps().length > 0) return getApps()[0];

    const projectId = setting('FIREBASE_ADMIN_PROJECT_ID');
    const clientEmail = setting('FIREBASE_ADMIN_CLIENT_EMAIL');
    const privateKey = setting('FIREBASE_ADMIN_PRIVATE_KEY')?.replace(/\\n/g, '\n');

    if (!projectId || !clientEmail || !privateKey ||
        clientEmail.startsWith('REPLACE') || privateKey.startsWith('REPLACE')) {
        console.warn(
            '[Firebase Admin] Missing Credentials Check:\n' +
            `- Project ID: ${!!projectId}\n` +
            `- Client Email: ${!!clientEmail}\n` +
            `- Private Key: ${!!privateKey}\n`
        );
        console.warn(
            '[Firebase Admin] Service account credentials not set.\n' +
            'Go to Firebase Console → Project Settings → Service Accounts → Generate new private key\n' +
            'Then add FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY to .env.local'
        );
        return null;
    }

    // A key for another project can never work: every sign-in would be refused
    // as if the password were wrong. Say the server is not set up instead.
    if (projectId !== WEB_PROJECT_ID) {
        console.error(`[Firebase Admin] The key is for project "${projectId}" but the app uses "${WEB_PROJECT_ID}".`);
        return null;
    }

    try {
        return initializeApp({
            credential: cert({ projectId, clientEmail, privateKey }),
        });
    } catch (error) {
        console.error('[Firebase Admin] The service account key could not be read:', error.message);
        return null;
    }
}

const app = initAdmin();
export const adminDb = app ? getFirestore() : null;
export const adminAuth = app ? getAuth(app) : null;
