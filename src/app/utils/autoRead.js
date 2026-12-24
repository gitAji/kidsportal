'use client';
// One rule for reading aloud by itself, on every lesson and question screen.
// The parent's switch comes first; without one it is on up to Grade 3. A child
// can mute it on their device, but cannot turn it on when the parent said no.
import { useEffect, useState } from 'react';
import { stopNarration } from './narrator';

const keyFor = (child) => `kp_autoread_${child?.id || ''}`;

/** 'grade-3', 'Grade 3', 3 -> 3. Preschool -> 0. */
export const autoReadByDefault = (grade) => (parseInt(String(grade ?? '').replace(/\D/g, ''), 10) || 0) <= 3;

function storedChild() {
  try {
    return JSON.parse(localStorage.getItem('childUser') || sessionStorage.getItem('childUser'));
  } catch {
    return null;
  }
}

const allowedFor = (child) => !!child && child.autoRead !== false;
const autoFor = (child, choice) => allowedFor(child) && (choice ? choice === 'on' : child.autoRead ?? autoReadByDefault(child.gradeId || child.grade));

/** The same answer outside React state, for one-off spoken instructions. */
export function autoReadNow() {
  const child = storedChild();
  return autoFor(child, localStorage.getItem(keyFor(child)));
}

export function useAutoRead(childUser) {
  const [choice, setChoice] = useState(null); // this device: 'on' | 'off'
  const [child, setChild] = useState(null);

  useEffect(() => {
    const current = childUser || storedChild();
    setChoice(localStorage.getItem(keyFor(current)));
    setChild(current);
  }, [childUser]);

  const allowed = allowedFor(child);
  const auto = autoFor(child, choice);

  const toggle = () => {
    const next = auto ? 'off' : 'on';
    if (auto) stopNarration();
    localStorage.setItem(keyFor(child), next);
    setChoice(next);
  };

  return { auto, allowed, toggle };
}
