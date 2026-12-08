'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface EcoCoachOrb3DProps {
  onClick: () => void;
  isOpen?: boolean;
}

export const EcoCoachOrb3D: React.FC<EcoCoachOrb3DProps> = ({ onClick, isOpen }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative group flex items-center justify-center cursor-pointer focus:outline-none"
        aria-label="Open EcoCoach AI Assistant"
      >
        {/* Outer Pulsing Aura */}
        <div className="absolute w-16 h-16 rounded-full bg-emerald-500/30 blur-xl group-hover:bg-cyan-500/50 transition-all duration-500 animate-ping" />
        
        {/* Outer Orbiting Energy Ring */}
        <div className="absolute w-16 h-16 rounded-full border border-cyan-400/50 animate-spin-slow pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#06b6d4]" />
        </div>

        {/* Core Glowing Orb */}
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-400 p-0.5 shadow-[0_0_25px_rgba(16,185,129,0.6)] flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-slate-950/80 backdrop-blur-md flex items-center justify-center">
            {isOpen ? (
              <span className="text-xl">✖️</span>
            ) : (
              <div className="relative flex items-center justify-center">
                <span className="text-2xl animate-pulse">🤖</span>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
              </div>
            )}
          </div>
        </div>

        {/* Hover Label Tooltip */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none pr-2 whitespace-nowrap">
          <div className="glass-panel px-3 py-1.5 rounded-xl border border-emerald-500/30 shadow-lg text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
            <span>EcoCoach AI</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          </div>
        </div>
      </motion.button>
    </div>
  );
};
