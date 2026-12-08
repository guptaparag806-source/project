'use client';

import React from 'react';
import { Gauge, Sparkles, TrendingUp, CheckCircle2, Info } from 'lucide-react';

interface EcoScoreMeter3DProps {
  score?: number;
  habitsScore?: number;
  communityScore?: number;
  consistencyScore?: number;
  missionsScore?: number;
}

export const EcoScoreMeter3D: React.FC<EcoScoreMeter3DProps> = ({
  score = 86,
  habitsScore = 92,
  communityScore = 81,
  consistencyScore = 87,
  missionsScore = 84,
}) => {
  const rotationDegrees = -90 + (score / 100) * 180;

  return (
    <div className="glass-panel-glow rounded-3xl p-6 border border-emerald-500/30 text-white relative overflow-hidden backdrop-blur-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Gauge className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-black tracking-tight text-white uppercase font-mono">
            3D Eco Score Index
          </h3>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
          Rank: Top 5%
        </span>
      </div>

      {/* Main Radial Dial Gauge */}
      <div className="flex flex-col items-center justify-center py-3 relative">
        <div className="relative w-52 h-28 overflow-hidden flex items-end justify-center">
          {/* Outer Gauge Track Arch */}
          <div className="w-52 h-52 rounded-full border-[14px] border-slate-800 absolute top-0" />
          {/* Active Emerald Glowing Arch */}
          <div
            className="w-52 h-52 rounded-full border-[14px] border-transparent border-t-emerald-400 border-l-emerald-500 border-r-teal-400 absolute top-0 transition-all duration-1000"
            style={{
              transform: `rotate(${rotationDegrees}deg)`,
            }}
          />
        </div>

        {/* Center Score Display */}
        <div className="text-center -mt-6">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-black font-mono text-white tracking-tight">{score}</span>
            <span className="text-xs font-mono text-slate-400">/100</span>
          </div>
          <span className="text-xs font-bold text-emerald-400 block mt-0.5">Excellent Eco Integrity</span>
        </div>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-slate-800">
        <div className="bg-slate-900/80 p-2.5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-300 font-medium">Sorting Habits</span>
          <span className="font-mono font-bold text-xs text-emerald-400">{habitsScore}%</span>
        </div>

        <div className="bg-slate-900/80 p-2.5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-300 font-medium">Consistency</span>
          <span className="font-mono font-bold text-xs text-amber-400">{consistencyScore}%</span>
        </div>

        <div className="bg-slate-900/80 p-2.5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-300 font-medium">Community</span>
          <span className="font-mono font-bold text-xs text-cyan-400">{communityScore}%</span>
        </div>

        <div className="bg-slate-900/80 p-2.5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-300 font-medium">Missions Done</span>
          <span className="font-mono font-bold text-xs text-purple-400">{missionsScore}%</span>
        </div>
      </div>
    </div>
  );
};
