'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { WasteCategoryType } from '@/types';
import { WASTE_CATEGORIES } from '@/lib/mockData';
import {
  QrCode,
  Radio,
  Sparkles,
  CheckCircle2,
  Scale,
  Zap,
  ArrowRight,
  RefreshCw,
  X,
  Volume2,
  ShieldCheck,
  Award,
  Flame,
  ChevronRight,
  Building2,
  Cpu,
} from 'lucide-react';

interface SmartStationSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWallet?: () => void;
  onOpenCharity?: () => void;
}

export const SmartStationSimulator: React.FC<SmartStationSimulatorProps> = ({
  isOpen,
  onClose,
  onOpenWallet,
  onOpenCharity,
}) => {
  const {
    currentUser,
    pointRules,
    recordStationDisposal,
    collectionPoints,
    triggerConfetti,
  } = useAppState();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [authMethod, setAuthMethod] = useState<'qr' | 'nfc'>('qr');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [selectedStation, setSelectedStation] = useState(collectionPoints[0]?.name || 'Palasia Smart Eco Hub #IND-04');
  const [selectedCategory, setSelectedCategory] = useState<WasteCategoryType>('plastic');
  const [weightKg, setWeightKg] = useState<number>(2.4);
  const [isDepositing, setIsDepositing] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState<number>(24);
  const [receiptToken, setReceiptToken] = useState<string>('');

  if (!isOpen) return null;

  // Point Calculation
  const ptsRate = pointRules[selectedCategory] || 10;
  const calculatedPoints = Math.round(weightKg * ptsRate);

  const handleSimulateAuth = (method: 'qr' | 'nfc') => {
    setAuthMethod(method);
    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      setIsAuthenticated(true);
      setStep(2);
    }, 1200);
  };

  const handleStartDeposit = () => {
    setIsDepositing(true);
    setTimeout(() => {
      setIsDepositing(false);
      const points = calculatedPoints;
      setEarnedPoints(points);

      const token = `ECLP-STN-${Date.now().toString().slice(-6)}`;
      setReceiptToken(token);

      recordStationDisposal({
        category: selectedCategory,
        quantityKg: weightKg,
        pointsEarned: points,
        stationName: selectedStation,
        receiptToken: token,
      });

      triggerConfetti();
      setStep(4);
    }, 1800);
  };

  const handleResetSession = () => {
    setStep(1);
    setIsAuthenticated(false);
    setWeightKg(2.4);
    setSelectedCategory('plastic');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden animate-scale-up text-slate-900 my-auto">
        {/* Terminal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-xl shadow-inner">
              🤖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest bg-emerald-900/50 px-2 py-0.5 rounded font-bold">
                  EcoLoop Smart Station Terminal v2.4
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
              </div>
              <h3 className="text-base font-black tracking-tight">{selectedStation}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Step Indicator */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
          {[
            { num: 1, label: '1. QR/NFC Auth' },
            { num: 2, label: '2. Waste Stream' },
            { num: 3, label: '3. Scale & Deposit' },
            { num: 4, label: '4. +Points Credit' },
          ].map((s) => (
            <div
              key={s.num}
              className={`flex items-center gap-1.5 font-bold ${
                step === s.num
                  ? 'text-emerald-700 font-black'
                  : step > s.num
                  ? 'text-slate-700'
                  : 'text-slate-400'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${
                  step === s.num
                    ? 'bg-emerald-600 text-white'
                    : step > s.num
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {step > s.num ? '✓' : s.num}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </div>
          ))}
        </div>

        {/* STEP 1: AUTHENTICATION (QR SCAN OR NFC TAP) */}
        {step === 1 && (
          <div className="p-6 sm:p-8 space-y-6 text-center">
            <div className="max-w-md mx-auto space-y-2">
              <h4 className="text-xl font-black text-slate-900">Welcome to EcoLoop Smart Bin</h4>
              <p className="text-xs text-slate-500">
                Identify yourself by scanning your EcoLoop digital QR code or tapping your NFC card to link disposal rewards.
              </p>
            </div>

            {/* Smart Station Visual Console */}
            <div className="relative p-6 rounded-3xl bg-slate-900 text-white border border-slate-700 overflow-hidden shadow-inner max-w-md mx-auto space-y-5">
              <div className="absolute top-3 right-3 flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>ONLINE SENSORS READY</span>
              </div>

              <div className="w-24 h-24 mx-auto rounded-3xl bg-emerald-500/20 border-2 border-dashed border-emerald-400/80 flex items-center justify-center text-4xl shadow-lg relative group">
                {isAuthenticating ? (
                  <RefreshCw className="w-10 h-10 text-emerald-400 animate-spin" />
                ) : authMethod === 'qr' ? (
                  <QrCode className="w-12 h-12 text-emerald-400" />
                ) : (
                  <Radio className="w-12 h-12 text-cyan-400 animate-pulse" />
                )}
              </div>

              <p className="text-xs font-mono text-slate-300">
                {isAuthenticating
                  ? 'Verifying cryptographic session signature...'
                  : 'Ready for scanning or contactless NFC badge'}
              </p>
            </div>

            {/* 2 Interactive Auth Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto pt-2">
              <button
                onClick={() => handleSimulateAuth('qr')}
                disabled={isAuthenticating}
                className="p-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all hover:scale-102"
              >
                <QrCode className="w-4 h-4" />
                <span>Scan User QR Code</span>
              </button>

              <button
                onClick={() => handleSimulateAuth('nfc')}
                disabled={isAuthenticating}
                className="p-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 border border-slate-200 transition-all hover:scale-102"
              >
                <Radio className="w-4 h-4 text-emerald-600" />
                <span>Simulate NFC Tap</span>
              </button>
            </div>

            <div className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Signed Token: {currentUser.qrToken || 'ECLP-SEC-98421-IN'}</span>
            </div>
          </div>
        )}

        {/* STEP 2: SELECT WASTE STREAM */}
        {step === 2 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  User: {currentUser.name} ({currentUser.username})
                </span>
                <h4 className="text-lg font-black text-slate-900 mt-1">Select Waste Stream Category</h4>
              </div>
              <span className="text-xs font-mono font-bold text-slate-500">
                Eco Wallet: <strong className="text-emerald-700">{currentUser.points} XP</strong>
              </span>
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {WASTE_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const rate = pointRules[cat.id] || 10;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-400 shadow-sm scale-102'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{cat.icon}</span>
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white text-emerald-800 border border-slate-200">
                        +{rate} pts/kg
                      </span>
                    </div>

                    <div>
                      <h5 className="text-xs font-bold text-slate-900 capitalize">{cat.name.split(' ')[0]}</h5>
                      <p className="text-[10px] text-slate-500 truncate">{cat.commonExamples[0]}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Back
              </button>

              <button
                onClick={() => setStep(3)}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition-transform hover:scale-105"
              >
                <span>Proceed to Scale Load Cell</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SCALE WEIGHT & SMART BIN HATCH */}
        {step === 3 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-1">
              <h4 className="text-lg font-black text-slate-900">Insert Waste & Weight Measurement</h4>
              <p className="text-xs text-slate-500">
                The smart station hatch has opened. Place your segregated items on the internal sensor scale.
              </p>
            </div>

            {/* Smart Bin Animation Box */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-700 text-center relative overflow-hidden space-y-4">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-slate-800">
                <span>SENSOR: PRECISION LOAD CELL</span>
                <span className="text-emerald-400 font-bold">HATCH: OPEN 🔓</span>
              </div>

              {/* Weight Scale Dial Display */}
              <div className="py-4 flex flex-col items-center justify-center">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black font-mono text-emerald-400 tracking-tight">
                    {weightKg.toFixed(1)}
                  </span>
                  <span className="text-xl font-mono text-slate-400 font-bold">KG</span>
                </div>
                <span className="text-xs font-mono text-slate-400 mt-1 uppercase">
                  Category: {selectedCategory} • Multiplier: {ptsRate} pts/kg
                </span>
              </div>

              {/* Real-time Calculation Card */}
              <div className="bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-300">Reward Calculation:</span>
                <span className="text-emerald-400 font-bold text-sm">
                  {weightKg.toFixed(1)} kg × {ptsRate} = +{calculatedPoints} Eco Points
                </span>
              </div>

              {/* Interactive Quick Weight Simulator Presets */}
              <div className="space-y-2 pt-2">
                <p className="text-[10px] text-slate-400 font-mono">Simulate item weight insertion:</p>
                <div className="flex items-center justify-center gap-2">
                  {[0.5, 1.2, 2.4, 4.0, 7.5].map((w) => (
                    <button
                      key={w}
                      onClick={() => setWeightKg(w)}
                      className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition-colors ${
                        weightKg === w
                          ? 'bg-emerald-500 text-slate-950 shadow-xs'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {w} kg
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Deposit Action */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setStep(2)}
                disabled={isDepositing}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Change Category
              </button>

              <button
                onClick={handleStartDeposit}
                disabled={isDepositing || weightKg <= 0}
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-2 shadow-md transition-transform hover:scale-105"
              >
                {isDepositing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Closing Hatch & Depositing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Confirm Disposal (+{calculatedPoints} Points)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: SUCCESS REWARD CELEBRATION & RECEIPT */}
        {step === 4 && (
          <div className="p-6 sm:p-8 space-y-6 text-center animate-fade-in">
            {/* Big Award Graphic */}
            <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-100 border-2 border-emerald-300 flex items-center justify-center text-4xl shadow-md animate-bounce">
              ♻️
            </div>

            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Disposal Verified by SBM Smart Grid
              </span>
              <h4 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                Great Job! You Earned <span className="text-emerald-700">+{earnedPoints} Eco Points</span>
              </h4>
              <p className="text-xs text-slate-500">
                Your disposal of {weightKg} kg {selectedCategory} has been recorded into your Eco Wallet.
              </p>
            </div>

            {/* Official Station Receipt Card */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left max-w-md mx-auto space-y-2 text-xs font-mono">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">RECEIPT TOKEN:</span>
                <span className="font-bold text-slate-900">{receiptToken}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">STATION LOCATION:</span>
                <span className="font-bold text-slate-900 truncate max-w-[200px]">{selectedStation}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">WASTE STREAM:</span>
                <span className="font-bold text-emerald-800 capitalize">{selectedCategory} ({weightKg} kg)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">EST. CO2 AVOIDED:</span>
                <span className="font-bold text-emerald-800">{(weightKg * 2.1).toFixed(2)} kg CO2e</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200">
                <span className="text-slate-500">NEW WALLET BALANCE:</span>
                <span className="font-black text-emerald-700 text-sm">{currentUser.points} XP</span>
              </div>
            </div>

            {/* Action Buttons: Store, Charity, Finish */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenWallet?.();
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
              >
                View Eco Wallet
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenCharity?.();
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <span>💚 Donate Points to Charity</span>
              </button>

              <button
                onClick={handleResetSession}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
              >
                Dispose Another Item
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
