'use client';

import React from 'react';
import { Heart, Sparkles, CheckCircle2, Flame, MapPin } from 'lucide-react';

export const CommunityLiveTicker: React.FC = () => {
  const activities = [
    { name: 'Sneha (Vikrant Univ)', action: 'sorted 3.5kg dry milk pouches with attached corners', time: '2m ago', icon: '🥛', location: 'Indore' },
    { name: 'Parag (Indore)', action: 'diverted old smartphone to certified EPR hub (+45 XP)', time: '5m ago', icon: '📱', location: 'Indore' },
    { name: 'Rameshwar Ji (Safai Mitra)', action: 'verified 18kg tea compost batch for city garden', time: '9m ago', icon: '🍃', location: 'Indore #1' },
    { name: 'Ananya (Bengaluru)', action: 'claimed ₹150 Swiggy Green Dining voucher', time: '12m ago', icon: '🎟️', location: 'Koramangala' },
    { name: 'Hostel Block B (Vikrant)', action: 'contributed 28kg clean cardboard to Eco Battle', time: '16m ago', icon: '📦', location: 'Campus' },
    { name: 'Santosh Bhai (Kabadiwala)', action: 'aggregated 120kg clean dry newspaper raddi', time: '21m ago', icon: '📰', location: 'Delhi NCR' },
  ];

  return (
    <div className="w-full bg-[#081518]/90 border-y border-emerald-500/15 py-3 overflow-hidden backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left Pulse Badge */}
        <div className="flex items-center gap-2.5 shrink-0 bg-emerald-950/80 px-3 py-1.5 rounded-full border border-emerald-500/30 shadow-xs">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <span className="text-xs font-bold text-emerald-300 font-sans flex items-center gap-1.5">
            <span>🇮🇳</span>
            <span>Live Ground Pulse (ज़मीनी हलचल)</span>
          </span>
        </div>

        {/* Scrolling Activity Ticker */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar text-xs text-slate-300 whitespace-nowrap py-0.5">
          {activities.map((act, i) => (
            <div
              key={i}
              className="flex items-center gap-2 bg-slate-900/80 hover:bg-slate-800/90 px-3.5 py-1.5 rounded-full border border-slate-800/90 shadow-sm transition-transform hover:scale-102"
            >
              <span className="text-sm">{act.icon}</span>
              <strong className="text-white font-semibold">{act.name}</strong>
              <span className="text-slate-300">{act.action}</span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/20">
                {act.location} • {act.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
