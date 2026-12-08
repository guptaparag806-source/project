'use client';

import React from 'react';
import { EcoGlobe } from '../3d/EcoGlobe';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Flame,
  Compass,
  Scan,
  Globe,
  Trophy,
  Zap,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Soft Natural Ambient Glowing Orbs */}
      <div className="glow-orb-emerald w-[550px] h-[550px] -top-32 -left-32 opacity-30 pointer-events-none" />
      <div className="glow-orb-cyan w-[450px] h-[450px] top-1/3 -right-32 opacity-25 pointer-events-none" />
      <div className="glow-orb-amber w-[350px] h-[350px] -bottom-20 left-1/3 opacity-20 pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Warm Human-First Master Hero Copy */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left z-20">
          {/* Friendly Greeting & Mission LiFE Badge */}
          <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full bg-[#0a1e22]/90 border border-emerald-500/35 text-emerald-300 text-xs font-sans font-medium tracking-wide shadow-lg shadow-black/40 backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-semibold text-emerald-200">🇮🇳 Swachh Bharat Mission 2.0 • Har Kadam Swachhata Ki Ore</span>
          </div>

          {/* Master Headline with Human Warmth */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.14]">
            Clean Habits.{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
              Real Rewards.
            </span>
            <br />
            A Greener India.
          </h1>

          {/* Emotional Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-xl font-normal leading-relaxed">
            Every milk pouch corner kept intact, every cup of spent chai patti composted, and every old phone safely recycled keeps our drains free, our Safai Mitras safe, and our neighborhood clean.
          </p>

          {/* 5 Official Municipal Waste Streams Quick Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-slate-400 font-sans font-semibold">5 Waste Streams:</span>
            <a href="#categories" className="px-2.5 py-1 rounded-full text-[11px] font-bold bin-tag-green flex items-center gap-1 hover:scale-105 transition-transform">
              <span>🟢</span>
              <span>गीला (Wet Compost)</span>
            </a>
            <a href="#categories" className="px-2.5 py-1 rounded-full text-[11px] font-bold bin-tag-blue flex items-center gap-1 hover:scale-105 transition-transform">
              <span>🔵</span>
              <span>सूखा (Dry Plastic)</span>
            </a>
            <a href="#categories" className="px-2.5 py-1 rounded-full text-[11px] font-bold bin-tag-amber flex items-center gap-1 hover:scale-105 transition-transform">
              <span>🟡</span>
              <span>रद्दी (Paper Raddi)</span>
            </a>
            <a href="#categories" className="px-2.5 py-1 rounded-full text-[11px] font-bold bin-tag-purple flex items-center gap-1 hover:scale-105 transition-transform">
              <span>🟣</span>
              <span>ई-कचरा (E-Waste)</span>
            </a>
            <a href="#categories" className="px-2.5 py-1 rounded-full text-[11px] font-bold bin-tag-red flex items-center gap-1 hover:scale-105 transition-transform">
              <span>🔴</span>
              <span>हानिकारक (Hazard)</span>
            </a>
          </div>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
            <a
              href="#scanner"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold text-sm tracking-wide shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2.5"
            >
              <Scan className="w-4 h-4 stroke-[2.5]" />
              <span>📸 AI कचरा स्कैनर (Scan Waste)</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#knowledge"
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-[#0c2024]/80 hover:bg-[#122c32] border border-emerald-500/30 text-slate-200 font-semibold text-sm hover:text-emerald-300 shadow-md backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>📚 छंटाई गाइड (Sorting Guide)</span>
            </a>
          </div>

          {/* Live Metrics Cards with Human Context */}
          <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-3.5 text-left">
            <div className="bg-[#0b1b1e]/70 p-3.5 rounded-2xl border border-slate-800/90 shadow-sm backdrop-blur-xs">
              <p className="text-2xl font-black text-white font-mono">1,420+</p>
              <p className="text-xs text-slate-400 mt-0.5 font-sans">स्वच्छता साथी (Citizens)</p>
            </div>
            <div className="bg-[#0b1b1e]/70 p-3.5 rounded-2xl border border-slate-800/90 shadow-sm backdrop-blur-xs">
              <p className="text-2xl font-black text-emerald-400 font-mono">8,940 kg</p>
              <p className="text-xs text-slate-400 mt-0.5 font-sans">कचरा डायवर्टेड (Diverted)</p>
            </div>
            <div className="bg-[#0b1b1e]/70 p-3.5 rounded-2xl border border-slate-800/90 shadow-sm backdrop-blur-xs">
              <p className="text-2xl font-black text-amber-400 font-mono">120+ 🌳</p>
              <p className="text-xs text-slate-400 mt-0.5 font-sans">पेड़ लगाए (Trees Planted)</p>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Interactive Eco Globe with Ambient Sunlight Glow */}
        <div className="lg:col-span-6 flex items-center justify-center relative">
          <EcoGlobe />
        </div>
      </div>
    </section>
  );
};
