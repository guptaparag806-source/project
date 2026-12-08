'use client';

import React from 'react';
import { useAppState } from '@/context/AppStateContext';
import { Compass, Users, Sparkles, Clock, Target, CheckCircle2, ArrowRight } from 'lucide-react';

export const CommunityMissions: React.FC = () => {
  const { missions, joinMission } = useAppState();

  const mainMission = missions[0];
  const progressPercent = Math.min(100, Math.round((mainMission.currentKg / mainMission.targetKg) * 100));

  return (
    <section id="missions" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
          <Compass className="w-3.5 h-3.5 text-emerald-400" />
          <span>Collective City Action</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Community <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Swachh Missions</span>
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Unite with fellow citizens to hit collective city diversion targets. Complete missions before the deadline for bonus XP.
        </p>
      </div>

      {/* Flagship Mission Card */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 relative overflow-hidden mb-8 backdrop-blur-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Mission Details */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                Flagship Quest: Clean City Challenge
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900 text-slate-300 border border-slate-800 flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-400" />
                {mainMission.daysRemaining} days left
              </span>
            </div>

            <h3 className="text-2xl font-black text-white">{mainMission.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{mainMission.tagline}</p>

            {/* Target Breakdown Grid */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-slate-900/80 rounded-2xl p-3.5 border border-slate-800">
                <p className="text-[10px] font-mono uppercase text-slate-400">Current Progress</p>
                <p className="text-xl font-black text-emerald-400 font-mono mt-0.5">{mainMission.currentKg} kg</p>
              </div>
              <div className="bg-slate-900/80 rounded-2xl p-3.5 border border-slate-800">
                <p className="text-[10px] font-mono uppercase text-slate-400">Goal Target</p>
                <p className="text-xl font-black text-white font-mono mt-0.5">{mainMission.targetKg} kg</p>
              </div>
              <div className="bg-slate-900/80 rounded-2xl p-3.5 border border-slate-800">
                <p className="text-[10px] font-mono uppercase text-slate-400">Reward</p>
                <p className="text-xl font-black text-amber-400 font-mono mt-0.5">+{mainMission.rewardPoints} XP</p>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => joinMission(mainMission.id)}
                className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 ${
                  mainMission.isJoined
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black shadow-lg shadow-emerald-500/25'
                }`}
              >
                {mainMission.isJoined ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Joined Mission Quest</span>
                  </>
                ) : (
                  <>
                    <span>Join Mission Quest</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <span className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                {mainMission.participantsCount} participants
              </span>
            </div>
          </div>

          {/* Right Column: 3D Circular Progress Dial */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-slate-900/80 rounded-2xl border border-slate-800">
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg width="176" height="176" className="transform -rotate-90">
                <circle
                  cx="88"
                  cy="88"
                  r="64"
                  stroke="#1e293b"
                  strokeWidth="12"
                  fill="transparent"
                />
                <circle
                  cx="88"
                  cy="88"
                  r="64"
                  stroke="#10b981"
                  strokeWidth="12"
                  fill="transparent"
                  strokeDasharray={402}
                  strokeDashoffset={402 - (402 * progressPercent) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black font-mono text-white tracking-tight">
                  {progressPercent}%
                </span>
                <span className="text-[10px] uppercase font-mono text-slate-400 font-bold mt-0.5">
                  Completed
                </span>
              </div>
            </div>

            <p className="text-xs font-mono text-slate-400 mt-3 text-center">
              {mainMission.currentKg} kg collected of {mainMission.targetKg} kg goal
            </p>
          </div>
        </div>
      </div>

      {/* Additional Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {missions.slice(1).map((m) => {
          const mPercent = Math.min(100, Math.round((m.currentKg / m.targetKg) * 100));

          return (
            <div
              key={m.id}
              className="eco-card rounded-3xl p-6 border border-slate-800 flex flex-col justify-between space-y-4 hover:border-emerald-500/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-2xl p-2 rounded-xl bg-slate-900 border border-slate-800">{m.icon}</span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-950/80 text-amber-300 border border-amber-500/30">
                    +{m.rewardPoints} XP
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white">{m.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{m.tagline}</p>
                </div>

                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Progress: <strong className="text-white">{m.currentKg} kg</strong></span>
                    <span className="font-bold text-emerald-400">{mPercent}%</span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-1000"
                      style={{ width: `${mPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-emerald-400" />
                  {m.participantsCount} participants
                </span>

                <button
                  onClick={() => joinMission(m.id)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    m.isJoined
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black shadow-xs'
                  }`}
                >
                  {m.isJoined ? 'Joined' : 'Join Quest'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
