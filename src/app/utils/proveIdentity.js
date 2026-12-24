import { getApps, initializeApp } from 'firebase/app';
import {
    GoogleAuthProvider, browserPopupRedirectResolver, getAdditionalUserInfo, inMemoryPersistence,
    initializeAuth, signInWithEmailAndPassword, signInWithPopup, signOut,
} from 'firebase/auth';
import { app, auth } from '@/firebase/config';

// A second, throwaway sign-in that shows the person at the screen can get into
// the account, without touching the session that is already open.
let second;
function secondAuth() {
    if (!second) {
        const other = getApps().find((a) => a.name === 'confirm') || initializeApp(app.options, 'confirm');
        second = initializeAuth(other, { persistence: inMemoryPersistence, popupRedirectResolver: browserPopupRedirectResolver });
    }
    return second;
}

/** A fresh ID token for the signed-in parent. Pass no password to use Google. */
export async function proveIdentity(password) {
    const confirm = secondAuth();
    const result = password === undefined
        ? await signInWithPopup(confirm, new GoogleAuthProvider().setCustomParameters({ login_hint: auth.currentUser.email }))
        : await signInWithEmailAndPassword(confirm, auth.currentUser.email, password);
    try {
        if (result.user.uid !== auth.currentUser.uid) {
            // Picking some other Google account would have just signed it up.
            if (getAdditionalUserInfo(result)?.isNewUser) await result.user.delete();
            throw new Error('That is a different account. Use the one you are signed in with.');
        }
        return await result.user.getIdToken();
    } finally {
        await signOut(confirm);
    }
}
