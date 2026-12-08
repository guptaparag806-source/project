'use client';

import React from 'react';
import { useAppState } from '@/context/AppStateContext';
import { calculatePersonalImpact } from '@/lib/impactCalculations';
import {
  Sparkles,
  TreePine,
  Droplets,
  Zap,
  Box,
  Flame,
  ShieldCheck,
  Download,
  Info,
} from 'lucide-react';

export const PersonalImpact: React.FC = () => {
  const { currentUser } = useAppState();
  const impact = calculatePersonalImpact(currentUser.wasteDivertedKg);

  const printCertificate = () => {
    window.print();
  };

  return (
    <section id="impact" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Environmental Ledger</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Personal Eco <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Impact Dashboard</span>
          </h2>
          <p className="mt-2 text-sm text-slate-300 max-w-2xl">
            Real-time environmental savings calculated through standardized Indian CPCB & SBM 2.0 lifecycle factors.
          </p>
        </div>

        <button
          onClick={printCertificate}
          className="px-5 py-2.5 rounded-2xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 hover:border-emerald-500 hover:text-emerald-300 transition-colors flex items-center gap-2 shrink-0 shadow-md backdrop-blur-md"
        >
          <Download className="w-4 h-4 text-emerald-400" />
          <span>Export Eco Certificate</span>
        </button>
      </div>

      {/* Primary Key Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6">
        <div className="glass-panel rounded-3xl p-5 border border-emerald-500/20 text-center">
          <span className="text-2xl mb-1 block">♻️</span>
          <p className="text-2xl font-black text-emerald-400 font-mono">
            {currentUser.wasteDivertedKg} <span className="text-xs font-mono text-slate-400">kg</span>
          </p>
          <p className="text-xs text-slate-400 mt-1 font-mono">Waste Diverted</p>
        </div>

        <div className="glass-panel rounded-3xl p-5 border border-emerald-500/20 text-center">
          <span className="text-2xl mb-1 block">📦</span>
          <p className="text-2xl font-black text-white font-mono">
            {currentUser.correctDisposalsCount}
          </p>
          <p className="text-xs text-slate-400 mt-1 font-mono">Correct Disposals</p>
        </div>

        <div className="glass-panel rounded-3xl p-5 border border-emerald-500/20 text-center">
          <span className="text-2xl mb-1 block">🏆</span>
          <p className="text-2xl font-black text-cyan-400 font-mono">
            {currentUser.points.toLocaleString()}
          </p>
          <p className="text-xs text-slate-400 mt-1 font-mono">Eco Points XP</p>
        </div>

        <div className="glass-panel rounded-3xl p-5 border border-emerald-500/20 text-center">
          <span className="text-2xl mb-1 block">🔥</span>
          <p className="text-2xl font-black text-amber-400 font-mono">
            {currentUser.streak} <span className="text-xs font-mono text-slate-400">days</span>
          </p>
          <p className="text-xs text-slate-400 mt-1 font-mono">Daily Streak</p>
        </div>

        <div className="glass-panel rounded-3xl p-5 border border-emerald-500/20 text-center col-span-2 lg:col-span-1">
          <span className="text-2xl mb-1 block">🌍</span>
          <p className="text-2xl font-black text-emerald-300 font-mono">
            {currentUser.completedMissionsCount}
          </p>
          <p className="text-xs text-slate-400 mt-1 font-mono">Missions Done</p>
        </div>
      </div>

      {/* Scientific Equivalence Dashboard Cards */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 space-y-6 backdrop-blur-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Ecological Equivalence Benchmarks</span>
          </h3>
          <span className="text-xs font-mono text-slate-400 font-bold bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
            CPCB Lifecycle Verified
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#0c1e21]/80 rounded-2xl p-4 border border-emerald-500/25 flex items-start gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
              <TreePine className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-sans font-bold uppercase text-slate-400">Carbon Avoided</p>
              <p className="text-lg font-black text-white font-mono mt-0.5">{impact.totalCo2SavedKg} kg CO2e</p>
              <p className="text-xs text-emerald-300 mt-0.5">🌳 ≈ {impact.treesEquivalent} Aravalli tree sapling absorption</p>
            </div>
          </div>

          <div className="bg-[#0c1e21]/80 rounded-2xl p-4 border border-cyan-500/25 flex items-start gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-sans font-bold uppercase text-slate-400">Water Conserved</p>
              <p className="text-lg font-black text-white font-mono mt-0.5">{impact.waterSavedLiters} Liters</p>
              <p className="text-xs text-cyan-300 mt-0.5">💧 ≈ {Math.round(impact.waterSavedLiters / 15)} domestic buckets saved</p>
            </div>
          </div>

          <div className="bg-[#0c1e21]/80 rounded-2xl p-4 border border-amber-500/25 flex items-start gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-amber-950/80 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-sans font-bold uppercase text-slate-400">Energy Generated</p>
              <p className="text-lg font-black text-white font-mono mt-0.5">{impact.electricitySavedKwh} kWh</p>
              <p className="text-xs text-amber-300 mt-0.5">⚡ ≈ {Math.round(impact.electricitySavedKwh * 80)} smartphone recharges</p>
            </div>
          </div>

          <div className="bg-[#0c1e21]/80 rounded-2xl p-4 border border-purple-500/25 flex items-start gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-500/40 flex items-center justify-center text-purple-400 shrink-0">
              <Box className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-sans font-bold uppercase text-slate-400">Landfill Diverted</p>
              <p className="text-lg font-black text-white font-mono mt-0.5">{impact.landfillSpaceSavedM3} m³ Space</p>
              <p className="text-xs text-purple-300 mt-0.5">✨ 100% clean circular recovery</p>
            </div>
          </div>
        </div>

        {/* Methodology Note */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2.5 font-mono leading-relaxed">
          <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>
            <strong>Methodology Definition:</strong> Environmental savings calculations utilize Central Pollution Control Board (CPCB India) lifecycle emission factors (0.9–14.5 kg CO2e/kg by material stream) assuming regional grid emissions and standard municipal recycling loops.
          </span>
        </div>
      </div>
    </section>
  );
};
