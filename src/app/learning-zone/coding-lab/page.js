"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CodingIcon } from '@/app/components/ui/SubjectIcon';
import { RobotArt } from '@/app/components/ui/icons';
import { useChild } from '../../providers/ChildProvider';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import MinimalBackButton from '../../components/child/MinimalBackButton';
import CodingLab from '../../components/codingLab/CodingLab';

export default function CodingLabPage() {
  const { childUser } = useChild();
  const router = useRouter();

  useEffect(() => {
    if (!childUser && !sessionStorage.getItem('childUser')) {
      router.push('/child-login');
    }
  }, [childUser, router]);

  // Same screen-time gate as the subject/level pages: checked once on entry,
  // never mid-program, so a limit hit doesn't interrupt a maze in progress.
  if (!childUser) return <SkeletonLoader />;

  return (
    <div className="flex flex-col p-2 sm:p-4 relative font-sans">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-16 right-[8%] opacity-20 text-7xl rotate-12"><RobotArt /></div>
        <div className="absolute bottom-16 left-[9%] text-violet-100 opacity-60 text-7xl rotate-[-10deg] font-black">{'{ }'}</div>
      </div>
      <MinimalBackButton />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10 relative z-10"
      >
        <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-5 py-2 rounded-full text-sm font-black uppercase tracking-wider mb-4">
          <CodingIcon /> Build Lab
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-700 drop-shadow-sm">
          Snap Blocks, Build Things!
        </h1>
        <p className="text-slate-500 font-medium mt-3 max-w-xl mx-auto">
          Drag blocks together to guide a robot through a maze, recreate patterns, or draw whatever you like.
        </p>
      </motion.div>

      <CodingLab />
    </div>
  );
}
