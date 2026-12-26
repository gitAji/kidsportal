"use client";
import React from 'react';
import Image from 'next/image';
import { WpUserCircle, WpPaw, WpRocket, WpCar, WpTree, WpSmile } from '@/app/components/ui/glyphs';

const avatarIcons = {
  paw: <WpPaw />,
  rocket: <WpRocket />,
  car: <WpCar />,
  tree: <WpTree />,
  smile: <WpSmile />,
  default: <WpUserCircle />,
};

const CustomAvatar = ({ child, size, className = 'bg-gray-200' }) => {
  if (child.photoURL) {
    return <Image src={child.photoURL} alt={child.name} width={64} height={64} className="rounded-full object-cover" />;
  }

  const Icon = avatarIcons[child.avatar] || avatarIcons.default;
  return <div className={`w-16 h-16 rounded-full flex items-center justify-center ${className} ${size}`}>{Icon}</div>;
};

export default CustomAvatar;