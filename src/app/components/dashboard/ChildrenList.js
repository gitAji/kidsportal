'use client';

import React, { useState, useEffect } from 'react';
import { collection, doc, getDoc, setDoc, query, getDocs, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../../../firebase/config';
import { auth } from '../../../firebase/auth';
import { useRouter } from 'next/navigation';
import LearnerCard, { SHELL } from './LearnerCard';
import { motion } from 'framer-motion';
import { FaTimes, FaPlus, FaLock } from 'react-icons/fa';
import { ClockArt } from '@/app/components/ui/icons';
import { grantBonusTime } from '@/app/utils/firestoreService';
import { getDateKey } from '@/app/utils/timeLimits';
import { postJson } from '@/app/utils/apiClient';
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

// Shown on a child's card when they've hit their screen-time limit and
// asked for more. A quick preset grant (or dismiss) is one click away —
// no need to dig into that child's settings.
function TimeRequestBanner({ child, onGrant, onDismiss }) {
  const tr = useT();
  const [busy, setBusy] = useState(false);

  const handleGrant = async (minutes) => {
    if (busy) return;
    setBusy(true);
    try {
      await onGrant(child, minutes);
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-amber-50 border border-amber-200 rounded-xl p-4"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center gap-2 mb-2">
        <ClockArt className="text-amber-500 text-xs flex-shrink-0" />
        <p className="text-sm font-bold text-amber-800">{child.name}{' '}{tr("is asking for more time")}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {[15, 30, 60].map((minutes) => (
          <button
            key={minutes}
            type="button"
            disabled={busy}
            onClick={() => handleGrant(minutes)}
            className="min-h-11 px-4 rounded-lg bg-amber-700 text-white text-sm font-bold hover:bg-amber-800 transition-colors disabled:opacity-50"
          >
            +{minutes}{' '}{tr("min")}
          </button>
        ))}
        <button
          type="button"
          disabled={busy}
          onClick={() => onDismiss(child)}
          className="min-h-11 px-3 text-sm font-bold text-amber-800 transition-colors flex items-center gap-1 disabled:opacity-50"
        >
          <FaTimes className="text-[10px]" />{' '}{tr("Not now")}
        </button>
      </div>
    </motion.div>
  );
}

// Profiles made before passwords moved to the server may still carry one. It is
// never kept in the browser's state or storage.
function profile(snap, parentUid) {
  const { password: _password, ...data } = snap.data();
  return { id: snap.id, ...data, parentUid };
}

const ChildrenList = ({ refreshKey, onAdd, atLimit, childLimit }) => {
  const tr = useT();
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchChildren = async () => {
      if (!auth.currentUser) {
        setError(msg("No user logged in."));
        setLoading(false);
        return;
      }

      try {
        const parentUid = auth.currentUser.uid;
        const childrenCollectionRef = collection(db, 'users', parentUid, 'children');
        const q = query(childrenCollectionRef);

        const querySnapshot = await getDocs(q);

        const childrenData = querySnapshot.docs.map(childDoc => profile(childDoc, parentUid));

        // Have the server move any such password out of the profile.
        if (querySnapshot.docs.some(childDoc => childDoc.data().password !== undefined)) {
          postJson('/api/child-password', { action: 'secure' })
            .catch((err) => console.error('Could not secure the passwords:', err));
        }

        setChildren(childrenData);

        // Self-heal the child_usernames registry: /api/child-login looks a
        // child up by this doc, so a child whose entry is missing (stale
        // data from before this registry existed, or an interrupted write)
        // can be launched fine from here — which reads the child doc
        // directly — but can never log in independently, failing with
        // "Invalid username or password" even with the right credentials.
        // Only fills in a MISSING entry; never overwrites one that already
        // exists, in case it legitimately belongs to a different child.
        childrenData.forEach(async (child) => {
          if (!child.username) return;
          const usernameKey = child.username.toLowerCase();
          try {
            const usernameSnap = await getDoc(doc(db, 'child_usernames', usernameKey));
            if (!usernameSnap.exists()) {
              await setDoc(doc(db, 'child_usernames', usernameKey), { parentUid, childId: child.id });
            }
          } catch {
            // Best-effort repair — a failure here shouldn't affect the
            // dashboard, and it'll just retry next time the list loads.
          }
        });
      } catch (err) {
        console.error("Error fetching children:", err);
        setError(msg("Failed to load children data."));
      } finally {
        setLoading(false);
      }
    };

    fetchChildren();
    // refreshKey is bumped by the parent right after a learner is added or
    // edited, so this list updates immediately without a page reload.
  }, [refreshKey]);

  // Live-watch each child's own doc so a "please give me more time" request
  // (or its removal, after a grant/dismiss) shows up without a refresh.
  useEffect(() => {
    if (!auth.currentUser || children.length === 0) return;
    const parentUid = auth.currentUser.uid;
    const unsubscribes = children.map((child) =>
      onSnapshot(doc(db, 'users', parentUid, 'children', child.id), (snap) => {
        if (!snap.exists()) return;
        setChildren((prev) => prev.map((c) => (
          c.id === child.id ? profile(snap, parentUid) : c
        )));
      })
    );
    return () => unsubscribes.forEach((unsub) => unsub());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [children.length]);

  const handleManageChild = (child) => {
    // A sibling's direct Student Zone login (or an earlier "Launch Student
    // Zone") can leave a stale localStorage entry that would otherwise
    // outrank this child's sessionStorage entry in ChildProvider.
    localStorage.removeItem('childUser');
    sessionStorage.setItem('childUser', JSON.stringify(child));
    router.push('/child-dashboard');
  };

  const handleStartLearning = (child) => {
    // See handleManageChild above — clear a sibling's stale
    // localStorage session so it can't outrank this one.
    localStorage.removeItem('childUser');
    sessionStorage.setItem('childUser', JSON.stringify(child));
    router.push('/learning-zone');
  };

  const handleGrantTime = async (child, minutes) => {
    try {
      await grantBonusTime(child.id, getDateKey(), minutes);
      await updateDoc(doc(db, 'users', child.parentUid, 'children', child.id), {
        timeExtensionRequest: null,
      });
    } catch (err) {
      console.error('Failed to grant bonus time', err);
    }
  };

  const handleDismissTimeRequest = async (child) => {
    try {
      await updateDoc(doc(db, 'users', child.parentUid, 'children', child.id), {
        timeExtensionRequest: null,
      });
    } catch (err) {
      console.error('Failed to dismiss time request', err);
    }
  };

  if (loading) {
    return (
      <div className="grid gap-5 md:grid-cols-2" aria-busy="true">
        {[0, 1].map((i) => <div key={i} className={`h-96 animate-pulse ${SHELL}`} />)}
      </div>
    );
  }

  if (error) {
    return <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 font-bold text-red-700">{tr(error)}</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {children.map((child, index) => (
        <motion.div
          key={child.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="grid"
        >
          <LearnerCard
            child={child}
            index={index}
            onStart={() => handleStartLearning(child)}
            onManage={() => handleManageChild(child)}
            notice={child.timeExtensionRequest?.status === 'pending' && (
              <TimeRequestBanner child={child} onGrant={handleGrantTime} onDismiss={handleDismissTimeRequest} />
            )}
          />
        </motion.div>
      ))}

      <button
        type="button"
        onClick={onAdd}
        // Beside an odd card it fills the gap; after a full row it is a slim strip.
        className={`flex min-h-40 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 p-5 text-center transition-colors hover:border-wp-blue hover:bg-white ${children.length % 2 === 0 ? 'md:col-span-2 md:min-h-0 md:flex-row md:gap-3 md:text-left' : ''}`}
      >
        <span aria-hidden className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${atLimit ? 'bg-slate-100 text-slate-500' : 'bg-wp-blue/10 text-wp-blue'}`}>
          {atLimit ? <FaLock /> : <FaPlus />}
        </span>
        <span className="text-base font-bold text-slate-900">{tr("Add another learner")}</span>
        <span className="max-w-56 text-sm text-slate-500 md:max-w-none">
          {atLimit ? tr(childLimit === 1 ? 'Your plan covers {count} learner.' : 'Your plan covers {count} learners.', { count: childLimit }) : tr("Each child gets their own sign-in and progress.")}
        </span>
      </button>
    </div>
  );
};

export default ChildrenList;
