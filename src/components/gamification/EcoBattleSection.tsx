'use client';

import React from 'react';
import { useAppState } from '@/context/AppStateContext';
import { EcoBattleTowers3D } from '../3d/EcoBattleTowers3D';
import { Trophy, Swords, Users, Shield, ArrowRight, Zap, Check } from 'lucide-react';

export const EcoBattleSection: React.FC = () => {
  const { ecoBattles, userTeamId, joinEcoBattleTeam } = useAppState();

  const teamVikrant = ecoBattles.find((t) => t.id === 'team-vikrant') || ecoBattles[0];
  const teamABC = ecoBattles.find((t) => t.id === 'team-abc') || ecoBattles[1];

  const totalPoints = teamVikrant.points + teamABC.points;
  const vikrantPercent = Math.round((teamVikrant.points / totalPoints) * 100);
  const abcPercent = 100 - vikrantPercent;

  const totalKg = Number(((teamVikrant.kgCollected || 347.5) + (teamABC.kgCollected || 318.2)).toFixed(1));

  return (
    <section id="battle" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
          <Swords className="w-3.5 h-3.5 text-emerald-400" />
          <span>Inter-Campus 3D Eco Battle</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          3D Energy <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Towers Battle</span>
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          Institutions compete head-to-head. Every kilogram of segregated waste verified on campus raises your institution&apos;s 3D Energy Tower in real-time.
        </p>
      </div>

      {/* 3D Battle Arena Card */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 relative overflow-hidden backdrop-blur-xl">
        {/* Top Battle Header: Team A vs Team B */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-6 border-b border-slate-800">
          {/* Team Vikrant Card */}
          <div className="md:col-span-5 bg-emerald-950/60 rounded-2xl p-5 border border-emerald-500/40 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-900/80 border border-emerald-500/50 flex items-center justify-center text-2xl shadow-md">
                {teamVikrant.logo}
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">#1 Leading Campus</span>
                <h3 className="text-base font-bold text-white">{teamVikrant.name}</h3>
                <p className="text-xs text-slate-300 font-mono">{teamVikrant.membersCount} student contributors</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-black text-emerald-400 font-mono">{teamVikrant.points.toLocaleString()}</p>
              <span className="text-[10px] font-mono text-emerald-300 font-bold">XP</span>
            </div>
          </div>

          {/* VS Center Badge */}
          <div className="md:col-span-2 flex flex-col items-center justify-center">
            <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-500 text-slate-950 flex items-center justify-center text-xs font-black shadow-lg shadow-emerald-500/30">
              VS
            </div>
            <span className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-wider">Campus Clash</span>
          </div>

          {/* Team ABC Card */}
          <div className="md:col-span-5 bg-cyan-950/60 rounded-2xl p-5 border border-cyan-500/40 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-cyan-900/80 border border-cyan-500/50 flex items-center justify-center text-2xl shadow-md">
                {teamABC.logo}
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-cyan-400 font-bold">#2 Challenger</span>
                <h3 className="text-base font-bold text-white">{teamABC.name}</h3>
                <p className="text-xs text-slate-300 font-mono">{teamABC.membersCount} student contributors</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-black text-cyan-400 font-mono">{teamABC.points.toLocaleString()}</p>
              <span className="text-[10px] font-mono text-cyan-300 font-bold">XP</span>
            </div>
          </div>
        </div>

        {/* 3D Battle Arena Viewport */}
        <div className="my-6">
          <EcoBattleTowers3D
            teamA={teamVikrant}
            teamB={teamABC}
          />
        </div>

        {/* Battle Live Metrics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-center">
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <p className="text-[10px] font-mono uppercase text-slate-400">Total Waste Collected</p>
            <p className="text-xl font-black text-white font-mono mt-0.5">347 kg</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <p className="text-[10px] font-mono uppercase text-slate-400">Challenge Progress</p>
            <p className="text-xl font-black text-emerald-400 font-mono mt-0.5">69% Completed</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-center">
            <button
              onClick={() => joinEcoBattleTeam('team-vikrant')}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-md shadow-emerald-500/25 transition-all hover:scale-102 flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              <span>Join Eco Battle</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
