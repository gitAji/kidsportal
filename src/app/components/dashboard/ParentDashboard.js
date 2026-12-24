import React, { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { doc, onSnapshot, collection, query, getDocs } from "firebase/firestore";
import { db } from '../../../firebase/config';
import { auth } from '../../../firebase/auth';
import { useRouter } from "next/navigation";
import Link from "next/link";
import Subscription from "./Subscription";
import ChildrenList from "./ChildrenList";
import AddChildForm from "./AddChildForm";
import LiveNotifications from './LiveNotifications';
import { DashboardSkeleton } from "../ui/SkeletonLoader";
import Modal from "../ui/Modal";
import { resolveSubscription } from "@/lib/subscriptionStatus";
import { childLimitForPlan } from "@/lib/pricingConfig";
import { FaPlus, FaBell, FaUserFriends, FaUserCircle, FaCrown, FaLock } from 'react-icons/fa';

const ParentDashboard = () => {
  const [showAddChildModal, setShowAddChildModal] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [parentData, setParentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [childCount, setChildCount] = useState(0);
  const [childrenRefreshKey, setChildrenRefreshKey] = useState(0);
  const router = useRouter();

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

  const displayName = auth.currentUser?.displayName || auth.currentUser?.email?.split('@')[0] || 'Parent';
  const childLimit = childLimitForPlan(resolveSubscription(parentData)?.plan);
  const atChildLimit = childCount >= childLimit;

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── Page Header ── */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-white overflow-hidden flex-shrink-0">
              {auth.currentUser?.photoURL
                ? <img src={auth.currentUser.photoURL} alt="Profile" className="w-full h-full object-cover" />
                : <FaUserCircle className="text-lg" />}
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-semibold text-slate-800 leading-tight">
                Welcome back, <span className="text-blue-600">{displayName}</span>
              </h1>
              <p className="text-sm text-slate-500">Manage your family's learning journey</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <button
              onClick={() => atChildLimit ? setShowLimitModal(true) : setShowAddChildModal(true)}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 font-medium rounded-lg transition-colors text-sm order-1 sm:order-2 ${atChildLimit
                ? 'bg-slate-100 text-slate-400'
                : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
            >
              {atChildLimit
                ? <><FaLock className="text-xs" /> Add Learner</>
                : <><FaPlus className="text-xs" /> Add Learner</>}
            </button>
            <p className="text-[11px] text-slate-400 text-center sm:text-right order-3">
              {childCount} / {childLimit} learners used
            </p>
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left: Children List */}
          <div className="lg:col-span-2 space-y-6">
            <SectionCard
              icon={<FaUserFriends className="text-blue-500" />}
              title="Your Learners"
            >
              <Suspense fallback={<DashboardSkeleton />}>
                <ChildrenList refreshKey={childrenRefreshKey} />
              </Suspense>
            </SectionCard>
          </div>

          {/* Right: Subscription + Notifications */}
          <div className="flex flex-col gap-6">
            <SectionCard
              icon={<FaCrown className="text-amber-500" />}
              title="Subscription"
            >
              <Suspense fallback={<div className="animate-pulse h-32 bg-slate-50 rounded-xl" />}>
                <Subscription />
              </Suspense>
            </SectionCard>

            <SectionCard
              icon={<FaBell className="text-blue-400" />}
              title="Notifications"
              flex
            >
              <Suspense fallback={<div className="animate-pulse h-24 bg-slate-50 rounded-xl" />}>
                <LiveNotifications />
              </Suspense>
            </SectionCard>
          </div>
        </div>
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
            <h3 className="text-lg font-black text-slate-800 mb-2">Learner limit reached</h3>
            <p className="text-sm text-slate-500 font-medium mb-6 leading-relaxed">
              Your current plan allows up to {childLimit} child profile{childLimit !== 1 ? 's' : ''}, and you&apos;ve used all {childCount}.
              Upgrade to add more learners to your family.
            </p>
            <Link
              href="/pricing"
              className="block w-full py-3 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Upgrade Plan
            </Link>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ── Shared Section Card ────────────────────────────────────────────
function SectionCard({ icon, title, children, flex = false }) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 overflow-hidden ${flex ? 'flex flex-col flex-grow' : 'flex flex-col'}`}>
      {/* Card header */}
      <div className="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-slate-100">
        <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-base">
          {icon}
        </div>
        <h2 className="text-sm font-semibold text-slate-700">{title}</h2>
      </div>
      {/* Card body */}
      <div className={`p-5 sm:p-6 ${flex ? 'flex-grow flex flex-col' : ''}`}>
        {children}
      </div>
    </div>
  );
}

export default ParentDashboard;
