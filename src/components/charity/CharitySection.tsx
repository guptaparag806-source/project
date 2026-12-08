'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { CharityOrganization, CharityCategory } from '@/types';
import {
  Heart,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Award,
  Users,
  TrendingUp,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { CharityDonateModal } from './CharityDonateModal';

export const CharitySection: React.FC = () => {
  const { charities, currentUser } = useAppState();

  const [selectedCategory, setSelectedCategory] = useState<CharityCategory | 'all'>('all');
  const [selectedCharityForModal, setSelectedCharityForModal] = useState<CharityOrganization | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredCharities = charities.filter((c) => {
    if (selectedCategory === 'all') return true;
    return c.category === selectedCategory;
  });

  const totalPointsDonatedPlatform = charities.reduce((sum, c) => sum + c.raisedPoints, 0);

  const handleOpenDonateModal = (charity: CharityOrganization) => {
    setSelectedCharityForModal(charity);
    setIsModalOpen(true);
  };

  return (
    <section id="charity" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Section Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-teal-100 flex items-center justify-center text-3xl shadow-xs">
              💚
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded border border-teal-200">
                  EcoLoop Give Back Initiative
                </span>
                <span className="text-[11px] font-mono text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                  80G Certified
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Donate Eco Points to Verified Causes (दान एवं सामाजिक सहयोग)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Convert your earned recycling points into real meals, tree saplings, animal rescues, and child education.
              </p>
            </div>
          </div>

          {/* Platform Total Raised Badge */}
          <div className="bg-teal-50 p-4 rounded-2xl border border-teal-200 text-right self-start lg:self-auto min-w-[200px]">
            <p className="text-[10px] font-mono uppercase font-bold text-teal-800">Total Points Donated by Community</p>
            <p className="text-2xl font-black font-mono text-teal-900 mt-0.5">
              {totalPointsDonatedPlatform.toLocaleString()} <span className="text-sm">XP</span>
            </p>
            <span className="text-[10px] text-teal-700 font-medium">100% direct nonprofit credit</span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pt-6 pb-2 no-scrollbar">
          {[
            { id: 'all', label: '🌟 All Causes' },
            { id: 'education', label: '🎓 Education' },
            { id: 'hunger', label: '🍲 Food & Hunger' },
            { id: 'environment', label: '🌳 Environment' },
            { id: 'animals', label: '🐾 Animal Welfare' },
            { id: 'community', label: '🏘️ Safai Mitra Fund' },
            { id: 'emergency', label: '🚨 Climate Emergency' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all whitespace-nowrap border ${
                selectedCategory === cat.id
                  ? 'bg-teal-600 text-white border-teal-600 shadow-xs scale-102'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Causes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {filteredCharities.map((c) => {
            const progressPercent = Math.min(100, Math.round((c.raisedPoints / c.targetPoints) * 100));

            return (
              <div
                key={c.id}
                className="bg-slate-50/70 rounded-3xl p-5 border border-slate-200 hover:border-teal-400 transition-all flex flex-col justify-between space-y-4 hover:shadow-md group"
              >
                <div className="space-y-3">
                  {/* Image & Verified Banner */}
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-200">
                    <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-mono font-bold flex items-center gap-1 border border-white/20">
                      <span>{c.logo}</span>
                      <span className="capitalize">{c.category}</span>
                    </div>

                    {c.verified && (
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>VERIFIED</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-base font-black text-slate-900 line-clamp-1">{c.name}</h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">{c.description}</p>
                  </div>

                  {/* Impact Statement */}
                  <div className="p-3 rounded-2xl bg-teal-50 border border-teal-200 text-[11px] text-teal-950 font-medium">
                    💚 <strong>Impact:</strong> {c.impactStatement}
                  </div>

                  {/* Progress Bar & Stats */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-500">Raised: <strong className="text-teal-800">{c.raisedPoints.toLocaleString()} pts</strong></span>
                      <span className="font-bold text-slate-900">{progressPercent}%</span>
                    </div>

                    <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full bg-teal-600 rounded-full transition-all duration-1000"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>

                    <div className="flex justify-between text-[10px] text-slate-400 font-mono pt-0.5">
                      <span>Goal: {c.targetPoints.toLocaleString()} pts</span>
                      <span>{c.donorCount.toLocaleString()} Donors</span>
                    </div>
                  </div>
                </div>

                {/* Donate Action Button */}
                <button
                  onClick={() => handleOpenDonateModal(c)}
                  className="w-full py-3 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all hover:scale-102"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  <span>Donate Points</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Donation Modal */}
      <CharityDonateModal
        charity={selectedCharityForModal}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};
