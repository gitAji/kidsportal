"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { EnglishIcon } from '@/app/components/ui/SubjectIcon';
import { FeatherArt } from '@/app/components/ui/icons';
import { useChild } from '../../providers/ChildProvider';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import MinimalBackButton from '../../components/child/MinimalBackButton';
import TileBuilder from '../../components/buildLab/TileBuilder';
import englishLevels from '../../components/buildLab/englishLevels';

export default function EnglishLabPage() {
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
        <div className="absolute top-16 right-[8%] text-red-100 opacity-60 text-7xl rotate-12 font-black">Aa</div>
        <div className="absolute bottom-16 left-[9%] opacity-20 text-7xl rotate-[-12deg]"><FeatherArt /></div>
      </div>
      <MinimalBackButton />
      <div className="px-4 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider mb-4">
            <EnglishIcon /> Build Lab
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-700 drop-shadow-sm">
            Tap Words, Build Sentences!
          </h1>
          <p className="text-slate-500 font-medium mt-3 max-w-xl mx-auto">
            Read the clue, then tap the words in the right order to build the sentence.
          </p>
        </motion.div>

        <TileBuilder levels={englishLevels} accent="red" promptLabel="Build this sentence" />
      </div>
    </div>
  );
}
