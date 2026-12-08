'use client';

import React from 'react';
import { Flame, Calendar, Sparkles, CheckCircle2, Trophy, Clock } from 'lucide-react';

interface EcoStreakCalendarProps {
  currentStreak?: number;
  longestStreak?: number;
  lastActiveDate?: string;
  onClaimStreak?: () => void;
  hasClaimedToday?: boolean;
}

export const EcoStreakCalendar: React.FC<EcoStreakCalendarProps> = ({
  currentStreak = 12,
  longestStreak = 18,
  lastActiveDate = '2026-08-22',
  onClaimStreak,
  hasClaimedToday = false,
}) => {
  const daysOfWeek = [
    { day: 'Mon', active: true, bonus: '+10 XP' },
    { day: 'Tue', active: true, bonus: '+10 XP' },
    { day: 'Wed', active: true, bonus: '+10 XP' },
    { day: 'Thu', active: true, bonus: '+10 XP' },
    { day: 'Fri', active: true, bonus: '+10 XP' },
    { day: 'Sat', active: true, bonus: '+15 XP' },
    { day: 'Sun', active: hasClaimedToday, bonus: '+50 XP' },
  ];

  return (
    <div className="glass-panel-glow rounded-3xl p-6 border border-emerald-500/30 text-white relative overflow-hidden backdrop-blur-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-amber-400 fill-current" />
          <h3 className="text-sm font-black tracking-tight text-white uppercase font-mono">
            7-Day Flame Streak
          </h3>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-950 text-amber-300 border border-amber-500/30">
          Best: {longestStreak} Days
        </span>
      </div>

      {/* 7-Day Flame Grid */}
      <div className="grid grid-cols-7 gap-2 my-4">
        {daysOfWeek.map((d, idx) => (
          <div
            key={idx}
            className={`p-2.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-between ${
              d.active
                ? 'bg-amber-950/60 border-amber-500/50 shadow-md ring-1 ring-amber-500/20'
                : 'bg-slate-900/60 border-slate-800 text-slate-500'
            }`}
          >
            <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">{d.day}</span>
            <span className="text-xl my-1">{d.active ? '🔥' : '⚪'}</span>
            <span className="text-[9px] font-mono text-amber-400 font-bold">{d.bonus}</span>
          </div>
        ))}
      </div>

      {/* Streak Info Footer & Claim CTA */}
      <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
        <div className="space-y-0.5">
          <p className="font-bold text-white">Current Streak: {currentStreak} Days</p>
          <p className="text-[10px] text-slate-400 font-mono">Log in daily to earn streak multipliers</p>
        </div>

        <button
          onClick={onClaimStreak}
          disabled={hasClaimedToday}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 ${
            hasClaimedToday
              ? 'bg-slate-900 text-slate-500 border border-slate-800 cursor-default'
              : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-md shadow-amber-500/20 hover:scale-105'
          }`}
        >
          <Flame className="w-3.5 h-3.5 fill-current" />
          <span>{hasClaimedToday ? 'Claimed' : 'Claim Daily Bonus'}</span>
        </button>
      </div>
    </div>
  );
};
