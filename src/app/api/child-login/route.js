import { getAccountStatus } from '@/lib/accountStatus';
import { adminDb, adminAuth } from '@/lib/firebaseAdmin';
import { FieldValue } from 'firebase-admin/firestore';
import { createChildToken } from '@/lib/childSession';

export const POST = async (req) => {
    try {
        let { username, password } = await req.json();

        if (!username || !password) {
            return new Response(JSON.stringify({ error: "Username and password required" }), { status: 400 });
        }

        // Defense-in-depth trim (the client already trims) — a stray space from
        // a mobile keyboard's predictive-text bar shouldn't silently break an
        // otherwise-correct login.
        username = username.trim();
        password = password.trim();

        if (!adminDb) {
            console.error("Child login failed: adminDb is not initialized — check FIREBASE_ADMIN_* env vars.");
            return new Response(JSON.stringify({ error: "An error occurred during login." }), { status: 500 });
        }

        const usernameKey = username.toLowerCase();
        const usernameDoc = await adminDb.collection("child_usernames").doc(usernameKey).get();

        if (!usernameDoc.exists) {
            // Not a leak to the client (still a generic 401), but this is the exact
            // symptom of a stale/missing child_usernames registry entry — see
            // scripts/migrateUsernames.js to repair it.
            console.warn(`Child login: no child_usernames entry for "${usernameKey}".`);
            return new Response(JSON.stringify({ error: "Invalid username or password." }), { status: 401 });
        }

        const { parentUid, childId } = usernameDoc.data();
        const childDoc = await adminDb.collection("users").doc(parentUid).collection("children").doc(childId).get();

        if (!childDoc.exists) {
            console.error(`Child login: child_usernames/${usernameKey} points at a missing child doc (parent ${parentUid}, child ${childId}).`);
            return new Response(JSON.stringify({ error: "Invalid username or password." }), { status: 401 });
        }

        const childData = childDoc.data();

        // Verify Password
        if (childData.password !== password) {
            console.warn(`Child login: wrong password for "${usernameKey}".`);
            return new Response(JSON.stringify({ error: "Invalid username or password." }), { status: 401 });
        }

        if (childData.loginEnabled === false) {
            return new Response(JSON.stringify({ error: "Your account is currently disabled. Please ask your parent to enable it." }), { status: 403 });
        }

        // The learning zone stays locked until the parent's own account email
        // is verified — Google sign-ins already come back verified, so this
        // only ever blocks email/password parent accounts that haven't
        // clicked the link yet.
        if (adminAuth) {
            try {
                const parentRecord = await adminAuth.getUser(parentUid);
                if (!parentRecord.emailVerified) {
                    return new Response(JSON.stringify({
                        error: "Ask your parent to verify their email before you can start learning! Check the inbox for the account they signed up with.",
                        code: "PARENT_EMAIL_NOT_VERIFIED",
                    }), { status: 403 });
                }
                const { state } = await getAccountStatus(parentUid);
                if (state === 'pending' || state === 'rejected') {
                    return new Response(JSON.stringify({ error: "Your parent's account is not approved yet. Ask them to check their email." }), { status: 403 });
                }
            } catch (err) {
                console.error(`Child login: failed to check email verification for parent ${parentUid}`, err);
                // Fail open on a transient Admin Auth error — don't lock a
                // real family out of an already-working session over an
                // infra hiccup unrelated to the actual verification policy.
            }
        }

        // First-ever login, recorded once — lets admin tooling (e.g. the
        // pilot-program dashboard) measure setup time without being bumped
        // forward by every subsequent login.
        if (!childData.firstLoginAt) {
            await childDoc.ref.set({ firstLoginAt: FieldValue.serverTimestamp() }, { merge: true });
        }

        const { password: _password, ...childDataWithoutPassword } = childData;
        const foundChild = { id: childDoc.id, ...childDataWithoutPassword, parentUid };

        return new Response(JSON.stringify({ child: foundChild, sessionToken: createChildToken(parentUid, childId) }), { status: 200, headers: { 'Content-Type': 'application/json' } });

    } catch (error) {
        console.error("Child Login API Error:", error);
        return new Response(JSON.stringify({ error: "An error occurred during login." }), { status: 500 });
    }
};
