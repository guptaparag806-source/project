'use client';

import React, { useState, useRef } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { PRESET_SAMPLE_ITEMS, PresetSampleItem } from '@/lib/aiClassifier';
import { ScanResultCard } from './ScanResultCard';
import {
  UploadCloud,
  Camera,
  Sparkles,
  Zap,
  CheckCircle,
  RefreshCw,
  ScanLine,
} from 'lucide-react';

interface WasteScannerProps {
  onOpenProofModalForCategory?: (cat: any) => void;
}

export const WasteScanner: React.FC<WasteScannerProps> = ({ onOpenProofModalForCategory }) => {
  const { scanResult, setScanResult, isScanning, performScan, submitDisposalProof } = useAppState();

  const [selectedPreset, setSelectedPreset] = useState<PresetSampleItem | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [customFilePreview, setCustomFilePreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [scanStep, setScanStep] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const startScanSequence = async (nameOrHint: string, presetId?: string) => {
    setScanStep(1);
    setTimeout(() => setScanStep(2), 600);
    setTimeout(() => setScanStep(3), 1300);
    setTimeout(async () => {
      await performScan(nameOrHint, presetId);
      setScanStep(4);
    }, 1900);
  };

  const handlePresetClick = (preset: PresetSampleItem) => {
    setSelectedPreset(preset);
    setCustomFilePreview(preset.image);
    setFileName(preset.name);
    startScanSequence(preset.name, preset.id);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const previewUrl = URL.createObjectURL(file);
      setCustomFilePreview(previewUrl);
      setFileName(file.name);
      setSelectedPreset(null);
      startScanSequence(file.name);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const previewUrl = URL.createObjectURL(file);
      setCustomFilePreview(previewUrl);
      setFileName(file.name);
      setSelectedPreset(null);
      startScanSequence(file.name);
    }
  };

  const resetScanner = () => {
    setScanResult(null);
    setSelectedPreset(null);
    setCustomFilePreview(null);
    setFileName('');
    setScanStep(0);
  };

  const handleLogDisposalFromScan = () => {
    if (!scanResult) return;
    submitDisposalProof({
      category: scanResult.category,
      itemName: scanResult.itemName,
      quantityKg: 1.5,
      image: customFilePreview || 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=80',
      locationName: scanResult.nearestCollectionPoint.name,
    });
    resetScanner();
  };

  return (
    <section id="scanner" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Interactive 3D Waste Scanner</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          What Are You <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Throwing Away?</span>
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-300">
          Upload or take a photo of your waste. Our AI scanner tells you whether it goes in the <strong>Green Bin (Geela)</strong>, <strong>Blue Bin (Sookha)</strong>, or to your <strong>Kabadiwala / E-Waste drop</strong>.
        </p>
      </div>

      {/* Main Scanner Container */}
      <div className="max-w-4xl mx-auto">
        {scanResult && !isScanning ? (
          <ScanResultCard
            result={scanResult}
            onLogDisposal={handleLogDisposalFromScan}
            onReset={resetScanner}
          />
        ) : (
          <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/25 relative overflow-hidden backdrop-blur-xl">
            {/* Top Clean Bar */}
            <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800/80 pb-4 mb-6">
              <span className="flex items-center gap-2 font-medium text-slate-200">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                AI Computer Vision Model v2.4 Active • Drop image below
              </span>
              <span className="text-[11px] font-mono bg-slate-900 px-2.5 py-1 rounded-full text-emerald-400 border border-emerald-500/30">
                +10 XP Base Reward
              </span>
            </div>

            {/* Scanning Viewport / Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-3xl min-h-[260px] sm:min-h-[300px] flex flex-col items-center justify-center p-6 text-center transition-all ${
                dragActive
                  ? 'border-emerald-400 bg-emerald-950/30 shadow-inner'
                  : 'border-slate-700 bg-slate-900/60 hover:border-emerald-500/60'
              }`}
            >
              {isScanning && (
                <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-3xl">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_25px_#10b981] animate-scan-beam" />
                  <div className="absolute inset-0 bg-emerald-500/10 backdrop-blur-[2px]" />
                </div>
              )}

              {customFilePreview ? (
                <div className="relative w-full max-w-sm h-52 rounded-2xl overflow-hidden mb-4 border border-emerald-500/40 shadow-xl">
                  <img
                    src={customFilePreview}
                    alt="Scanned item"
                    className="w-full h-full object-cover"
                  />
                  {isScanning && (
                    <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center gap-2 backdrop-blur-xs">
                      <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
                      <span className="text-xs font-mono text-emerald-300 font-bold uppercase tracking-wider">
                        {scanStep === 1
                          ? '1/3 Uploading Image...'
                          : scanStep === 2
                          ? '2/3 Analyzing Material Composition...'
                          : '3/3 Preparing SWM 2016 Guidelines...'}
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-emerald-950/80 border border-emerald-500/30 flex items-center justify-center mb-3 text-emerald-400 shadow-md">
                  <ScanLine className="w-8 h-8 animate-pulse" />
                </div>
              )}

              {!isScanning ? (
                <>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Drag & Drop your waste photo, or choose a file
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-md">
                    Supports JPG, PNG, WEBP. Instant guidance for milk pouches, chai patti, electronics, cartons & bottles.
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />

                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2"
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>Upload Photo</span>
                    </button>

                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition-all flex items-center gap-2"
                    >
                      <Camera className="w-4 h-4 text-emerald-400" />
                      <span>Camera Scan</span>
                    </button>
                  </div>
                </>
              ) : null}
            </div>

            {/* Quick Sample Presets */}
            <div className="mt-6 pt-5 border-t border-slate-800/80">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                <span>⚡ Test with Real Household Waste Items:</span>
                <span className="text-[10px] text-emerald-400">Click to run AI scan</span>
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {PRESET_SAMPLE_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handlePresetClick(item)}
                    disabled={isScanning}
                    className="p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500 hover:bg-slate-800 text-left transition-all group flex flex-col justify-between space-y-2 hover:scale-102"
                  >
                    <div className="w-full h-16 rounded-xl overflow-hidden bg-slate-800 relative">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                      <span className="absolute bottom-1 right-1 text-sm bg-slate-950/80 rounded px-1">{item.icon}</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white line-clamp-1 group-hover:text-emerald-300">{item.name}</p>
                      <span className="text-[10px] text-slate-400 capitalize font-mono">{item.category}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
