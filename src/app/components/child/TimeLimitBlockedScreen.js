"use client";
import { childHeaders } from '@/app/utils/apiClient';
import { useCallback, useEffect, useState } from 'react';
import { useChild } from '../../providers/ChildProvider';
import { WpPaperPlane, WpCheckCircle } from '@/app/components/ui/glyphs';
import { motion } from 'framer-motion';
import GrownUpUnlock from './GrownUpUnlock';
import { ClockIcon } from '@/app/components/ui/Drawings';

const POLL_MS = 10000;
const MORE_TIME = [15, 30, 60].map((minutes) => ({ label: minutes === 60 ? '+1 hour' : `+${minutes} min`, extra: { minutes } }));
const OPEN_FOR = [30, 60].map((minutes) => ({ label: minutes === 60 ? 'Open for 1 hour' : `Open for ${minutes} min`, extra: { minutes } }));

export default function TimeLimitBlockedScreen({ status, onUnlocked }) {
  const { childUser, setChildUser } = useChild();
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const requestStatus = childUser?.timeExtensionRequest?.status || null;
  const { id, parentUid } = childUser || {};

  const callTimeRequest = useCallback(async (action) => {
    const res = await fetch('/api/time-request', {
      method: 'POST',
      headers: await childHeaders(id),
      body: JSON.stringify({ parentUid, childId: id, action }),
    });
    if (!res.ok) throw new Error(`Time request failed (${res.status})`);
    const { status: next } = await res.json();
    setChildUser((prev) => (prev ? { ...prev, timeExtensionRequest: next ? { status: next } : null } : prev));
  }, [parentUid, id, setChildUser]);

  // While a request is waiting, check for the parent's answer. Once it is
  // cleared, LearningGate re-reads the bonus minutes and lifts the block.
  useEffect(() => {
    if (requestStatus !== 'pending') return;
    const timer = setInterval(() => {
      callTimeRequest('status').catch((err) => console.error(err));
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [requestStatus, callTimeRequest]);

  const handleRequestMoreTime = async () => {
    if (sending) return;
    setSending(true);
    setFailed(false);
    try {
      await callTimeRequest('request');
    } catch (err) {
      console.error(err);
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  // The gate reads the profile and the day's minutes again after a PIN unlock.
  const handleUnlocked = ({ openUntil }) => {
    setChildUser((prev) => (prev ? {
      ...prev,
      ...(openUntil ? { learningSchedule: { ...prev.learningSchedule, openUntil } } : { timeExtensionRequest: null }),
    } : prev));
    onUnlocked();
  };

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-2 pb-28 sm:p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white px-6 py-8 sm:p-10 rounded-[2.5rem] shadow-xl border border-slate-200 max-w-md w-full"
      >
        <ClockIcon className="mx-auto mb-4 text-7xl text-wp-blue" />
        {status.limitType === 'schedule' ? (
          <>
            <h2 className="text-2xl font-black text-slate-800 mb-2">It&apos;s Not Learning Time Yet!</h2>
            <p className="text-slate-500 font-medium">Come back {status.opensAt}.</p>
          </>
        ) : (
          <>
        <h2 className="text-2xl font-black text-slate-800 mb-2">
          Time&apos;s Up For {status.limitType === 'weekly' ? 'This Week' : 'Today'}!
        </h2>
        <p className="text-slate-500 font-medium mb-6">
          You&apos;ve used all your learning time. Ask a grown-up for more, or come back {status.limitType === 'weekly' ? 'next week' : 'tomorrow'}!
        </p>

        {requestStatus === 'pending' ? (
          <div className="flex items-center justify-center gap-2 text-amber-600 font-bold bg-amber-50 border border-amber-200 rounded-2xl py-4 px-6">
            <WpCheckCircle /> Request sent — waiting for a grown-up!
          </div>
        ) : (
          <button
            onClick={handleRequestMoreTime}
            disabled={sending}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black uppercase tracking-widest text-sm rounded-2xl shadow-lg hover:shadow-blue-400/40 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <WpPaperPlane /> {sending ? 'Sending...' : 'Ask For More Time'}
          </button>
        )}
        {failed && (
          <p className="text-sm font-bold text-rose-500 mt-3">That didn&apos;t send. Please try again.</p>
        )}
          </>
        )}
        <div className="mt-6 border-t border-slate-100 pt-4">
          {status.limitType === 'schedule'
            ? <GrownUpUnlock childUser={childUser} action="hours" choices={OPEN_FOR} onDone={handleUnlocked} />
            : <GrownUpUnlock childUser={childUser} action="time" choices={MORE_TIME} onDone={handleUnlocked} />}
        </div>
      </motion.div>
    </div>
  );
}
