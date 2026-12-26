"use client";
import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { GearArt, GridArt, TrophyArt } from '@/app/components/ui/icons';
import SkeletonLoader from "../../components/ui/SkeletonLoader";
import MinimalBackButton from "../../components/child/MinimalBackButton";
import OverviewTabContent from "../../components/child/dashboard/OverviewTabContent";
import RewardsTabContent from "../../components/child/dashboard/RewardsTabContent";
import SettingsTabContent from "../../components/child/dashboard/SettingsTabContent";

const TABS = [
  { id: "overview", label: "Overview", icon: GridArt },
  { id: "rewards", label: "Rewards", icon: TrophyArt },
  { id: "settings", label: "Settings", icon: GearArt },
];

// One consolidated place for everything that used to be separate links in
// the profile dropdown (Rewards, Settings) plus a quick-glance summary —
// so the dropdown itself only ever needs two links: Dashboard and Logout.
function DashboardTabs() {
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState(
    TABS.some((t) => t.id === requestedTab) ? requestedTab : "overview"
  );

  return (
    <div className="flex flex-col p-2 sm:p-4 relative font-sans">
      <MinimalBackButton />

      <div className="max-w-3xl mx-auto px-4 py-8 w-full relative z-10">
        <h1 className="mb-5 text-center font-learn text-2xl font-bold text-slate-900">
          My Dashboard
        </h1>

        <div className="mb-6 flex gap-1 rounded-2xl border border-slate-200 bg-white p-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-bold transition-colors ${
                  isActive
                    ? "child-solid text-white"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Icon className="text-sm" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === "overview" && <OverviewTabContent />}
        {activeTab === "rewards" && <RewardsTabContent />}
        {activeTab === "settings" && <SettingsTabContent />}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center p-8"><SkeletonLoader variant="page" message="Loading your dashboard..." /></div>}>
      <DashboardTabs />
    </Suspense>
  );
}
