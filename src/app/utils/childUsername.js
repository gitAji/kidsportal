import { doc, runTransaction } from 'firebase/firestore';

/** Usernames are stored in small letters with no spaces; login looks them up that way. */
export const cleanUsername = (value) => String(value).toLowerCase().replace(/[\s/]+/g, '');

const entry = (db, name) => doc(db, 'child_usernames', name);

/** Moves a child to a new username and saves the other changes with it. */
export function renameChild(db, { parentUid, childId, childRef, from, to, updates }) {
    return runTransaction(db, async (t) => {
        const taken = await t.get(entry(db, to));
        if (taken.exists() && taken.data().childId !== childId) throw new Error('This username is already taken.');
        // An older name with capitals may also have a small-letter entry.
        const lower = from.toLowerCase();
        const spare = lower !== from && lower !== to ? await t.get(entry(db, lower)) : null;
        if (spare?.exists() && spare.data().childId === childId) t.delete(spare.ref);
        t.delete(entry(db, from));
        t.set(entry(db, to), { parentUid, childId });
        t.update(childRef, updates);
    });
}
