'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import {
  QrCode,
  Radio,
  ShieldCheck,
  Download,
  Share2,
  Copy,
  Check,
  X,
  Sparkles,
  Zap,
} from 'lucide-react';

interface MyQRModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStation?: () => void;
}

export const MyQRModal: React.FC<MyQRModalProps> = ({
  isOpen,
  onClose,
  onOpenStation,
}) => {
  const { currentUser } = useAppState();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const qrToken = currentUser.qrToken || 'ECLP-SEC-98421-IN';

  const copyToken = () => {
    navigator.clipboard.writeText(qrToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden animate-scale-up text-slate-900 my-auto text-center">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-base">
              📲
            </div>
            <h3 className="text-base font-black tracking-tight">My EcoLoop Digital QR Pass</h3>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* QR Body Card */}
        <div className="p-6 space-y-5">
          {/* User Info Capsule */}
          <div className="flex items-center justify-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="w-12 h-12 rounded-2xl overflow-hidden ring-2 ring-emerald-500 shadow-xs">
              <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-black text-slate-900">{currentUser.name}</h4>
              <p className="text-xs font-mono text-emerald-700">{currentUser.username}</p>
              <span className="text-[10px] text-slate-500 font-mono">
                Level {currentUser.level} • {currentUser.points} XP Available
              </span>
            </div>
          </div>

          {/* Big QR Code Display Box */}
          <div className="p-6 bg-slate-50 rounded-3xl border-2 border-emerald-400/50 inline-block shadow-inner relative group">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-md">
              {/* High-visibility large QR Code */}
              <QrCode className="w-44 h-44 text-slate-900 mx-auto" />
            </div>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-mono text-emerald-800 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Token: {qrToken}</span>
            </div>
          </div>

          {/* NFC Tap Capability Indicator */}
          <div className="p-3 rounded-2xl bg-cyan-50 border border-cyan-200 text-cyan-950 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2 text-left">
              <Radio className="w-4 h-4 text-cyan-600 animate-pulse shrink-0" />
              <div>
                <p className="font-bold">Contactless NFC Card Active</p>
                <p className="text-[10px] text-cyan-800 font-mono">Tag ID: {currentUser.nfcId || 'NFC-8821-IND'}</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded bg-cyan-200 text-cyan-900 text-[10px] font-bold">
              READY
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={copyToken}
              className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
              <span>{copied ? 'Copied!' : 'Copy Token'}</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenStation?.();
              }}
              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Test at Smart Bin</span>
            </button>
          </div>

          <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
            🔒 Cryptographically signed EcoLoop token. Never exposes passwords or sensitive account details.
          </p>
        </div>
      </div>
    </div>
  );
};
