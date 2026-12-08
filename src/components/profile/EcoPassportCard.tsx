'use client';

import React, { useState } from 'react';
import { UserProfile } from '@/types';
import { QrCode, ShieldCheck, Sparkles, Share2, Copy, Check, ExternalLink } from 'lucide-react';

interface EcoPassportCardProps {
  user: UserProfile;
  onOpenShareModal?: () => void;
}

export const EcoPassportCard: React.FC<EcoPassportCardProps> = ({ user, onOpenShareModal }) => {
  const [copied, setCopied] = useState(false);

  const copyPassportId = () => {
    const handle = user.username || `@${user.name.toLowerCase().replace(/\s+/g, '')}`;
    navigator.clipboard.writeText(`https://wastewise.eco/p/${handle.replace('@', '')}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="relative group">
      {/* Main Passport Card */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 overflow-hidden text-white backdrop-blur-xl">
        {/* Passport Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-white text-lg shadow-md">
              ♻️
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                Environmental Registry
              </p>
              <h3 className="text-base font-black tracking-tight text-white">
                WASTEWISE ECO PASSPORT
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 text-[11px] font-bold text-emerald-300 border border-emerald-500/30">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>VERIFIED CITIZEN</span>
          </div>
        </div>

        {/* Passport Body Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Avatar & QR Code */}
          <div className="md:col-span-4 flex flex-col items-center justify-center p-4 bg-slate-900/80 rounded-2xl border border-slate-800 text-center relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-emerald-500 mb-3 shadow-md">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </div>

            <h4 className="text-base font-black text-white">{user.name}</h4>
            <p className="text-xs font-mono text-emerald-400">{user.username}</p>
            <span className="text-[10px] text-slate-400 mt-0.5">{user.city}, India</span>

            {/* Micro QR Box */}
            <div className="mt-3 bg-white p-2 rounded-xl border border-slate-700 shadow-md cursor-pointer hover:scale-105 transition-transform" onClick={onOpenShareModal}>
              <QrCode className="w-16 h-16 text-slate-900" />
            </div>
            <span className="text-[9px] font-mono text-slate-400 mt-1">Scan for Public Verified Card</span>
          </div>

          {/* Right: Certified Credentials & Stats */}
          <div className="md:col-span-8 space-y-4">
            {/* Rank & Level Banner */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30">
              <div>
                <p className="text-[10px] uppercase font-mono text-emerald-400 font-bold">Current Standing</p>
                <p className="text-sm font-black text-white">Level {user.level} • {user.levelName}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase font-mono text-emerald-400 font-bold">Total Points</p>
                <p className="text-lg font-black text-emerald-300 font-mono">{user.points} XP</p>
              </div>
            </div>

            {/* Verified Activity Matrix */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center">
                <p className="text-[10px] font-mono uppercase text-slate-400">Disposals</p>
                <p className="text-base font-black text-white font-mono">{user.correctDisposalsCount}</p>
              </div>

              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center">
                <p className="text-[10px] font-mono uppercase text-slate-400">Diverted</p>
                <p className="text-base font-black text-emerald-400 font-mono">{user.wasteDivertedKg} kg</p>
              </div>

              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center">
                <p className="text-[10px] font-mono uppercase text-slate-400">Missions</p>
                <p className="text-base font-black text-white font-mono">{user.completedMissionsCount}</p>
              </div>

              <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 text-center">
                <p className="text-[10px] font-mono uppercase text-slate-400">Rewards</p>
                <p className="text-base font-black text-cyan-400 font-mono">{user.rewardsRedeemedCount}</p>
              </div>
            </div>

            {/* Unique Citizen ID & Copy Button */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-mono text-slate-400">ID:</span>
                <span className="font-mono font-bold text-emerald-400">{user.swachhId}</span>
              </div>

              <button
                onClick={copyPassportId}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Link' : 'Copy Passport'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
