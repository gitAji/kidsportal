"use client";
import React, { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../../../firebase/config';
import Link from 'next/link';
import { FaCrown, FaArrowRight, FaExclamationTriangle } from 'react-icons/fa';
import { resolveSubscription } from '@/lib/subscriptionStatus';
import { SHELL } from './LearnerCard';

function formatDate(ts) {
  if (!ts) return "—";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function daysLeft(ts) {
  if (!ts) return null;
  const end = ts.toDate ? ts.toDate() : new Date(ts);
  return Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24));
}

function getPlanLabel(plan) {
  switch (plan) {
    case 'premium_monthly': return "Premium Monthly";
    case 'premium_yearly': return "Premium Yearly";
    case 'trial': return "Free Trial";
    default: return "Free";
  }
}

const Subscription = () => {
  const [sub, setSub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubAuth = auth.onAuthStateChanged(user => {
      if (!user) { setSub(null); setLoading(false); return; }
      const ref = doc(db, 'users', user.uid);
      const unsubSnap = onSnapshot(ref, (snap) => {
        setSub(resolveSubscription(snap.data()));
        setLoading(false);
      });
      return () => unsubSnap();
    });
    return () => unsubAuth();
  }, []);

  if (loading) return <div className={`h-24 animate-pulse ${SHELL}`} />;

  const isPaid = ['premium_monthly', 'premium_yearly'].includes(sub?.plan);
  const isStripeSubscription = !!sub?.stripeSubscriptionId;
  const isGift = sub?.plan === 'premium_gift';
  const isTrial = sub?.plan === 'trial';
  const isActive = sub?.status === 'active' || sub?.status === 'trialing';
  const isExpired = sub?.status === 'expired';
  const days = daysLeft(sub?.currentPeriodEnd);

  const endsSoon = isTrial && isActive && days !== null && days <= 7;
  return (
    <section aria-label="Subscription" className={`flex flex-wrap items-center gap-3 p-4 sm:px-5 ${SHELL}`}>
      <span aria-hidden className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-amber-50 text-wp-amber">
        {isExpired || endsSoon ? <FaExclamationTriangle /> : <FaCrown />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold leading-tight text-slate-900">
          {isGift ? 'Premium (gift card)' : isPaid ? getPlanLabel(sub?.plan) : (isStripeSubscription ? 'Premium Trial' : 'Free Trial')}
        </p>
        <p className={`text-sm ${isExpired || endsSoon ? 'font-semibold text-wp-red' : 'text-slate-500'}`}>
          {endsSoon
            ? `Your free trial ends in ${days} day${days !== 1 ? 's' : ''}.`
            : isActive
              ? `${isPaid ? 'Renews' : 'Ends'} ${formatDate(sub?.currentPeriodEnd)}`
              : `Expired ${formatDate(sub?.currentPeriodEnd)}`}
        </p>
      </div>
      <Link href="/billing" className="flex min-h-11 w-full items-center justify-center sm:w-auto gap-2 rounded-lg border border-slate-300 px-4 text-sm font-bold !text-slate-700 transition-colors hover:bg-slate-50">
        {isExpired ? 'Renew now' : isPaid ? 'Manage billing' : isGift ? 'View billing' : 'Upgrade to Premium'}
        <FaArrowRight aria-hidden className="text-xs" />
      </Link>
    </section>
  );
};

export default Subscription;