"use client";
import React from 'react';
import Image from 'next/image';
import { CarArt, PawArt, PersonArt, RocketArt, SmileArt, TreeArt } from '@/app/components/ui/icons';

const avatarIcons = {
  paw: <PawArt />,
  rocket: <RocketArt />,
  car: <CarArt />,
  tree: <TreeArt />,
  smile: <SmileArt />,
  default: <PersonArt />,
};

const CustomAvatar = ({ child, size, className = 'bg-gray-200' }) => {
  if (child.photoURL) {
    return <Image src={child.photoURL} alt={child.name} width={64} height={64} className="rounded-full object-cover" />;
  }

  const Icon = avatarIcons[child.avatar] || avatarIcons.default;
  return <div className={`w-16 h-16 rounded-full flex items-center justify-center ${className} ${size}`}>{Icon}</div>;
};

export default CustomAvatar;