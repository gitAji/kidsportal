"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { MathIcon } from '@/app/components/ui/SubjectIcon';
import { ShapesArt } from '@/app/components/ui/icons';
import { useChild } from '../../providers/ChildProvider';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import MinimalBackButton from '../../components/child/MinimalBackButton';
import TileBuilder from '../../components/buildLab/TileBuilder';
import mathLevels from '../../components/buildLab/mathLevels';

export default function MathLabPage() {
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
        <div className="absolute top-16 left-[8%] text-sky-100 opacity-60 text-7xl rotate-[-10deg] font-black">123</div>
        <div className="absolute bottom-16 right-[10%] opacity-20 text-7xl rotate-12"><ShapesArt /></div>
      </div>
      <MinimalBackButton />
      <div className="px-4 py-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider mb-4">
            <MathIcon /> Build Lab
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-sky-800 drop-shadow-sm">
            Tap Tiles, Build Equations!
          </h1>
          <p className="text-slate-500 font-medium mt-3 max-w-xl mx-auto">
            Tap numbers and symbols to build an equation that equals the target.
          </p>
        </motion.div>

        <TileBuilder levels={mathLevels} accent="sky" promptLabel="Build an equation" />
      </div>
    </div>
  );
}
