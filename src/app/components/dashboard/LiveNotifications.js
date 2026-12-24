"use client";
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { auth, db } from '@/firebase/config';
import Notifications from './Notifications';
import { postJson } from '../../utils/apiClient';
import { useT } from '@/app/i18n';

// `render` draws only the unread ones its own way, and nothing until one arrives.
export default function LiveNotifications({ render }) {
  const tr = useT();
  const [items, setItems] = useState([]);

  useEffect(() => {
    let stop = () => {};
    const stopAuth = onAuthStateChanged(auth, (user) => {
      stop();
      if (!user) return setItems([]);
      stop = onSnapshot(
        query(collection(db, 'notifications'), where('userId', '==', user.uid)),
        (snap) => setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0))),
        (err) => console.error('Failed to load notifications', err),
      );
    });
    return () => { stop(); stopAuth(); };
  }, []);

  const markRead = () => postJson('/api/notifications', { action: 'markRead' }).catch((err) => console.error(err));

  if (render) {
    const unread = items.filter((n) => !n.read);
    return unread.length ? render(unread, markRead) : null;
  }

  return (
    <>
      {items.some((n) => !n.read) && (
        <button type="button" onClick={markRead} className="block ml-auto px-3 pt-2 text-xs font-bold text-blue-600 hover:underline">
          {tr("Mark all as read")}
        </button>
      )}
      <Notifications notifications={items} />
    </>
  );
}
