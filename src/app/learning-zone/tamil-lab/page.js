"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { TamilIcon } from '@/app/components/ui/SubjectIcon';
import { ScrollArt } from '@/app/components/ui/icons';
import { useChild } from '../../providers/ChildProvider';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import MinimalBackButton from '../../components/child/MinimalBackButton';
import TileBuilder from '../../components/buildLab/TileBuilder';
import tamilLevels from '../../components/buildLab/tamilLevels';

export default function TamilLabPage() {
  const { childUser } = useChild();
  const router = useRouter();

  useEffect(() => {
    if (!childUser && !sessionStorage.getItem('childUser')) {
      router.push('/child-login');
    }
  }, [childUser, router]);

  if (!childUser) return <SkeletonLoader />;

  return (
    <div className="flex flex-col p-2 sm:p-4 relative font-sans">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-16 left-[8%] text-emerald-100 opacity-60 text-7xl rotate-[-10deg] font-black">அ</div>
        <div className="absolute bottom-16 right-[9%] opacity-20 text-7xl rotate-12"><ScrollArt /></div>
      </div>
      <MinimalBackButton />
      <div className="px-4 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider mb-4">
            <TamilIcon /> Build Lab
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-700 drop-shadow-sm">
            Tap Words, Build Tamil Sentences!
          </h1>
          <p className="text-slate-500 font-medium mt-3 max-w-xl mx-auto">
            Read the English clue, then tap the Tamil words in the right order.
          </p>
        </motion.div>

        <TileBuilder levels={tamilLevels} accent="emerald" promptLabel="இதை உருவாக்குங்கள்" tileDir="ltr" />
      </div>
    </div>
  );
}
