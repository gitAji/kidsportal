// The admin's gift card settings. Server only: the Firestore rules deny the
// browser this document.
import { adminDb } from '@/lib/firebaseAdmin';
import { cleanGiftSettings } from '@/lib/giftCards';

export const giftSettingsRef = () => adminDb.doc('settings/giftCards');

/** Throws if the database can't be read, so checkout never charges a guessed price. */
export async function readGiftSettings() {
    if (!adminDb) return cleanGiftSettings(null);
    return cleanGiftSettings((await giftSettingsRef().get()).data());
}

/**
 * For the prebuilt pages. A build falls back to the defaults; a later refresh
 * throws instead, so the last good page stays up and no old price returns.
 */
export const giftSettingsForPage = () => readGiftSettings().catch((error) => {
    console.error('Gift settings read failed:', error.message);
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    return cleanGiftSettings(null);
});
