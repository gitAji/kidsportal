"use client";
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { auth, db } from '@/firebase/config';
import Notifications from './Notifications';
import { postJson } from '../../utils/apiClient';

// `onlyUnread` with a `frame` shows nothing at all until something is new.
export default function LiveNotifications({ onlyUnread = false, frame }) {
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

  const shown = onlyUnread ? items.filter((n) => !n.read) : items;
  if (onlyUnread && !shown.length) return null;

  const list = (
    <>
      {items.some((n) => !n.read) && (
        <button type="button" onClick={markRead} className="block ml-auto px-3 pt-2 text-xs font-bold text-blue-600 hover:underline">
          Mark all as read
        </button>
      )}
      <Notifications notifications={shown} />
    </>
  );
  return frame ? frame(list) : list;
}
