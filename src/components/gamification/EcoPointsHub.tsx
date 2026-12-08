'use client';

import React from 'react';
import { useAppState } from '@/context/AppStateContext';
import { ECO_LEVELS } from '@/lib/mockData';
import { EnergyRing3D } from '../3d/EnergyRing3D';
import {
  Flame,
  Award,
  Sparkles,
  CheckCircle2,
  Lock,
  ArrowRight,
  TrendingUp,
  Zap,
} from 'lucide-react';

export const EcoPointsHub: React.FC = () => {
  const { currentUser, claimDailyStreak, hasClaimedStreakToday } = useAppState();

  const currentLevelObj =
    ECO_LEVELS.find((l) => l.level === currentUser.level) || ECO_LEVELS[0];
  const nextLevelObj =
    ECO_LEVELS.find((l) => l.level === currentUser.level + 1) || ECO_LEVELS[ECO_LEVELS.length - 1];

  const actionPointsGuide = [
    { action: 'Dry/Wet Waste Segregation (सूखा/गीला कचरा)', pts: '+10 XP', icon: '♻️' },
    { action: 'Certified E-Waste Drop-off (Croma/MRF)', pts: '+30 XP', icon: '💻' },
    { action: 'Organic Waste Composting (खाद बनाना)', pts: '+20 XP', icon: '🍃' },
    { action: 'Waste Hotspot GPS Report (कचरा रिपोर्ट)', pts: '+15 XP', icon: '📍' },
    { action: 'Community Mission Completed', pts: '+100 XP', icon: '🏙️' },
    { action: '7-Day Daily Streak Check-in', pts: '+50 XP', icon: '🔥' },
  ];

  return (
    <section id="points" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          <span>Eco Points & Gamification</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Turn Waste Into <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Eco Points</span>
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-300">
          Earn XP points for every properly sorted kilogram, maintain daily check-in streaks, and level up your environmental tier.
        </p>
      </div>

      {/* Prominent 4 KPI Badges */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="glass-panel rounded-3xl p-5 border border-emerald-500/20 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Available Balance</span>
          <p className="text-3xl font-black text-emerald-400 font-mono mt-1">{currentUser.points} <span className="text-sm">XP</span></p>
          <span className="text-[10px] text-emerald-300 font-mono">840 Eco Points</span>
        </div>

        <div className="glass-panel rounded-3xl p-5 border border-emerald-500/20 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Current Level</span>
          <p className="text-2xl font-black text-white mt-1">Level {currentUser.level}</p>
          <span className="text-[11px] text-emerald-400 font-bold">{currentUser.levelName}</span>
        </div>

        <div className="glass-panel rounded-3xl p-5 border border-emerald-500/20 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Active Streak</span>
          <p className="text-3xl font-black text-amber-400 font-mono mt-1">🔥 {currentUser.streak}</p>
          <span className="text-[10px] text-amber-300 font-mono">12-Day Streak</span>
        </div>

        <div className="glass-panel rounded-3xl p-5 border border-emerald-500/20 text-center">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">Verified Drops</span>
          <p className="text-3xl font-black text-cyan-400 font-mono mt-1">♻️ {currentUser.correctDisposalsCount}</p>
          <span className="text-[10px] text-cyan-300 font-mono">42 Correct Disposals</span>
        </div>
      </div>

      {/* Main Grid: 3D Energy Ring + Level Roadmap */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-8">
        {/* Left Column: Energy Ring Card */}
        <div className="lg:col-span-5 glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 flex flex-col items-center justify-center text-center relative overflow-hidden backdrop-blur-xl">
          <div className="text-xs font-mono uppercase text-emerald-400 font-bold mb-2">
            3D Eco Energy Ring
          </div>

          <EnergyRing3D
            points={currentUser.points}
            level={currentUser.level}
            levelName={currentUser.levelName}
            minXp={currentLevelObj.minXp}
            maxXp={nextLevelObj.minXp}
            streak={currentUser.streak}
            size={260}
          />

          {/* Daily Streak Check-in CTA Button */}
          <div className="w-full mt-5 pt-5 border-t border-slate-800">
            <button
              onClick={claimDailyStreak}
              disabled={hasClaimedStreakToday}
              className={`w-full py-3 px-4 rounded-2xl font-black text-xs transition-all flex items-center justify-center gap-2 ${
                hasClaimedStreakToday
                  ? 'bg-slate-900 border border-slate-800 text-slate-400 cursor-default'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-lg shadow-amber-500/25 hover:scale-102'
              }`}
            >
              <Flame className="w-4 h-4 fill-current" />
              <span>
                {hasClaimedStreakToday
                  ? `🔥 Day ${currentUser.streak} Streak Active (Claimed)`
                  : `Claim Daily Streak Bonus (+50 XP)`}
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: 5-Tier Level Progression Path */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4 backdrop-blur-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-400" />
              <span>3D Eco Level Progression Path</span>
            </h3>
            <span className="text-xs font-bold text-emerald-400 font-mono">
              Current: Level {currentUser.level} ({currentUser.levelName})
            </span>
          </div>

          <div className="space-y-2.5">
            {ECO_LEVELS.map((lvl) => {
              const isUnlocked = currentUser.level >= lvl.level;
              const isCurrent = currentUser.level === lvl.level;

              return (
                <div
                  key={lvl.level}
                  className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                    isCurrent
                      ? 'bg-emerald-950/70 border-emerald-500/60 shadow-md ring-1 ring-emerald-500/30'
                      : isUnlocked
                      ? 'bg-slate-900/60 border-slate-800 text-slate-300'
                      : 'bg-slate-950/40 border-slate-900 text-slate-600 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl p-1.5 rounded-xl bg-slate-900 border border-slate-800">{lvl.badgeIcon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-white">
                          Level {lvl.level}: {lvl.name}
                        </h4>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500 text-slate-950">
                            YOU ARE HERE
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                        Requires {lvl.minXp} XP • Perk: {lvl.rewardPerk}
                      </p>
                    </div>
                  </div>

                  {isUnlocked ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Action Points Guide Table */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 backdrop-blur-xl">
        <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>How to Earn Eco Points (पॉइंट्स कैसे कमाएं)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {actionPointsGuide.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3 hover:border-emerald-500/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl p-2 rounded-xl bg-slate-800 border border-slate-700">{item.icon}</span>
                <span className="text-xs font-medium text-slate-200">{item.action}</span>
              </div>
              <span className="font-mono font-black text-sm text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-xl border border-emerald-500/30 shrink-0">
                {item.pts}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
