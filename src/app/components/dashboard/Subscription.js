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
  const isTrial = sub?.plan === 'trial';
  const isActive = sub?.status === 'active' || sub?.status === 'trialing';
  const isExpired = sub?.status === 'expired';
  const days = daysLeft(sub?.currentPeriodEnd);

  const endsSoon = isTrial && isActive && days !== null && days <= 7;
  return (
    <section aria-label="Subscription" className={`flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6 ${SHELL}`}>
      <span aria-hidden className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-wp-sun/25 text-xl text-wp-amber">
        {isExpired || endsSoon ? <FaExclamationTriangle /> : <FaCrown />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-learn text-lg font-extrabold leading-tight text-wp-ink">
          {isPaid ? getPlanLabel(sub?.plan) : (isStripeSubscription ? 'Premium Trial' : 'Free Trial')}
        </p>
        <p className={`text-sm font-semibold ${isExpired || endsSoon ? 'text-wp-red' : 'text-slate-600'}`}>
          {endsSoon
            ? `Your free trial ends in ${days} day${days !== 1 ? 's' : ''}.`
            : isActive
              ? `${isPaid ? 'Renews' : 'Ends'} ${formatDate(sub?.currentPeriodEnd)}`
              : `Expired ${formatDate(sub?.currentPeriodEnd)}`}
        </p>
      </div>
      <Link href="/billing" className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-wp-ink/15 px-6 text-sm font-extrabold !text-wp-ink transition-colors hover:border-wp-blue">
        {isExpired ? 'Renew now' : isPaid ? 'Manage billing' : 'Upgrade to Premium'}
        <FaArrowRight aria-hidden className="text-xs" />
      </Link>
    </section>
  );
};

export default Subscription;