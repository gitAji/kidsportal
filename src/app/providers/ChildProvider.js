"use client";

import { childHeaders } from '@/app/utils/apiClient';
import { syncProgress } from '@/app/utils/syncProgress';
import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { app } from '@/firebase/config';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import { applyChildTheme } from './ChildThemeProvider';
import { themeIdFor } from '../utils/kidProfile';
import { hasGiftAccess } from "@/lib/giftCards";

const ChildContext = createContext();

export function useChild() {
  return useContext(ChildContext);
}

export function ChildProvider({ children }) {
  const [childUser, setChildUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState('');
  const router = useRouter();
  const db = getFirestore(app);

  useEffect(() => {
    const checkChildSession = async () => {
      // Check localStorage first, then sessionStorage
      const storedChildUser = localStorage.getItem("childUser") || sessionStorage.getItem("childUser");

      if (storedChildUser) {
        const parsedUser = JSON.parse(storedChildUser);
        applyChildTheme(themeIdFor(parsedUser)); // so the loader already has their colour
        try {
          // Fetch Child and Parent data via API to avoid permission issues
          const response = await fetch('/api/child-profile', {
            method: 'POST',
            headers: await childHeaders(parsedUser.id),
            body: JSON.stringify({ parentUid: parsedUser.parentUid, childId: parsedUser.id })
          });

          if (response.ok) {
            const { parentData, childData } = await response.json();

            // To be compatible with old code, format the dates if they are Firebase Timestamps in JSON
            const parseDate = (dateObj) => {
              if (!dateObj) return null;
              if (dateObj._seconds) return new Date(dateObj._seconds * 1000); // Admin SDK Timestamp format
              return new Date(dateObj); // ISO string
            };

            const freshData = { id: parsedUser.id, ...childData, parentUid: parsedUser.parentUid };
            // The parent's learning settings. A child's device can't read them itself.
            if (parentData.learningLanguage) freshData.learningLanguage = parentData.learningLanguage;
            if (parentData.learningSubjects?.length) freshData.learningSubjects = parentData.learningSubjects;

            // Subscription check - align with new planType logic
            let isSubActive = false;

            // Hand-picked pilot families (super-admin "Pilot Program") get
            // full access regardless of billing status — this is the only
            // override that skips the plan checks below entirely.
            if (parentData.pilotAccess || hasGiftAccess(parentData)) {
              isSubActive = true;
            } else if (parentData.planType === 'paid') {
              // Paid plan is active if status is active or trialing
              const status = parentData.subscription?.status || parentData.subscriptionStatus;
              isSubActive = status === 'active' || status === 'trialing';
            } else if (parentData.planType === 'free_trial') {
              // Free trial is active if trialEndDate is in the future
              const trialEndDate = parseDate(parentData.trialEndDate);
              isSubActive = trialEndDate && trialEndDate > new Date();
            } else if (parentData.subscription) {
              // Legacy fallback
              const status = parentData.subscription.status;
              isSubActive = status === 'active' || status === 'trialing';
            } else {
              // Final fallback for older accounts without planType
              const createdAt = parseDate(parentData.createdAt);
              const baseDate = createdAt || new Date();
              const trialEnd = new Date(baseDate);
              trialEnd.setMonth(trialEnd.getMonth() + 1); // Standard 1 month trial
              isSubActive = trialEnd > new Date();
            }

            // Ensure gradeId matches db.json format
            if (freshData.grade) {
              if (freshData.grade.toString().toLowerCase() === 'preschool') {
                // Preschool is "grade-0" — every other gradeId is "grade-N" and gets
                // parsed with parseInt(...).replace(/\D/g, ''), so it has to stay in
                // that numeric family rather than becoming the odd-one-out "preschool".
                freshData.gradeId = 'grade-0';
              } else {
                const gradeNum = parseInt(freshData.grade.toString().replace('Grade ', ''), 10);
                if (!isNaN(gradeNum)) {
                  freshData.gradeId = `grade-${gradeNum}`;
                } else {
                  freshData.gradeId = freshData.grade.toLowerCase().replace(' ', '-');
                }
              }
            }

            // AI Tutor Pack is a separate $25/month add-on, independent of the
            // main plan — a family on Premium or Free Trial still needs this
            // to be active to see the AI Tutor Assistant unlocked. Pilot
            // families get it too, so they can test the full experience.
            const aiTutorStatus = parentData.aiTutorPack?.status;
            const isAiTutorActive = !!parentData.pilotAccess || !!parentData.aiTutorPack?.active || aiTutorStatus === 'active' || aiTutorStatus === 'trialing';

            // Before any page reads progress from this device.
            await syncProgress(freshData).catch((err) => console.error('Could not load saved progress', err));

            setChildUser({ ...freshData, isSubscriptionActive: isSubActive, isAiTutorPackActive: isAiTutorActive });

            // Re-set storage items
            const storageData = { ...freshData, isSubscriptionActive: isSubActive, isAiTutorPackActive: isAiTutorActive };
            if (localStorage.getItem("childUser")) {
              localStorage.setItem("childUser", JSON.stringify(storageData));
            } else {
              sessionStorage.setItem("childUser", JSON.stringify(storageData));
            }
          } else if (response.status >= 500) {
            const body = await response.json().catch(() => ({}));
            setProblem(body.error && body.error !== 'Internal Server Error' ? body.error : 'Our server had a problem. Please try again.');
          } else {
            localStorage.removeItem("childUser");
            sessionStorage.removeItem("childUser");
            let reason = null;
            try {
              const body = await response.json();
              if (body.code === "PARENT_EMAIL_NOT_VERIFIED") reason = "email_not_verified";
            } catch {
              // no JSON body — fall through to a plain redirect
            }
            router.push(reason ? `/child-login?reason=${reason}` : "/child-login");
          }
        } catch (error) {
          console.error("Error fetching child/parent data for provider:", error);
          setProblem("We couldn't reach the server. Check your connection and try again.");
        }
      } else {
        router.push("/child-login");
      }
      setLoading(false);
    };

    checkChildSession();
  }, [router, db]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--child-background)] flex items-center justify-center p-8">
        <div className="w-full max-w-4xl">
          <SkeletonLoader variant="page" />
        </div>
      </div>
    );
  }

  if (problem) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-2xl font-black text-slate-800">We couldn&apos;t open your learning zone</h1>
        <p role="alert" className="max-w-md font-semibold text-slate-600">{problem}</p>
        <button type="button" onClick={() => window.location.reload()} className="rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700">Try again</button>
      </div>
    );
  }

  if (!childUser) {
    return null; // Redirecting is handled by useEffect
  }

  const value = { childUser, setChildUser };

  return (
    <ChildContext.Provider value={value}>
      {children}
    </ChildContext.Provider>
  );
}
