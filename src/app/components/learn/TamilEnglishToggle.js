'use client';
import React from 'react';
import { WpLanguage, WpSpinner } from '@/app/components/ui/glyphs';

// The button names the language it switches to.
export default function TamilEnglishToggle({ english, onChange, translation }) {
  const { loading, failed, retry } = translation;
  const showing = english && !failed;
  return (
    <button
      type="button"
      onClick={() => (failed ? retry() : onChange(!english))}
      disabled={loading}
      className="shrink-0 inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-white border-2 border-orange-200 text-orange-700 font-black text-sm disabled:opacity-60"
    >
      {loading ? <WpSpinner className="animate-spin" /> : <WpLanguage />}
      {loading ? 'Translating…' : showing ? 'தமிழ்' : 'English'}
    </button>
  );
}
