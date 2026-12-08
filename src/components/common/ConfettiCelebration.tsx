'use client';

import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useAppState } from '@/context/AppStateContext';

export const ConfettiCelebration: React.FC = () => {
  const { confettiTrigger } = useAppState();

  useEffect(() => {
    if (confettiTrigger > 0) {
      // Trigger dual side cannons
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8, x: 0.2 },
        colors: ['#10b981', '#06b6d4', '#84cc16', '#ffffff'],
      });

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8, x: 0.8 },
        colors: ['#10b981', '#06b6d4', '#84cc16', '#ffffff'],
      });
    }
  }, [confettiTrigger]);

  return null;
};
