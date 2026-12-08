'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { Building2, QrCode, CheckCircle2, XCircle, Clock, ShieldCheck, RefreshCw, BarChart2 } from 'lucide-react';

export const PartnerPortal: React.FC = () => {
  const { wasteRecords, verifyDisposalRecord, collectionPoints, updateBinCapacity, currentUser } =
    useAppState();

  const [qrInput, setQrInput] = useState('');
  const [selectedHub, setSelectedHub] = useState(collectionPoints[0]);

  const pendingRecords = wasteRecords.filter((r) => r.verificationStatus === 'pending');
  const verifiedRecords = wasteRecords.filter((r) => r.verificationStatus === 'verified');

  const handleManualQrVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qrInput.trim()) return;

    const matched = wasteRecords.find(
      (r) => r.qrCodeToken.toLowerCase() === qrInput.trim().toLowerCase()
    );

    if (matched) {
      verifyDisposalRecord(matched.id, 'verified');
      setQrInput('');
    } else {
      alert('Invalid or already verified QR Token.');
    }
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 text-white">
      {/* Partner Banner */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-sky-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-sky-950/80 border border-sky-500/40 flex items-center justify-center text-3xl shadow-md">
            🏢
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase text-sky-400 font-bold">
                Collection Partner Console
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-emerald-950 text-emerald-300 font-bold border border-emerald-500/30">
                Station ID: #GL-882
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">{currentUser.name}</h2>
            <p className="text-xs text-slate-400 mt-1 font-mono">Authorized municipal waste receipt & QR verification terminal</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl text-center min-w-[105px]">
            <p className="text-xs text-slate-400 font-mono">Pending</p>
            <p className="text-xl font-black text-amber-400 font-mono">{pendingRecords.length}</p>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl text-center min-w-[105px]">
            <p className="text-xs text-slate-400 font-mono">Verified</p>
            <p className="text-xl font-black text-emerald-400 font-mono">{verifiedRecords.length}</p>
          </div>
        </div>
      </div>

      {/* Verification Terminal & Bin Capacity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Quick QR Scanner Terminal */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-5">
          <div className="flex items-center gap-3">
            <QrCode className="w-6 h-6 text-sky-400" />
            <div>
              <h3 className="text-base font-bold text-white">QR Code Verification Terminal</h3>
              <p className="text-xs text-slate-400">Scan citizen drop-off voucher to credit XP points</p>
            </div>
          </div>

          <form onSubmit={handleManualQrVerify} className="space-y-3.5">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Citizen QR Token ID
              </label>
              <input
                type="text"
                placeholder="e.g. WW-QR-9824 or paste token"
                value={qrInput}
                onChange={(e) => setQrInput(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-sky-500 font-mono"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-lg shadow-sky-600/25 transition-colors"
            >
              Verify Receipt & Release Points
            </button>
          </form>

          {/* Pending Review List */}
          <div className="space-y-2 pt-2">
            <p className="text-xs font-mono uppercase text-slate-400">Recent Citizen Submissions</p>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {pendingRecords.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs font-mono"
                >
                  <div>
                    <p className="font-bold text-white">{rec.userName}</p>
                    <p className="text-slate-400 text-[11px]">{rec.itemName} ({rec.quantityKg} kg)</p>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => verifyDisposalRecord(rec.id, 'verified')}
                      className="px-2.5 py-1 rounded bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400"
                    >
                      Verify
                    </button>
                    <button
                      onClick={() => verifyDisposalRecord(rec.id, 'rejected')}
                      className="px-2 py-1 rounded bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Bin Capacity & Collection Status */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-emerald-400" />
              <span>Real-Time Bin Capacity Status</span>
            </h3>
            <span className="text-xs font-mono text-emerald-400 font-bold bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
              Live Sensor Telemetry
            </span>
          </div>

          <div className="space-y-4">
            {collectionPoints.map((cp) => (
              <div
                key={cp.id}
                className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2"
              >
                <div className="flex justify-between text-xs font-mono">
                  <span className="font-bold text-white">{cp.name}</span>
                  <span
                    className={`font-bold ${
                      cp.currentCapacityPercent > 80
                        ? 'text-rose-400'
                        : cp.currentCapacityPercent > 50
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {cp.currentCapacityPercent}% Full
                  </span>
                </div>

                <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      cp.currentCapacityPercent > 80
                        ? 'bg-rose-500'
                        : cp.currentCapacityPercent > 50
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${cp.currentCapacityPercent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400 font-mono">
                  <span>Accepted: {cp.acceptedCategories.join(', ')}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateBinCapacity(cp.id, Math.max(0, cp.currentCapacityPercent - 20))}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                    >
                      Empty 20%
                    </button>
                    <button
                      onClick={() => updateBinCapacity(cp.id, Math.min(100, cp.currentCapacityPercent + 20))}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                    >
                      Add 20%
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
