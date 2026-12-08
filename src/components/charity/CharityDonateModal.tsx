'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { CharityOrganization } from '@/types';
import {
  Heart,
  Sparkles,
  ShieldCheck,
  Award,
  Download,
  Share2,
  CheckCircle2,
  X,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

interface CharityDonateModalProps {
  charity: CharityOrganization | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CharityDonateModal: React.FC<CharityDonateModalProps> = ({
  charity,
  isOpen,
  onClose,
}) => {
  const { currentUser, donatePointsToCharity, triggerConfetti } = useAppState();

  const [selectedPoints, setSelectedPoints] = useState<number>(250);
  const [customPoints, setCustomPoints] = useState<string>('');
  const [isDonating, setIsDonating] = useState(false);
  const [donationSuccess, setDonationSuccess] = useState(false);
  const [certificateId, setCertificateId] = useState('');

  if (!isOpen || !charity) return null;

  const pointsToDonate = customPoints ? Number(customPoints) || 0 : selectedPoints;
  const isBalanceSufficient = currentUser.points >= pointsToDonate && pointsToDonate > 0;

  const handleDonate = () => {
    if (!isBalanceSufficient) return;

    setIsDonating(true);
    setTimeout(() => {
      setIsDonating(false);
      const cert = `ECLP-DON-${Date.now().toString().slice(-6)}-${charity.category.toUpperCase().slice(0, 3)}`;
      setCertificateId(cert);

      donatePointsToCharity(charity.id, pointsToDonate, cert);
      triggerConfetti();
      setDonationSuccess(true);
    }, 1200);
  };

  const handleClose = () => {
    setDonationSuccess(false);
    setCustomPoints('');
    setSelectedPoints(250);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden animate-scale-up text-slate-900 my-auto">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-teal-600 to-emerald-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-xl shadow-inner">
              💚
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono uppercase bg-teal-900/50 px-2 py-0.5 rounded font-bold">
                  Verified 80G Cause
                </span>
                <span className="text-[11px] font-bold text-teal-200">100% Direct Impact</span>
              </div>
              <h3 className="text-base font-black tracking-tight mt-0.5 truncate max-w-[280px]">
                {charity.name}
              </h3>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!donationSuccess ? (
          /* Donation Form Step */
          <div className="p-6 space-y-5">
            {/* Cause Summary Card */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-200 shrink-0">
                <img src={charity.image} alt={charity.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">{charity.name}</h4>
                <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{charity.impactStatement}</p>
              </div>
            </div>

            {/* Wallet Balance Display */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs">
              <span className="font-bold text-slate-700">Your Eco Wallet Balance:</span>
              <span className="font-mono font-black text-emerald-800 text-sm">
                {currentUser.points} XP Available
              </span>
            </div>

            {/* Point Selection Presets */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-700">
                Choose Donation Amount / पॉइंट्स चुनें
              </label>

              <div className="grid grid-cols-4 gap-2">
                {[100, 250, 500, 1000].map((pts) => {
                  const isSelected = selectedPoints === pts && !customPoints;
                  return (
                    <button
                      key={pts}
                      type="button"
                      onClick={() => {
                        setSelectedPoints(pts);
                        setCustomPoints('');
                      }}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        isSelected
                          ? 'bg-teal-600 text-white border-teal-600 shadow-xs font-black scale-102'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 font-bold'
                      }`}
                    >
                      <span className="text-sm font-mono block">{pts}</span>
                      <span className="text-[9px] uppercase">Points</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Points Input */}
              <div className="pt-2">
                <input
                  type="number"
                  min="10"
                  max={currentUser.points}
                  placeholder="Or enter custom points amount..."
                  value={customPoints}
                  onChange={(e) => setCustomPoints(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-teal-500 font-mono"
                />
              </div>
            </div>

            {/* Simulated Real-world Impact Calculation */}
            <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200 text-teal-950 text-xs space-y-1">
              <span className="font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                <span>Impact Generated by {pointsToDonate} Points:</span>
              </span>
              <p className="text-[11px] text-teal-900">
                💚 Your {pointsToDonate} Eco Points directly sponsor verified green actions for{' '}
                <strong>{charity.name}</strong>.
              </p>
            </div>

            {/* Donate CTA */}
            <div className="pt-2">
              <button
                onClick={handleDonate}
                disabled={!isBalanceSufficient || isDonating}
                className={`w-full py-3.5 rounded-2xl font-black text-xs transition-all flex items-center justify-center gap-2 shadow-md ${
                  isBalanceSufficient
                    ? 'bg-teal-600 hover:bg-teal-500 text-white hover:scale-102'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                {isDonating ? (
                  <span>Processing Donation...</span>
                ) : (
                  <>
                    <Heart className="w-4 h-4 fill-current" />
                    <span>Confirm & Donate {pointsToDonate} Points</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Official Certificate of Giving Screen */
          <div className="p-6 space-y-6 text-center animate-fade-in">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-teal-100 border-2 border-teal-300 flex items-center justify-center text-3xl shadow-sm">
              📜
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                Official Certificate of Giving
              </span>
              <h4 className="text-xl font-black text-slate-900 mt-2">
                Thank You, {currentUser.name}! 💚
              </h4>
              <p className="text-xs text-slate-600">
                Your donation of <strong>{pointsToDonate} Eco Points</strong> to{' '}
                <strong>{charity.name}</strong> has been successfully credited.
              </p>
            </div>

            {/* Certificate Preview Card */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2 text-xs font-mono">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">CERTIFICATE NO:</span>
                <span className="font-bold text-slate-900">{certificateId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">DONOR:</span>
                <span className="font-bold text-slate-900">{currentUser.name} ({currentUser.username})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">BENEFICIARY:</span>
                <span className="font-bold text-teal-800 truncate max-w-[200px]">{charity.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">TAX EXEMPTION:</span>
                <span className="font-bold text-emerald-800">80G Certified Verified Non-Profit</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={handleClose}
                className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs transition-colors"
              >
                Close & Return
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
