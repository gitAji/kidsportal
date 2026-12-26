"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { WpHome, WpCompass, WpGamepad, WpUserCircle, WpEnvelope } from '@/app/components/ui/glyphs';
import { useChild } from '../../providers/ChildProvider';
import { postJson } from '../../utils/apiClient';

const TABS = [
  { href: '/learning-zone', icon: WpHome, label: 'Home', match: (path) => path === '/learning-zone' },
  { href: '/learning-zone/subjects', icon: WpCompass, label: 'Subjects', match: (path) => path.startsWith('/learning-zone/subjects') },
  { href: '/learning-zone/games', icon: WpGamepad, label: 'Games', match: (path) => path.startsWith('/learning-zone/games') || path.startsWith('/learning-zone/daily-challenge') },
  { href: '/learning-zone/messages', icon: WpEnvelope, label: 'Messages', match: (path) => path.startsWith('/learning-zone/messages') },
  { href: '/learning-zone/dashboard', icon: WpUserCircle, label: 'Profile', match: (path) => path.startsWith('/learning-zone/dashboard') },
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
      className="fixed bottom-0 left-0 right-0 z-[300] border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]"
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
              aria-current={isActive ? 'page' : undefined}
              className="group flex flex-1 flex-col items-center justify-center gap-0.5 py-2"
            >
              <span className={`relative flex h-8 w-14 items-center justify-center rounded-full text-lg transition-colors ${
                isActive ? 'child-solid text-white' : 'text-slate-500 group-hover:bg-slate-100'
              }`}>
                <Icon />
                {tab.label === 'Messages' && unread > 0 && !isActive && (
                  <span className="absolute -top-1 right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">{unread}</span>
                )}
              </span>
              <span className={`text-xs ${isActive ? 'font-bold child-accent-text' : 'font-semibold text-slate-500'}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
