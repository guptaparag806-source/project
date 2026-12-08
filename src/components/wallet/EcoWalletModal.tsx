'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { WalletTransaction } from '@/types';
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  Heart,
  Gift,
  Flame,
  Search,
  Sparkles,
  X,
  CreditCard,
  QrCode,
  CheckCircle2,
  Clock,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

interface EcoWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStation?: () => void;
  onOpenStore?: () => void;
  onOpenCharity?: () => void;
  onOpenMyQR?: () => void;
}

export const EcoWalletModal: React.FC<EcoWalletModalProps> = ({
  isOpen,
  onClose,
  onOpenStation,
  onOpenStore,
  onOpenCharity,
  onOpenMyQR,
}) => {
  const { currentUser, walletTransactions } = useAppState();

  const [filterType, setFilterType] = useState<'all' | 'earned' | 'spent' | 'donated'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  // Calculate Wallet Totals
  const availablePoints = currentUser.points;
  const totalDonated = currentUser.charityDonatedPoints || 400;
  const totalSpent = (currentUser.rewardsRedeemedCount || 4) * 350;
  const totalEarnedAllTime = availablePoints + totalDonated + totalSpent;
  const pendingPoints = 45;

  const filteredTransactions = walletTransactions.filter((tx) => {
    if (filterType === 'earned' && tx.amount <= 0) return false;
    if (filterType === 'spent' && tx.type !== 'redeem_spend') return false;
    if (filterType === 'donated' && tx.type !== 'charity_donation') return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        tx.title.toLowerCase().includes(q) ||
        tx.description.toLowerCase().includes(q) ||
        tx.referenceId?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-scale-up text-slate-900 my-auto">
        {/* Wallet Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-2xl shadow-inner">
              💳
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-emerald-900/50 px-2 py-0.5 rounded font-bold">
                  Digital Passbook
                </span>
                <span className="text-[11px] font-mono text-emerald-200">ID: {currentUser.swachhId}</span>
              </div>
              <h3 className="text-xl font-black tracking-tight mt-0.5">EcoLoop Smart Wallet</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Balance Cards Grid */}
        <div className="p-5 sm:p-6 bg-slate-50 border-b border-slate-200">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Available Points */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Available Balance</span>
              <p className="text-2xl font-black text-emerald-700 font-mono mt-1">{availablePoints} <span className="text-xs">XP</span></p>
              <span className="text-[10px] text-emerald-700 font-medium">Ready to use</span>
            </div>

            {/* Pending Points */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Pending Review</span>
              <p className="text-2xl font-black text-amber-600 font-mono mt-1">+{pendingPoints} <span className="text-xs">XP</span></p>
              <span className="text-[10px] text-amber-700 font-medium">1 MRF check</span>
            </div>

            {/* Spent on Rewards */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Redeemed Goods</span>
              <p className="text-2xl font-black text-slate-900 font-mono mt-1">{totalSpent} <span className="text-xs">XP</span></p>
              <span className="text-[10px] text-slate-500 font-medium">{currentUser.rewardsRedeemedCount} vouchers</span>
            </div>

            {/* Donated to Charity */}
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs">
              <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Charity Donated</span>
              <p className="text-2xl font-black text-teal-700 font-mono mt-1">{totalDonated} <span className="text-xs">XP</span></p>
              <span className="text-[10px] text-teal-700 font-medium">💚 2 causes</span>
            </div>
          </div>

          {/* Quick Action Shortcuts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4">
            <button
              onClick={() => {
                onClose();
                onOpenStation?.();
              }}
              className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Bin Drop</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenStore?.();
              }}
              className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-200 shadow-2xs transition-colors"
            >
              <Gift className="w-3.5 h-3.5 text-emerald-600" />
              <span>Redeem Store</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenCharity?.();
              }}
              className="p-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 font-bold text-xs flex items-center justify-center gap-1.5 border border-teal-200 shadow-2xs transition-colors"
            >
              <Heart className="w-3.5 h-3.5 text-teal-600 fill-teal-600" />
              <span>Donate Points</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenMyQR?.();
              }}
              className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-200 shadow-2xs transition-colors"
            >
              <QrCode className="w-3.5 h-3.5 text-slate-700" />
              <span>Show My QR</span>
            </button>
          </div>
        </div>

        {/* Transaction History Section */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-mono">
              Transaction Passbook
            </h4>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
              {[
                { id: 'all', label: 'All' },
                { id: 'earned', label: 'Earned (+)' },
                { id: 'spent', label: 'Redeemed (-)' },
                { id: 'donated', label: 'Charity (💚)' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterType(f.id as any)}
                  className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all ${
                    filterType === f.id
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Transactions List */}
          <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
            {filteredTransactions.map((tx) => {
              const isPositive = tx.amount > 0;
              const isCharity = tx.type === 'charity_donation';

              return (
                <div
                  key={tx.id}
                  className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                        isCharity
                          ? 'bg-teal-100 text-teal-700'
                          : isPositive
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {tx.icon || (isCharity ? '💚' : isPositive ? '➕' : '🛍️')}
                    </div>

                    <div>
                      <h5 className="font-bold text-slate-900">{tx.title}</h5>
                      <p className="text-[11px] text-slate-500 mt-0.5">{tx.description}</p>
                      <span className="text-[10px] font-mono text-slate-400">
                        {tx.timestamp} • Ref: {tx.referenceId}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`font-black font-mono text-sm ${
                        isCharity
                          ? 'text-teal-700'
                          : isPositive
                          ? 'text-emerald-700'
                          : 'text-rose-600'
                      }`}
                    >
                      {isPositive ? `+${tx.amount}` : tx.amount} XP
                    </span>
                    <span className="block text-[9px] font-mono uppercase text-slate-400">
                      {tx.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
