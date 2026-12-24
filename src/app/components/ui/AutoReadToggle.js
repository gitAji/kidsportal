'use client';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

/** The speaker button in a lesson or question header. */
export default function AutoReadToggle({ auto, allowed, toggle }) {
  if (!allowed) return null;
  return (
    <button type="button" onClick={toggle} aria-pressed={auto} aria-label={auto ? 'Turn auto-read off' : 'Turn auto-read on'} className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400">
      {auto ? <FaVolumeUp size={20} /> : <FaVolumeMute size={20} />}
    </button>
  );
}
