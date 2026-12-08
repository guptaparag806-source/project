'use client';

import React, { useState } from 'react';
import { EcoMilestone } from '@/types';
import { Zap, CheckCircle2, ChevronRight, Sparkles, Award } from 'lucide-react';

interface EcoJourneyTimelineProps {
  milestones: EcoMilestone[];
}

export const EcoJourneyTimeline: React.FC<EcoJourneyTimelineProps> = ({ milestones }) => {
  const [selectedMilestone, setSelectedMilestone] = useState<EcoMilestone | null>(
    milestones[milestones.length - 1] || null
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">Eco Journey & Milestones</h3>
          <p className="text-xs text-slate-400">Interactive timeline of your waste segregation milestones</p>
        </div>
      </div>

      {/* Horizontal Milestone Scroll / Stepper */}
      <div className="glass-panel-glow rounded-3xl p-6 border border-emerald-500/30 overflow-x-auto no-scrollbar backdrop-blur-xl">
        <div className="flex items-center gap-4 min-w-[650px] relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-6 right-6 h-1 bg-slate-800 -translate-y-1/2 z-0" />

          {milestones.map((m, idx) => {
            const isSelected = selectedMilestone?.id === m.id;

            return (
              <button
                key={m.id}
                onClick={() => setSelectedMilestone(m)}
                className={`relative z-10 flex-1 p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2 ${
                  isSelected
                    ? 'bg-emerald-950/90 border-emerald-500 shadow-xl ring-2 ring-emerald-400/40 scale-102'
                    : m.isCompleted
                    ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                    : 'bg-slate-950/60 border-slate-900 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{m.icon}</span>
                  {m.isCompleted ? (
                    <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center text-xs font-bold">
                      ✓
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-slate-500">Upcoming</span>
                  )}
                </div>

                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">{m.date}</span>
                  <h4 className="text-xs font-bold text-white line-clamp-1">{m.title}</h4>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail Card for Selected Milestone */}
      {selectedMilestone && (
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 text-white space-y-3 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="text-3xl p-2 rounded-2xl bg-slate-900 border border-slate-700">{selectedMilestone.icon}</span>
            <div>
              <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">{selectedMilestone.date}</span>
              <h4 className="text-base font-black text-white">{selectedMilestone.title}</h4>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
            {selectedMilestone.description}
          </p>
          <div className="flex items-center justify-between text-xs font-mono pt-1 text-slate-400">
            <span>Impact: <strong className="text-emerald-400">+{selectedMilestone.pointsAwarded || selectedMilestone.pointsEarned || 50} XP Awarded</strong></span>
            <span>Category: <strong className="text-white capitalize">{selectedMilestone.category || 'General'}</strong></span>
          </div>
        </div>
      )}
    </div>
  );
};
