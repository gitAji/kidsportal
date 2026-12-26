import React, { useState, useEffect, useCallback, Suspense } from "react";
import { doc, onSnapshot, collection, query, getDocs } from "firebase/firestore";
import { db } from '../../../firebase/config';
import { auth } from '../../../firebase/auth';
import Link from "next/link";
import Subscription from "./Subscription";
import ChildrenList from "./ChildrenList";
import AddChildForm from "./AddChildForm";
import DashboardHero from "./DashboardHero";
import FirstRun from "./FirstRun";
import { SHELL } from "./LearnerCard";
import { activities, weekActivity } from "@/app/utils/weekActivity";
import LiveNotifications from './LiveNotifications';
import { DashboardSkeleton } from "../ui/SkeletonLoader";
import Modal from "../ui/Modal";
import { resolveSubscription } from "@/lib/subscriptionStatus";
import ClaimGiftBanner from "@/app/components/gift/ClaimGiftBanner";
import ClaimOfferBanner from "@/app/components/offer/ClaimOfferBanner";
import { childLimitForPlan } from "@/lib/pricingConfig";
import { FaLock } from 'react-icons/fa';
import { BellArt } from '@/app/components/ui/icons';
import { useT, dateLocale } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

// "A, B and C"

const ParentDashboard = () => {
  const tr = useT();
  const [showAddChildModal, setShowAddChildModal] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [parentData, setParentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [childCount, setChildCount] = useState(0);
  const [childrenRefreshKey, setChildrenRefreshKey] = useState(0);

  // Children live in a Firestore subcollection, so writes to it (adding or
  // editing a learner) never trigger the onSnapshot listener on the parent
  // doc below. Pulled out so it can also be called directly right after a
  // save, instead of waiting for a parent-doc change that will never come.
  const refreshChildren = useCallback(async (data) => {
    if (!auth.currentUser) return;
    const childrenCollectionRef = collection(db, 'users', auth.currentUser.uid, 'children');
    const childrenSnapshot = await getDocs(query(childrenCollectionRef));
    const childrenData = childrenSnapshot.docs.map(childDoc => ({
      id: childDoc.id,
      ...childDoc.data()
    }));
    setParentData({ ...data, children: childrenData });

    setChildCount(childrenData.length);
  }, []);

  useEffect(() => {
    if (auth.currentUser) {
      const parentDocRef = doc(db, 'users', auth.currentUser.uid);
      const unsubscribe = onSnapshot(parentDocRef, async (docSnap) => {
        if (docSnap.exists()) {
          await refreshChildren(docSnap.data());
        } else {
          setParentData(null);
        }
        setLoading(false);
      });
      return () => unsubscribe();
    }
  }, [refreshChildren]);

  // A learner was just added or edited — re-pull the children subcollection
  // and bump ChildrenList's refresh key so both update immediately, with no
  // page reload.
  const handleChildSaved = () => {
    setShowAddChildModal(false);
    if (parentData) refreshChildren(parentData);
    setChildrenRefreshKey((k) => k + 1);
  };

  if (loading) return <DashboardSkeleton />;

  // Never the front half of an email address: with no name saved, greet without one.
  const name = auth.currentUser?.displayName?.trim() || parentData?.firstName?.trim();
  const subscription = resolveSubscription(parentData);
  const childLimit = childLimitForPlan(subscription?.plan);
  const paidUp = ['premium_monthly', 'premium_yearly'].includes(subscription?.plan) && subscription?.status === 'active';
  const atChildLimit = childCount >= childLimit;

  const hour = new Date().getHours();
  const greeting = tr(hour < 12 ? msg('Good morning') : hour < 18 ? msg('Good afternoon') : msg('Good evening'));
  const addChild = () => atChildLimit ? setShowLimitModal(true) : setShowAddChildModal(true);
  const week = (parentData?.children || []).map((child) => ({ name: child.name, count: weekActivity(child).count }));
  const busy = week.filter((w) => w.count);
  const summary = busy.length
    ? tr('This week {list}.', { list: new Intl.ListFormat(dateLocale()).format(busy.map((w) => tr('{name} finished {activities}', { name: w.name, activities: activities(w.count) }))) })
    : tr('Nothing finished yet this week. A few minutes today gets it started.');

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
        <ClaimGiftBanner />
        {!paidUp && <ClaimOfferBanner />}
        {childCount === 0 ? (
          <>
            <NewNotifications />
            <FirstRun greeting={name ? `${greeting}, ${name}` : greeting} onAdd={addChild} />
          </>
        ) : (
          <>
            <DashboardHero eyebrow={greeting} title={name || tr("Welcome back")} text={summary} />
            <NewNotifications />
            <section aria-labelledby="learners">
              <h2 id="learners" className="mb-3 text-lg font-bold text-slate-900">{tr("Your learners")}</h2>
              <ChildrenList refreshKey={childrenRefreshKey} onAdd={addChild} atLimit={atChildLimit} childLimit={childLimit} />
            </section>
          </>
        )}

        {/* A paid plan in good standing needs no card; Billing is in the menu. */}
        {!paidUp && <Subscription />}
      </div>

      {/* Add Child Modal */}
      {showAddChildModal && (
        <Suspense fallback={null}>
          <Modal onClose={() => setShowAddChildModal(false)} unstyled>
            <AddChildForm
              onClose={() => setShowAddChildModal(false)}
              onSaveSuccess={handleChildSaved}
            />
          </Modal>
        </Suspense>
      )}

      {/* Child limit reached */}
      {showLimitModal && (
        <Modal onClose={() => setShowLimitModal(false)}>
          <div className="text-center pt-2">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center text-2xl">
              <FaLock />
            </div>
            <h3 className="text-lg font-black text-slate-800 mb-2">{tr("Learner limit reached")}</h3>
            <p className="text-sm text-slate-500 font-medium mb-6 leading-relaxed">
              {tr(childLimit === 1 ? "Your current plan allows up to {limit} child profile, and you've used all {count}. Upgrade to add more learners to your family." : "Your current plan allows up to {limit} child profiles, and you've used all {count}. Upgrade to add more learners to your family.", { limit: childLimit, count: childCount })}
            </p>
            <Link
              href="/pricing"
              className="block w-full py-3 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              {tr("Upgrade Plan")}
            </Link>
          </div>
        </Modal>
      )}
    </div>
  );
};

// Only what is new, as a slim strip; the header bell is not part of this layout.
function NewNotifications() {
  const tr = useT();
  return (
    <LiveNotifications
      render={(unread, markRead) => (
        <section aria-label={tr("New notifications")} className={`flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:px-5 ${SHELL}`}>
          <span aria-hidden className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-wp-blue/10 text-wp-blue">
            <BellArt />
          </span>
          <ul className="min-w-0 flex-1 space-y-1">
            {unread.slice(0, 3).map((n) => (
              <li key={n.id} className="text-sm font-semibold text-slate-800">{tr(n.message)}</li>
            ))}
            {unread.length > 3 && <li className="text-sm text-slate-500">{tr("and")}{' '}{unread.length - 3}{' '}{tr("more")}</li>}
          </ul>
          <button type="button" onClick={markRead} className="min-h-11 flex-shrink-0 rounded-lg border border-slate-200 px-4 text-sm font-bold text-slate-700 hover:bg-slate-50">
            {tr("Mark as read")}
          </button>
        </section>
      )}
    />
  );
}

export default ParentDashboard;
