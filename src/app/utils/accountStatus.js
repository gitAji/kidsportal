import { auth } from '@/firebase/config';

/** 'ok' | 'verify' | 'pending' | 'rejected' | 'code' — see /api/account/status. */
export async function fetchAccountState() {
    const res = await fetch('/api/account/status', { headers: { Authorization: `Bearer ${await auth.currentUser.getIdToken()}` } });
    // A broken status check must not lock families out; the server still guards
    // every action that matters.
    if (!res.ok) return 'ok';
    return (await res.json()).state;
}
