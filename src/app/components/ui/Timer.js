"use client";

import React, { useState, useEffect } from 'react';
import { WpClock } from '@/app/components/ui/glyphs';

const Timer = ({ initialTime, onTimeUp }) => {
  const [time, setTime] = useState(initialTime);

  useEffect(() => {
    if (time > 0) {
      const timerId = setInterval(() => {
        setTime(prevTime => prevTime - 1);
      }, 1000);
      return () => clearInterval(timerId);
    } else {
      onTimeUp();
    }
  }, [time, onTimeUp]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="flex items-center text-2xl font-bold text-gray-700">
      <WpClock className="mr-2 inline-block" />
      <span>{formatTime(time)}</span>
    </div>
  );
};

export default Timer;
