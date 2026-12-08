'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface EnergyRing3DProps {
  points: number;
  level: number;
  levelName: string;
  minXp: number;
  maxXp: number;
  streak: number;
  size?: number;
}

export const EnergyRing3D: React.FC<EnergyRing3DProps> = ({
  points,
  level,
  levelName,
  minXp,
  maxXp,
  streak,
  size = 260,
}) => {
  const currentProgress = Math.min(100, Math.max(0, ((points - minXp) / (maxXp - minXp)) * 100));
  const strokeWidth = 14;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (currentProgress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Outer Glowing Energy Field */}
      <div
        className="absolute inset-0 rounded-full animate-pulse-slow"
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, rgba(6,182,212,0.05) 60%, transparent 80%)',
          filter: 'blur(10px)',
        }}
      />

      {/* Orbiting Laser Point */}
      <div
        className="absolute inset-0 animate-spin-slow pointer-events-none"
        style={{ animationDuration: '8s' }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-cyan-400 shadow-[0_0_15px_#06b6d4]" />
      </div>

      {/* SVG Energy Ring Gauge */}
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Track Background */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(16, 185, 129, 0.12)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />

        {/* Outer Tech Tick Marks */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius + 8}
          stroke="rgba(6, 182, 212, 0.25)"
          strokeWidth={2}
          strokeDasharray="4 8"
          fill="transparent"
        />

        {/* Animated Progress Gradient Ring */}
        <defs>
          <linearGradient id="energyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#energyGradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          filter="url(#glow)"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>

      {/* Inner Core Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
        <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full mb-1">
          <span className="text-sm">🌱</span>
          <span className="text-[11px] font-semibold text-emerald-400 font-mono uppercase tracking-wider">
            Level {level}
          </span>
        </div>

        <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white flex items-center justify-center">
          {points.toLocaleString()}
          <span className="text-xs text-emerald-400 font-medium ml-1">XP</span>
        </h3>

        <p className="text-xs text-slate-300 font-medium mt-0.5">{levelName}</p>

        <div className="flex items-center gap-1.5 mt-2 bg-slate-900/80 border border-slate-700/60 px-2.5 py-1 rounded-xl">
          <span className="text-orange-400 text-xs animate-bounce">🔥</span>
          <span className="text-[11px] font-bold text-slate-200">{streak} Day Streak</span>
        </div>

        <p className="text-[10px] text-slate-400 font-mono mt-1.5">
          {Math.round(currentProgress)}% to Level {level + 1}
        </p>
      </div>
    </div>
  );
};
