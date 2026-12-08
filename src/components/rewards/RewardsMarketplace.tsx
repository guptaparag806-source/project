'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { RewardItem, RedeemedReward } from '@/types';
import { RewardModal } from './RewardModal';
import { Gift, Sparkles, ShoppingBag, ArrowRight, ShieldCheck, Check } from 'lucide-react';

export const RewardsMarketplace: React.FC = () => {
  const { rewards, currentUser, redeemReward } = useAppState();
  const [activeTab, setActiveTab] = useState<'store' | 'inventory'>('store');
  const [claimedRewardModal, setClaimedRewardModal] = useState<RedeemedReward | null>(null);

  const handleRedeem = (item: RewardItem) => {
    const success = redeemReward(item.id);
    if (success) {
      const newlyAdded: RedeemedReward = {
        id: `red-${Date.now()}`,
        rewardId: item.id,
        title: item.title,
        brand: item.brand,
        couponCode: item.couponCode || `SWACHH-${item.brand.replace(/\s+/g, '').toUpperCase().slice(0, 4)}-${Math.floor(1000 + Math.random() * 9000)}`,
        costPoints: item.costPoints,
        redeemedAt: new Date().toISOString().slice(0, 10),
        expiryDate: '2026-12-31',
        status: 'active',
        image: item.image,
      };
      setClaimedRewardModal(newlyAdded);
    }
  };

  return (
    <section id="rewards" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Soft Glow */}
      <div className="glow-orb-emerald w-[450px] h-[450px] top-10 right-0 opacity-20 pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171b0a]/90 border border-amber-500/40 text-amber-300 text-xs font-sans font-semibold tracking-wide mb-3 backdrop-blur-md">
            <Gift className="w-3.5 h-3.5 text-amber-400" />
            <span>इनाम बाज़ार • Eco Rewards & Sustainable Benefits</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Redeem Your <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">Eco Points</span>
          </h2>
          <p className="mt-2 text-sm text-slate-300 max-w-2xl">
            Turn your daily sorting habits into Swiggy dining discounts, Metro smartcard recharges, plantable stationery, and geo-tagged Aravalli trees planted in your name.
          </p>
        </div>

        {/* Balance & Inventory Tabs */}
        <div className="flex items-center gap-3">
          <div className="glass-panel border border-emerald-500/30 px-4 py-2.5 rounded-2xl flex items-center gap-2 shadow-md">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <div>
              <p className="text-[10px] uppercase font-sans text-slate-400 font-bold">Your Balance</p>
              <p className="text-base font-black text-emerald-300 font-mono">{currentUser.points.toLocaleString()} XP</p>
            </div>
          </div>

          <div className="flex bg-slate-900/90 p-1 rounded-2xl border border-slate-800 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('store')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'store'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Store Catalog
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'inventory'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              My Vouchers ({currentUser.inventory?.length || 0})
            </button>
          </div>
        </div>
      </div>

      {/* Catalog View */}
      {activeTab === 'store' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rewards.map((item) => {
            const canAfford = currentUser.points >= item.costPoints;

            return (
              <div
                key={item.id}
                className="glass-panel rounded-3xl p-6 border border-slate-800 hover:border-emerald-500/50 hover:shadow-2xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/80 flex items-center justify-center text-3xl shadow-md group-hover:scale-105 transition-transform">
                      {item.image ? (
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      ) : (
                        <span>🎁</span>
                      )}
                    </div>

                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                      {item.costPoints} XP
                    </span>
                  </div>

                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1 font-mono">
                    {item.brand} • {item.discountValue}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{item.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">
                    Stock: <strong className="text-white">{item.stockRemaining} left</strong>
                  </span>

                  <button
                    onClick={() => handleRedeem(item)}
                    disabled={!canAfford}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      canAfford
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black shadow-md shadow-emerald-500/20 hover:scale-105'
                        : 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
                    }`}
                  >
                    <span>{canAfford ? 'Redeem Reward' : 'Need More XP'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Inventory / Claimed Vouchers View */
        <div className="space-y-4">
          {currentUser.inventory && currentUser.inventory.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentUser.inventory.map((inv) => (
                <div
                  key={inv.id}
                  className="glass-panel rounded-3xl p-5 border border-slate-800 shadow-md flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden bg-slate-800 shrink-0">
                      {inv.image ? (
                        <img src={inv.image} alt={inv.title} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-2xl flex items-center justify-center h-full">🎁</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-400 font-mono">{inv.brand}</span>
                      <h4 className="text-xs font-bold text-white">{inv.title}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                        Spent: {inv.costPoints} XP • Redeemed {inv.redeemedAt}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900/90 rounded-2xl border border-dashed border-emerald-500/40 text-center">
                    <span className="text-xs font-black font-mono text-emerald-400 tracking-wider">
                      {inv.couponCode}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center glass-panel rounded-3xl border border-slate-800 text-slate-400 text-xs font-mono">
              You haven’t redeemed any vouchers yet. Sort waste or complete missions to earn XP!
            </div>
          )}
        </div>
      )}

      {/* Confirmation Modal */}
      <RewardModal
        reward={claimedRewardModal}
        onClose={() => setClaimedRewardModal(null)}
      />
    </section>
  );
};
