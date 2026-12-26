"use client";
// A pointing hand that shows young learners what to tap. Anything that is "the
// next thing" carries data-guide="<unique name>" and is pointed at during a
// child's first lessons. data-guide-start="<unique name>" marks the first move of
// a kind of game, which is shown however far they are, as a game can turn up
// late. data-guide-delay holds the hand back while the child looks first.
import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WpHandPointDown, WpHandPointUp } from '@/app/components/ui/glyphs';
import { loadStats } from '../../utils/achievements';

const LESSONS_WITH_HELP = 2;
const OLDEST_GRADE = 2;
const SIZE = 52;

export default function GuideHand({ childUser }) {
  const [spot, setSpot] = useState(null);
  const seen = useRef({});
  const still = useReducedMotion();
  const childId = childUser?.uid || childUser?.id;
  const young = parseInt(String(childUser?.gradeId || '').replace(/\D/g, ''), 10) <= OLDEST_GRADE;

  useEffect(() => {
    if (!young || !childId) return;
    const look = () => {
      const learning = (loadStats(childId).lessonsCompleted || 0) < LESSONS_WITH_HELP;
      const first = '[data-guide-start]:not(:disabled)';
      const target = document.querySelector(learning ? `${first}, [data-guide]:not(:disabled)` : first);
      if (!target) return setSpot(null);
      const name = target.getAttribute('data-guide-start') || target.getAttribute('data-guide');
      if (seen.current.name !== name) seen.current = { name, since: Date.now(), scrolled: false };
      if (Date.now() - seen.current.since < Number(target.getAttribute('data-guide-delay') || 600)) return setSpot(null);

      const box = target.getBoundingClientRect();
      const x = box.left + box.width / 2;
      // Not on screen, or something is over it.
      if (!target.contains(document.elementFromPoint(x, box.top + box.height / 2))) {
        if (!seen.current.scrolled) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
        seen.current.scrolled = true;
        return setSpot(null);
      }
      // Near the bottom edge the hand comes from above, so that it stays visible.
      const down = box.top + box.height * 0.65 + SIZE > window.innerHeight;
      const next = { x: Math.round(x), y: Math.round(box.top + box.height * (down ? 0.35 : 0.65)), down };
      setSpot(old => (old && old.x === next.x && old.y === next.y && old.down === next.down ? old : next));
    };
    const timer = setInterval(look, 200);
    return () => { clearInterval(timer); setSpot(null); };
  }, [young, childId]);

  if (!spot) return null;
  const Hand = spot.down ? WpHandPointDown : WpHandPointUp;
  return (
    <motion.div
      aria-hidden="true"
      data-testid="guide-hand"
      className="fixed z-[800] pointer-events-none"
      // Puts the tip of the index finger on the spot: it is a little off the middle
      // of the drawing, and just inside its top (or bottom, for the hand from above).
      style={{ left: spot.x - SIZE * (spot.down ? 0.55 : 0.45), top: spot.y - SIZE * (spot.down ? 0.89 : 0.11) }}
      animate={still ? undefined : { y: spot.down ? [-12, 0, -12] : [12, 0, 12] }}
      transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
    >
      <Hand size={SIZE} className="text-amber-300 drop-shadow-[0_3px_6px_rgba(0,0,0,0.35)]" style={{ '--soft': 1, stroke: '#78350f', strokeWidth: 1.2, overflow: 'visible' }} />
    </motion.div>
  );
}
