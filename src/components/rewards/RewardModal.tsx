'use client';

import React from 'react';
import { RedeemedReward } from '@/types';
import { X, CheckCircle, Copy, Download, Sparkles, ShieldCheck } from 'lucide-react';

interface RewardModalProps {
  reward: RedeemedReward | null;
  onClose: () => void;
}

export const RewardModal: React.FC<RewardModalProps> = ({ reward, onClose }) => {
  if (!reward) return null;

  const copyVoucher = () => {
    navigator.clipboard.writeText(reward.couponCode || 'SWACHH-150-GREEN');
    alert('Swachh Voucher code copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 border border-slate-200 relative shadow-2xl animate-scale-up text-center text-slate-900">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Big Icon */}
        <div className="w-20 h-20 rounded-3xl bg-emerald-50 border border-emerald-200 mx-auto flex items-center justify-center text-4xl mb-4 shadow-sm">
          🎁
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
          Swachh Bharat Reward Confirmed 🎉
        </span>

        <h3 className="text-xl font-black text-slate-900 mt-3">{reward.title}</h3>
        <p className="text-xs text-slate-600 mt-1">
          Points Spent: <strong>{reward.costPoints} XP</strong> • Valid through {reward.expiryDate} (India)
        </p>

        {/* Voucher Pass Card */}
        <div className="my-6 bg-slate-50 rounded-2xl p-5 border border-dashed border-emerald-400 relative space-y-3">
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
            Digital Swachhata Redemption Token
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="text-lg font-black text-emerald-800 font-mono tracking-wider">
              {reward.couponCode}
            </span>
            <button
              onClick={copyVoucher}
              className="p-1.5 rounded-lg bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors"
              title="Copy Code"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
          {/* Simulated Barcode */}
          <div className="h-8 bg-slate-200 rounded flex items-center justify-around px-2 opacity-80">
            {Array.from({ length: 28 }).map((_, i) => (
              <span
                key={i}
                className={`h-full bg-slate-600 ${i % 3 === 0 ? 'w-1.5' : i % 2 === 0 ? 'w-0.5' : 'w-1'}`}
              />
            ))}
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 transition-colors shadow-xs"
        >
          Done & Return to Swachh Store
        </button>
      </div>
    </div>
  );
};
