'use client';

import React, { useEffect, useState } from 'react';

const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#fd79a8', '#a29bfe'];

interface BalloonProps {
  onComplete: () => void;
}

export default function Balloon({ onComplete }: BalloonProps) {
  const [position] = useState(Math.random() * 100);
  const [color] = useState(colors[Math.floor(Math.random() * colors.length)]);
  const [size] = useState(60 + Math.random() * 60);
  const [duration] = useState(3 + Math.random() * 2);
  const [delay] = useState(Math.random() * 0.5);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, (duration + delay) * 1000);
    return () => clearTimeout(timer);
  }, [duration, delay, onComplete]);

  return (
    <div
      className="balloon"
      style={{
        left: `${position}%`,
        backgroundColor: color,
        width: `${size}px`,
        height: `${size * 1.25}px`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}
