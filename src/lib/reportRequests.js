// Parent requests for a child's full report. The collection is only ever
// touched by API routes through the Admin SDK, so Firestore rules keep it
// closed to browsers by default. One document per child: asking again after
// a report was sent reopens it.
import { adminDb } from '@/lib/firebaseAdmin';

export const reportRequestRef = (parentUid, childId) =>
    adminDb.doc(`reportRequests/${parentUid}_${childId}`);

export const isDocId = (v) => typeof v === 'string' && v.length > 0 && !v.includes('/');

export const toMillis = (ts) => (ts?.toMillis ? ts.toMillis() : null);
