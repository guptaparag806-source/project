'use client';

import React from 'react';
import { useAppState } from '@/context/AppStateContext';
import {
  Home,
  Sparkles,
  Gift,
  Heart,
  Wallet,
  User,
  QrCode,
  Trophy,
} from 'lucide-react';

interface BottomMobileNavProps {
  onOpenStation: () => void;
  onOpenWallet: () => void;
  onOpenMyQR: () => void;
}

export const BottomMobileNav: React.FC<BottomMobileNavProps> = ({
  onOpenStation,
  onOpenWallet,
  onOpenMyQR,
}) => {
  const { openProfileModal, currentUser } = useAppState();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 py-2 px-3 shadow-[0_-4px_20px_rgba(0,0,0,0.4)] text-slate-300">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* Home */}
        <a
          href="#"
          className="flex flex-col items-center gap-1 p-1.5 text-slate-400 hover:text-emerald-400 transition-colors"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold">Home</span>
        </a>

        {/* Scan */}
        <a
          href="#scanner"
          className="flex flex-col items-center gap-1 p-1.5 text-slate-400 hover:text-emerald-400 transition-colors"
        >
          <div className="w-5 h-5 rounded-lg bg-emerald-950 flex items-center justify-center text-xs border border-emerald-500/30">
            ♻️
          </div>
          <span className="text-[10px] font-bold text-emerald-400">Scan</span>
        </a>

        {/* Center Floating My Profile Button */}
        <button
          onClick={openProfileModal}
          className="flex flex-col items-center -mt-5 group"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 group-hover:scale-105 text-slate-950 font-black flex items-center justify-center shadow-lg shadow-emerald-500/30 transition-transform border border-emerald-400/40">
            <QrCode className="w-6 h-6 text-slate-950" />
          </div>
          <span className="text-[9px] font-bold font-mono text-emerald-400 mt-1">My ID</span>
        </button>

        {/* Eco Store */}
        <a
          href="#rewards"
          className="flex flex-col items-center gap-1 p-1.5 text-slate-400 hover:text-emerald-400 transition-colors"
        >
          <Gift className="w-5 h-5" />
          <span className="text-[10px] font-bold">Store</span>
        </a>

        {/* Missions */}
        <a
          href="#missions"
          className="flex flex-col items-center gap-1 p-1.5 text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <Trophy className="w-5 h-5 text-cyan-400" />
          <span className="text-[10px] font-bold text-cyan-300">Quests</span>
        </a>

        {/* Impact */}
        <a
          href="#impact"
          className="flex flex-col items-center gap-1 p-1.5 text-slate-400 hover:text-emerald-400 transition-colors relative"
        >
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <span className="text-[10px] font-bold">Impact</span>
          <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </a>
      </div>
    </div>
  );
};
