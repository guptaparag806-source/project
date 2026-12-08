'use client';

import React from 'react';
import { AIClassificationResult } from '@/types';
import { WasteObject3D } from '../3d/WasteObject3D';
import {
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Info,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface ScanResultCardProps {
  result: AIClassificationResult;
  onLogDisposal: () => void;
  onReset: () => void;
}

export const ScanResultCard: React.FC<ScanResultCardProps> = ({
  result,
  onLogDisposal,
  onReset,
}) => {
  return (
    <div className="glass-panel-glow rounded-3xl p-6 md:p-8 border border-emerald-500/35 relative overflow-hidden text-slate-100 backdrop-blur-xl">
      {/* Top Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-2xl shadow-md">
            ♻️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                AI Classification Result
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                {result.confidence}% Confidence
              </span>
            </div>
            <h3 className="text-2xl font-black text-white tracking-tight">{result.itemName}</h3>
          </div>
        </div>

        {/* Reward Badge */}
        <div className="flex items-center gap-2 bg-emerald-950/70 border border-emerald-500/40 px-4 py-2 rounded-2xl shadow-md">
          <Sparkles className="w-5 h-5 text-emerald-400 animate-bounce" />
          <div>
            <p className="text-[10px] uppercase font-mono text-emerald-400 font-bold">Earn On Drop-off</p>
            <p className="text-lg font-black text-emerald-300">+{result.pointsEarned} Eco Points</p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6 items-center">
        {/* Left Column: 3D Animated Waste Hologram */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-slate-900/80 rounded-2xl p-6 border border-slate-800 relative">
          <div className="absolute top-3 left-3 text-[10px] font-mono text-slate-400 uppercase">
            3D Hologram Preview
          </div>
          <WasteObject3D category={result.category} size={200} />
          <div className="mt-2 text-center">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
              Stream: {result.categoryName}
            </span>
            <p className="text-xs text-slate-400 mt-1 font-mono">{result.materialComposition}</p>
          </div>
        </div>

        {/* Right Column: Protocols & Actions */}
        <div className="lg:col-span-7 space-y-4">
          {/* Official Waste Bin Destination Banner */}
          <div
            className={`p-4 rounded-2xl border flex items-center justify-between gap-3 shadow-md ${
              result.category === 'organic'
                ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                : result.category === 'plastic' || result.category === 'metal' || result.category === 'glass'
                ? 'bg-sky-950/70 border-sky-500/50 text-sky-200'
                : result.category === 'paper'
                ? 'bg-amber-950/70 border-amber-500/50 text-amber-200'
                : result.category === 'hazardous'
                ? 'bg-rose-950/70 border-rose-500/50 text-rose-200'
                : 'bg-purple-950/70 border-purple-500/50 text-purple-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">
                {result.category === 'organic'
                  ? '🟢'
                  : result.category === 'plastic' || result.category === 'metal' || result.category === 'glass'
                  ? '🔵'
                  : result.category === 'paper'
                  ? '🟡'
                  : result.category === 'hazardous'
                  ? '🔴'
                  : '🟣'}
              </span>
              <div>
                <p className="text-[10px] uppercase font-sans font-bold tracking-wider opacity-80">
                  Designated Destination (डस्टबिन)
                </p>
                <h4 className="text-base font-black tracking-tight">
                  {result.category === 'organic'
                    ? 'Green Bin • गीला कचरा (Compost / Biogas)'
                    : result.category === 'plastic' || result.category === 'metal' || result.category === 'glass'
                    ? 'Blue Bin • सूखा कचरा (Dry Recyclables)'
                    : result.category === 'paper'
                    ? 'Amber Bin • रद्दी व गत्ता (Kabadiwala Paper)'
                    : result.category === 'hazardous'
                    ? 'Red Hazard Bag • घरेलू हानिकारक कचरा'
                    : 'Purple Hub • EPR E-Waste Kiosk (ई-कचरा)'}
                </h4>
              </div>
            </div>

            {result.recyclingSymbol && (
              <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-black/40 border border-white/20 shrink-0">
                {result.recyclingSymbol}
              </span>
            )}
          </div>

          {result.warning && (
            <div className="bg-amber-950/50 border border-amber-500/40 rounded-2xl p-3.5 flex items-start gap-3 text-amber-200 text-xs">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-300">Important Sorting Rule</p>
                <p className="mt-0.5">{result.warning}</p>
              </div>
            </div>
          )}

          {/* Step-by-Step Disposal Instructions */}
          <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold">
                Correct Disposal Procedure (सही तरीका)
              </h4>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed font-medium">
              {result.disposalInstructions}
            </p>
            {/* Human Impact Note */}
            <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2 text-xs text-emerald-300 font-medium">
              <span>💚</span>
              <span><strong>Human Touch:</strong> This step protects our Safai Mitras from infections and keeps city drains flowing freely.</span>
            </div>
          </div>

          {/* Nearest Collection Point Box */}
          <div className="bg-emerald-950/40 rounded-2xl p-4 border border-emerald-500/30 flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-white">{result.nearestCollectionPoint.name}</p>
                <p className="text-[11px] text-slate-400">{result.nearestCollectionPoint.address}</p>
              </div>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-500/40 shrink-0">
              {result.nearestCollectionPoint.distance}
            </span>
          </div>

          {/* Disclaimer */}
          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-sans">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI recommendation compliant with Indian Solid Waste Management (SWM) Rules 2016.</span>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onReset}
          className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          Scan Another Item
        </button>

        <button
          onClick={onLogDisposal}
          className="px-7 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/25 hover:scale-105 transition-all flex items-center gap-2"
        >
          <span>Log Verified Disposal (+{result.pointsEarned} XP)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
