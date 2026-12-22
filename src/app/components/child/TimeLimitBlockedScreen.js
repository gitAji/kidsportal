"use client";
import { childHeaders } from '@/app/utils/apiClient';
import { useCallback, useEffect, useState } from 'react';
import { useChild } from '../../providers/ChildProvider';
import { FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

const POLL_MS = 10000;

export default function TimeLimitBlockedScreen({ status }) {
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

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-200 max-w-md w-full"
      >
        <div className="text-6xl mb-4">⏰</div>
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
            <FaCheckCircle /> Request sent — waiting for a grown-up!
          </div>
        ) : (
          <button
            onClick={handleRequestMoreTime}
            disabled={sending}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black uppercase tracking-widest text-sm rounded-2xl shadow-lg hover:shadow-blue-400/40 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <FaPaperPlane /> {sending ? 'Sending...' : 'Ask For More Time'}
          </button>
        )}
        {failed && (
          <p className="text-sm font-bold text-rose-500 mt-3">That didn&apos;t send. Please try again.</p>
        )}
          </>
        )}
      </motion.div>
    </div>
  );
}
