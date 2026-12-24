"use client";

import { ChildProvider, useChild } from "../providers/ChildProvider";
import ChildLearningZoneHeader from "../components/child/ChildLearningZoneHeader";
import BottomNav from "../components/child/BottomNav";
import { ChildThemeProvider } from "../providers/ChildThemeProvider";
import { themeIdFor } from "../utils/kidProfile";
import { LanguageProvider } from "../providers/LanguageProvider";
import LearningGate from "../components/child/LearningGate";
import GuideHand from "../components/learn/GuideHand";

function LearningZoneCore({ children }) {
    const { childUser } = useChild(); // Now gets user from context

    if (!childUser) {
        return null; // Or a loading spinner, as the provider handles the main loading state
    }

    return (
        <ChildThemeProvider childThemeId={themeIdFor(childUser)}>
            <div className="flex flex-col min-h-screen bg-[var(--child-background)] relative overflow-hidden font-sans">
                <div className="relative z-10 flex flex-col min-h-screen w-full">
                  <ChildLearningZoneHeader />
                  <main className="flex-grow px-2 pt-2 sm:px-4 sm:pt-4 md:px-6 md:pt-6 pb-[calc(7rem+env(safe-area-inset-bottom))]">
                      <LearningGate>{children}</LearningGate>
                  </main>
                  <BottomNav />
                </div>
                <GuideHand childUser={childUser} />
            </div>
        </ChildThemeProvider>
    );
}

export default function LearningZoneLayout({ children }) {
    return (
        <ChildProvider>
            <LanguageProvider>
                <LearningZoneCore>{children}</LearningZoneCore>
            </LanguageProvider>
        </ChildProvider>
    );
}
