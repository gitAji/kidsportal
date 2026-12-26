"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LeafArt } from '@/app/components/ui/icons';
import { ScienceIcon } from '@/app/components/ui/SubjectIcon';
import { useChild } from '../../providers/ChildProvider';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import MinimalBackButton from '../../components/child/MinimalBackButton';
import SortBuilder from '../../components/buildLab/SortBuilder';
import scienceLevels from '../../components/buildLab/scienceLevels';

export default function ScienceLabPage() {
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
        <div className="absolute top-16 right-[8%] opacity-20 text-7xl rotate-12"><ScienceIcon /></div>
        <div className="absolute bottom-16 left-[9%] opacity-20 text-7xl rotate-[-10deg]"><LeafArt /></div>
      </div>
      <MinimalBackButton />
      <div className="px-4 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider mb-4">
            <LeafArt /> Build Lab
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-700 drop-shadow-sm">
            Sort Creatures, Build Habitats!
          </h1>
          <p className="text-slate-500 font-medium mt-3 max-w-xl mx-auto">
            Tap a creature, then tap the habitat where it really lives.
          </p>
        </motion.div>

        <SortBuilder levels={scienceLevels} accent="amber" />
      </div>
    </div>
  );
}
