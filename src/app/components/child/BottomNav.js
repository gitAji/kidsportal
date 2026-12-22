"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaHome, FaCompass, FaGamepad, FaUserCircle, FaEnvelope } from 'react-icons/fa';
import { useChild } from '../../providers/ChildProvider';
import { postJson } from '../../utils/apiClient';

const TABS = [
  { href: '/learning-zone', icon: FaHome, label: 'Home', match: (path) => path === '/learning-zone' },
  { href: '/learning-zone/subjects', icon: FaCompass, label: 'Subjects', match: (path) => path.startsWith('/learning-zone/subjects') },
  { href: '/learning-zone/games', icon: FaGamepad, label: 'Games', match: (path) => path.startsWith('/learning-zone/games') || path.startsWith('/learning-zone/daily-challenge') },
  { href: '/learning-zone/messages', icon: FaEnvelope, label: 'Messages', match: (path) => path.startsWith('/learning-zone/messages') },
  { href: '/learning-zone/dashboard', icon: FaUserCircle, label: 'Profile', match: (path) => path.startsWith('/learning-zone/dashboard') },
];

// A persistent bottom tab bar — every reference kids'-app design we're
// drawing from (and basically every mobile learning app) keeps navigation
// here instead of behind a single floating avatar menu, so a kid can jump
// straight to Subjects/Games/Profile from anywhere without first finding
// the profile icon and opening a dropdown.
export default function BottomNav() {
  const pathname = usePathname();
  const { childUser } = useChild();
  const [unread, setUnread] = useState(0);
  const { id, parentUid } = childUser;

  useEffect(() => {
    const check = () => postJson('/api/messages', { parentUid, childId: id, as: 'child', action: 'unread' }, id)
      .then((data) => setUnread(data.unread))
      .catch(() => setUnread(0));
    check();
    const timer = setInterval(check, 30000);
    return () => clearInterval(timer);
  }, [id, parentUid, pathname]);

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-[300] bg-white/90 backdrop-blur-xl border-t-2 border-slate-100 shadow-[0_-8px_24px_-8px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)]"
      aria-label="Learning zone navigation"
    >
      <div className="max-w-xl mx-auto flex items-stretch justify-around px-2">
        {TABS.map((tab) => {
          const isActive = tab.match(pathname || '');
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex-1 flex flex-col items-center justify-center gap-1 py-2.5 group"
            >
              <motion.div
                animate={{ scale: isActive ? 1.1 : 1, y: isActive ? -2 : 0 }}
                className={`relative w-11 h-11 rounded-2xl flex items-center justify-center text-lg transition-colors ${
                  isActive
                    ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
                    : 'text-slate-400 group-hover:text-slate-500'
                }`}
              >
                <Icon />
                {tab.label === 'Messages' && unread > 0 && !isActive && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center">{unread}</span>
                )}
              </motion.div>
              <span className={`text-[10px] font-black uppercase tracking-wider ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
