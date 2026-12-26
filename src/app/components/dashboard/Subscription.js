"use client";
import React, { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../../../firebase/config';
import Link from 'next/link';
import { FaArrowRight, FaExclamationTriangle } from 'react-icons/fa';
import { CrownArt } from '@/app/components/ui/icons';
import { resolveSubscription } from '@/lib/subscriptionStatus';
import { SHELL } from './LearnerCard';
import { useT, dateLocale } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

function formatDate(ts) {
  if (!ts) return "—";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString(dateLocale(), { day: "numeric", month: "short", year: "numeric" });
}

function daysLeft(ts) {
  if (!ts) return null;
  const end = ts.toDate ? ts.toDate() : new Date(ts);
  return Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24));
}

function getPlanLabel(plan) {
  switch (plan) {
    case 'premium_monthly': return msg("Premium Monthly");
    case 'premium_yearly': return msg("Premium Yearly");
    case 'trial': return msg("Free Trial");
    default: return msg("Free");
  }
}

const Subscription = () => {
  const tr = useT();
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
    <section aria-label={tr("Subscription")} className={`flex flex-wrap items-center gap-3 p-4 sm:px-5 ${SHELL}`}>
      <span aria-hidden className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-amber-50 text-wp-amber">
        {isExpired || endsSoon ? <FaExclamationTriangle /> : <CrownArt />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold leading-tight text-slate-900">
          {isGift ? tr("Premium (gift card)") : isPaid ? tr(getPlanLabel(sub?.plan)) : (isStripeSubscription ? tr("Premium Trial") : tr("Free Trial"))}
        </p>
        <p className={`text-sm ${isExpired || endsSoon ? 'font-semibold text-wp-red' : 'text-slate-500'}`}>
          {endsSoon
            ? tr(days === 1 ? 'Your free trial ends in {days} day.' : 'Your free trial ends in {days} days.', { days })
            : isActive
              ? tr(isPaid ? 'Renews {date}' : 'Ends {date}', { date: formatDate(sub?.currentPeriodEnd) })
              : tr('Expired {date}', { date: formatDate(sub?.currentPeriodEnd) })}
        </p>
      </div>
      <Link href="/billing" className="flex min-h-11 w-full items-center justify-center sm:w-auto gap-2 rounded-lg border border-slate-300 px-4 text-sm font-bold !text-slate-700 transition-colors hover:bg-slate-50">
        {isExpired ? tr("Renew now") : isPaid ? tr("Manage billing") : isGift ? tr("View billing") : tr("Upgrade to Premium")}
        <FaArrowRight aria-hidden className="text-xs" />
      </Link>
    </section>
  );
};

export default Subscription;