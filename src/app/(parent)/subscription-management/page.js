"use client";
import React, { useState, useEffect } from 'react';
import { doc, getDoc, collection, getDocs } from 'firebase/firestore';
import { db, auth } from '@/firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { FaCheckCircle, FaExternalLinkAlt, FaSpinner } from 'react-icons/fa';
import { CalendarArt, CardArt, StarArt, UsersArt } from '@/app/components/ui/icons';
import { motion } from 'framer-motion';
import { useT, dateLocale } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

const SubscriptionManagementPage = () => {
  const tr = useT();
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [childCount, setChildCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [portalLoading, setPortalLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Fetch User Data
        const userDocRef = doc(db, 'users', currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const data = userDoc.data();
          const sub = data.subscription || {};
          if (!sub.plan || !sub.status) {
            setSubscription({ plan: 'Free', status: 'active', ...sub });
          } else {
            setSubscription(sub);
          }
        }

        // Fetch Child Count
        const childrenRef = collection(db, 'users', currentUser.uid, 'children');
        const childrenSnap = await getDocs(childrenRef);
        setChildCount(childrenSnap.size);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleOpenPortal = async () => {
    if (!user) return;
    setPortalLoading(true);
    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/stripe/create-portal-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({ uid: user.uid }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(tr(data.error || msg('Failed to open billing portal.')));
      }
    } catch (error) {
      console.error("Error opening billing portal:", error);
      alert(tr('Failed to connect to billing server.'));
    } finally {
      setPortalLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
          <p className="text-slate-500 font-bold">{tr("Loading billing details...")}</p>
        </div>
      </div>
    );
  }

  const isPremium = subscription?.plan?.toLowerCase().includes('premium');
  const renewalDate = subscription?.currentPeriodEnd
    ? new Date(subscription.currentPeriodEnd.seconds * 1000).toLocaleDateString(dateLocale(), {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
    : 'N/A';

  return (
    <div className="bg-slate-50/50 min-h-screen p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">{tr("Billing & Subscription")}</h1>
          <p className="text-slate-500 font-medium">{tr("Manage your plan and payment methods.")}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Plan Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-2 space-y-6"
          >
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1">{tr("Current Plan")}</h2>
                  <div className="flex items-center gap-3">
                    <span className={`text-3xl font-black tracking-tight ${isPremium ? 'text-blue-600' : 'text-slate-700'}`}>
                      {isPremium ? (subscription.plan === 'premium_yearly' ? tr("Premium Yearly") : tr("Premium Monthly")) : tr("Free Plan")}
                    </span>
                    {['active', 'trialing'].includes(subscription?.status) && (
                      <span className="bg-emerald-100 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {tr("Active")}
                      </span>
                    )}
                  </div>
                </div>
                <div className={`p-4 rounded-2xl ${isPremium ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400'}`}>
                  {isPremium ? <StarArt className="text-2xl" /> : <FaCheckCircle className="text-2xl" />}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-50 pt-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center flex-shrink-0">
                    <CalendarArt className="text-xl" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{tr("Next Renewal")}</p>
                    <p className="text-slate-700 font-bold">{isPremium ? renewalDate : tr("Never")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center flex-shrink-0">
                    <UsersArt className="text-xl" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{tr("Children Accounts")}</p>
                    <p className="text-slate-700 font-bold">{childCount}{' '}{tr("Children")}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                {subscription?.stripeCustomerId ? (
                  <button
                    onClick={handleOpenPortal}
                    disabled={portalLoading}
                    className="flex-grow bg-slate-900 text-white font-bold py-4 px-8 rounded-2xl shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {portalLoading ? <FaSpinner className="animate-spin" /> : <CardArt />}
                    {tr("Manage Payments & Billing")}
                    <FaExternalLinkAlt className="text-[10px] opacity-50" />
                  </button>
                ) : (
                  <button
                    onClick={() => window.location.href = '/pricing'}
                    className="flex-grow bg-blue-600 text-white font-bold py-4 px-8 rounded-2xl shadow-xl shadow-blue-500/10 hover:bg-blue-700 transition-all"
                  >
                    {tr("Upgrade to Premium")}
                  </button>
                )}
                <button
                  onClick={() => window.location.href = '/dashboard'}
                  className="bg-white text-slate-700 font-bold py-4 px-8 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all"
                >
                  {tr("Return to Dashboard")}
                </button>
              </div>
            </div>

            {isPremium && (
              <div className="bg-blue-50 rounded-3xl p-6 border border-blue-100 flex items-start gap-4">
                <div className="p-3 bg-white rounded-xl text-blue-600 shadow-sm border border-blue-50">
                  <StarArt className="animate-pulse" />
                </div>
                <div>
                  <h3 className="text-blue-900 font-bold mb-1">{tr("Premium Perks Active")}</h3>
                  <p className="text-blue-700/80 text-sm leading-relaxed">
                    {tr("You currently have full access to all subjects, unlimited practice sessions, and comprehensive analytics for up to 4 children.")}
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column / FAQ or Plan Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 sticky top-8">
              <h3 className="font-black text-slate-800 mb-6">{tr("Subscription Help")}</h3>
              <ul className="space-y-4">
                <li className="text-sm text-slate-600">
                  <p className="font-bold text-slate-800 mb-1">{tr("How can I cancel?")}</p>
                  <p>{tr("You can cancel anytime via the Billing Portal. Your benefits will continue until the end of your period.")}</p>
                </li>
                <li className="text-sm text-slate-600">
                  <p className="font-bold text-slate-800 mb-1">{tr("Change payment method?")}</p>
                  <p>{tr("Update your credit card or view past invoices through our secure Stripe portal.")}</p>
                </li>
                <li className="text-sm text-slate-600">
                  <p className="font-bold text-slate-800 mb-1">{tr("Switch plans?")}</p>
                  <p>{tr("Want to switch between Monthly and Yearly? You can do this in the Billing Portal.")}</p>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionManagementPage;
