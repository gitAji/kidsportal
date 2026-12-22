import { auth } from '@/firebase/config';

/** JSON headers carrying the signed-in parent's token and/or the child's session token. */
export async function childHeaders(childId) {
    await auth.authStateReady();
    const headers = { 'Content-Type': 'application/json' };
    if (auth.currentUser) headers.Authorization = `Bearer ${await auth.currentUser.getIdToken()}`;
    if (childId) {
        const key = `childToken_${childId}`;
        const token = localStorage.getItem(key) || sessionStorage.getItem(key);
        if (token) headers['x-child-token'] = token;
    }
    return headers;
}

/** POST with those headers. */
export async function postJson(url, body, childId) {
    const res = await fetch(url, { method: 'POST', headers: await childHeaders(childId), body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || 'Request failed.'), { status: res.status });
    return data;
}
