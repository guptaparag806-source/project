'use client';

import React from 'react';
import { EcoGoal } from '@/types';
import { Target, CheckCircle2, Award, Clock } from 'lucide-react';

interface EcoGoalsTrackerProps {
  goals: EcoGoal[];
}

export const EcoGoalsTracker: React.FC<EcoGoalsTrackerProps> = ({ goals }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">Monthly Sustainability Goals</h3>
          <p className="text-xs text-slate-400">Track and hit your personalized environmental targets</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((goal) => {
          const percent = Math.min(100, Math.round((goal.current / goal.target) * 100));

          return (
            <div
              key={goal.id}
              className="glass-panel rounded-3xl p-5 border border-slate-800 flex flex-col justify-between space-y-4 hover:border-emerald-500/40 transition-colors backdrop-blur-xl"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl p-1.5 rounded-xl bg-slate-900 border border-slate-800">{goal.icon}</span>
                    <h4 className="text-xs font-bold text-white">{goal.title}</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    +{goal.rewardXp || 50} XP
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">
                      Progress: <strong className="text-white">{goal.current} / {goal.target} {goal.unit}</strong>
                    </span>
                    <span className="font-bold text-emerald-400">{percent}%</span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-1000"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Deadline: {goal.deadline || 'End of Month'}</span>
                {goal.isCompleted ? (
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                  </span>
                ) : (
                  <span className="text-amber-400 font-bold">In Progress</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
