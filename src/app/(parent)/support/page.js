"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/firebase/config";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaArrowRight } from "react-icons/fa";
import { EnvelopeArt, QuestionArt, TicketArt } from '@/app/components/ui/icons';
import { DashboardSkeleton } from "@/app/components/ui/SkeletonLoader";
import SupportCenter from "@/app/components/support/SupportCenter";
import { useT } from '@/app/i18n';
import { msg } from '@/app/i18n/msg';

const QUICK_HELP = [
  {
    question: msg("How do I add or remove a learner profile?"),
    answer: msg("From your Parent Dashboard, click \"Add Child\" to create a new learner profile, or open a child's card to edit their details or remove them."),
  },
  {
    question: msg("What's the difference between Free and Premium?"),
    answer: msg("Free includes the first two Missions of every subject. Premium unlocks every level, advanced analytics, and deeper student insights."),
  },
  {
    question: msg("My child forgot their login — what do I do?"),
    answer: msg("Open the child's card on your dashboard to see or reset their username and password, or share the permanent login link shown there."),
  },
  {
    question: msg("How do I control which levels my child can access?"),
    answer: msg("In a child's settings, toggle \"Finish to Unlock\" to require levels be completed in order, or switch to \"Free Access\" to let them play any level."),
  },
];

const CONTACT_CHANNELS = [
  {
    icon: <EnvelopeArt />,
    color: "bg-blue-50 text-blue-600",
    label: msg("Email Us"),
    value: "support@wonderpupil.com",
    href: "mailto:support@wonderpupil.com",
    desc: msg("We typically reply within one business day."),
  },
];

export default function SupportPage() {
  const tr = useT();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) { router.push("/login"); return; }
      setUser(u);
      setName(u.displayName || "");

      try {
        const snap = await getDoc(doc(db, "users", u.uid));
        if (snap.exists()) {
          const d = snap.data();
          const fullName = [d.firstName, d.lastName].filter(Boolean).join(" ");
          if (fullName) setName(fullName);
        }
      } catch (err) {
        console.error("Error loading profile:", err);
      }

      setLoading(false);
    });
    return () => unsub();
  }, [router]);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 md:py-14">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl flex-shrink-0">
          <TicketArt />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">{tr("Support")}</h1>
          <p className="text-slate-500 font-medium text-sm">{tr("Find a quick answer below, or write to us below. Replies show here and arrive by email.")}</p>
        </div>
      </div>

      {/* Quick help — a chance to self-serve before opening a ticket */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest">{tr("Quick Help")}</h2>
          <Link href="/help" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
            {tr("See all FAQs")}{' '}<FaArrowRight size={10} />
          </Link>
        </div>
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm divide-y divide-slate-100">
          {QUICK_HELP.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-4 hover:bg-slate-50/80 transition-colors rounded-[2rem]"
                >
                  <span className="flex items-center gap-3 font-bold text-slate-700 text-sm">
                    <QuestionArt className="text-blue-400 flex-shrink-0" /> {tr(faq.question)}
                  </span>
                  <FaChevronDown className={`text-slate-400 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} size={12} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 pl-12 text-slate-500 text-sm font-medium leading-relaxed">{tr(faq.answer)}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      <SupportCenter defaultName={name} />

      {/* Other ways to reach us */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CONTACT_CHANNELS.map((channel) => (
          <a
            key={tr(channel.label)}
            href={channel.href}
            className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all"
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${channel.color}`}>
              {channel.icon}
            </div>
            <div>
              <p className="font-black text-slate-700 text-sm">{tr(channel.label)}</p>
              <p className="text-slate-500 text-sm font-bold">{channel.value}</p>
              <p className="text-slate-400 text-xs font-medium mt-0.5">{tr(channel.desc)}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
