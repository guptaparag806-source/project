'use client';

import React, { useState } from 'react';
import { WASTE_CATEGORIES } from '@/lib/mockData';
import { WasteCategory } from '@/types';
import { WasteObject3D } from '../3d/WasteObject3D';
import { ArrowRight, Sparkles, ShieldAlert, Check, TrendingUp, Info } from 'lucide-react';

export const CategoryGrid3D: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<WasteCategory | null>(null);

  return (
    <section id="categories" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>8 Core Waste Streams</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Master the <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Segregation Streams</span>
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-300">
          Learn how each material is recycled in Indian municipal facilities, from raddi cardboard mills to authorized e-waste recovery centers.
        </p>
      </div>

      {/* 8 Category Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {WASTE_CATEGORIES.map((cat) => {
          const binBadge =
            cat.id === 'organic'
              ? { label: '🟢 Green Bin', color: 'bin-tag-green' }
              : cat.id === 'plastic'
              ? { label: '🔵 Blue Bin', color: 'bin-tag-blue' }
              : cat.id === 'paper'
              ? { label: '🟡 Amber Bin', color: 'bin-tag-amber' }
              : cat.id === 'hazardous'
              ? { label: '🔴 Red Hazard', color: 'bin-tag-red' }
              : cat.id === 'ewaste'
              ? { label: '🟣 E-Waste Kiosk', color: 'bin-tag-purple' }
              : cat.id === 'metal'
              ? { label: '🔩 Scrap Bin', color: 'bin-tag-blue' }
              : cat.id === 'glass'
              ? { label: '🍾 Glass Bin', color: 'bin-tag-blue' }
              : { label: '👕 Textile Kiosk', color: 'bin-tag-purple' };

          return (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(cat)}
              className="eco-card rounded-3xl p-6 border border-slate-800/90 hover:border-emerald-500/50 cursor-pointer group flex flex-col justify-between space-y-4 relative overflow-hidden"
            >
              {/* Ambient Corner Glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20 filter blur-2xl pointer-events-none group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: cat.color }}
              />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#091a1c]/90 border border-slate-700/80 flex items-center justify-center text-3xl shadow-md group-hover:scale-110 group-hover:border-emerald-500/50 transition-all duration-300">
                    {cat.icon}
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-sans font-bold uppercase ${binBadge.color}`}>
                    {binBadge.label}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">
                  CO2: <strong className="text-emerald-400">-{cat.co2SavedPerKg} kg/kg</strong>
                </span>

                <span className="text-emerald-400 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  <span>Inspect</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Category Detail Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel-glow rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-emerald-500/40 relative shadow-2xl animate-scale-up text-white space-y-6">
            <button
              onClick={() => setSelectedCategory(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              ✕
            </button>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-3xl shadow-md">
                {selectedCategory.icon}
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-emerald-400 font-bold">
                  Material Stream Specification
                </span>
                <h3 className="text-2xl font-black text-white">{selectedCategory.name}</h3>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">{selectedCategory.description}</p>

            {/* 3D Hologram Preview & Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 flex flex-col items-center justify-center">
                <WasteObject3D category={selectedCategory.id} size={150} />
                <span className="text-[11px] font-mono text-slate-400 mt-2 uppercase">Interactive 3D Representation</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 font-mono">India Recycling Rate:</span>
                  <p className="text-lg font-black text-emerald-400 font-mono mt-0.5">{selectedCategory.recyclingRate}%</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 font-mono">CO2 Avoided:</span>
                  <p className="text-lg font-black text-cyan-400 font-mono mt-0.5">{selectedCategory.co2SavedPerKg} kg CO2e/kg</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 font-mono">Common Examples:</span>
                  <p className="text-xs text-white font-medium mt-0.5">{selectedCategory.commonExamples.join(', ')}</p>
                </div>
              </div>
            </div>

            {/* Disposal Rules */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase text-slate-400 font-bold">Standard Disposal Rules</h4>
              <div className="space-y-1.5 text-xs">
                {selectedCategory.disposalRules.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-slate-200">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedCategory(null)}
              className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-colors shadow-md shadow-emerald-500/25"
            >
              Close & Return
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
