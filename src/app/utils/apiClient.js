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

/** For the paid AI routes: also says which child is asking, so their token can be checked. */
export async function aiHeaders() {
    let child = null;
    try { child = JSON.parse(localStorage.getItem('childUser') || sessionStorage.getItem('childUser')); } catch { }
    const id = child?.id || child?.uid;
    const headers = await childHeaders(id);
    if (id && child.parentUid) Object.assign(headers, { 'x-child-id': id, 'x-parent-uid': child.parentUid });
    return headers;
}

/** POST with those headers. */
export async function postJson(url, body, childId) {
    const res = await fetch(url, { method: 'POST', headers: await childHeaders(childId), body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || 'Request failed.'), { status: res.status });
    return data;
}
