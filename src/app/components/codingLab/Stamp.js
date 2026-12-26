import React from 'react';
import { WpStar, WpHeart, WpCircle, WpSquare } from '@/app/components/ui/glyphs';

// Explicit class strings (not template-built) so Tailwind's scanner keeps them.
const TEXT_COLOR = {
  red: 'text-red-500',
  blue: 'text-blue-500',
  green: 'text-green-500',
  yellow: 'text-yellow-400',
  purple: 'text-purple-500',
  orange: 'text-orange-500',
};

const ICONS = {
  circle: WpCircle,
  square: WpSquare,
  star: WpStar,
  heart: WpHeart,
};

export default function Stamp({ shape, color, size = 32 }) {
  const Icon = ICONS[shape] || WpCircle;
  const colorClass = TEXT_COLOR[color] || 'text-slate-400';
  return <Icon size={size} className={`${colorClass} drop-shadow-sm`} />;
}
