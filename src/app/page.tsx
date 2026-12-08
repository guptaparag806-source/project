'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { Navbar } from '@/components/navigation/Navbar';
import { CommunityLiveTicker } from '@/components/common/CommunityLiveTicker';
import { HeroSection } from '@/components/hero/HeroSection';
import { WasteScanner } from '@/components/scanner/WasteScanner';
import { WhereShouldIThrowThis } from '@/components/knowledge/WhereShouldIThrowThis';
import { GroundVoicesSection } from '@/components/knowledge/GroundVoicesSection';
import { CategoryGrid3D } from '@/components/knowledge/CategoryGrid3D';
import { EcoPointsHub } from '@/components/gamification/EcoPointsHub';
import { EcoBattleSection } from '@/components/gamification/EcoBattleSection';
import { CommunityMissions } from '@/components/gamification/CommunityMissions';
import { Leaderboard } from '@/components/gamification/Leaderboard';
import { HotspotMap } from '@/components/map/HotspotMap';
import { RewardsMarketplace } from '@/components/rewards/RewardsMarketplace';
import { PersonalImpact } from '@/components/impact/PersonalImpact';
import { PartnerPortal } from '@/components/portals/PartnerPortal';
import { AdminDashboard } from '@/components/portals/AdminDashboard';
import { EcoCoachDrawer } from '@/components/ai/EcoCoachDrawer';
import { DisposalProofModal } from '@/components/common/DisposalProofModal';
import { UserProfileModal } from '@/components/profile/UserProfileModal';
import { ConfettiCelebration } from '@/components/common/ConfettiCelebration';
import { X, CheckCircle2, AlertCircle, Info, Sparkles } from 'lucide-react';

export default function Home() {
  const { currentRole, toasts, dismissToast } = useAppState();
  const [proofModalOpen, setProofModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#050c0e] text-slate-100 relative selection:bg-emerald-500 selection:text-slate-950">
      {/* Floating Navigation Header */}
      <Navbar onOpenProofModal={() => setProofModalOpen(true)} />

      {/* Main Content View Switcher Based on Active Role */}
      {currentRole === 'partner' ? (
        <PartnerPortal />
      ) : currentRole === 'admin' ? (
        <AdminDashboard />
      ) : (
        /* Full Citizen Experience */
        <div className="relative z-10 space-y-6">
          {/* 1. Hero Section */}
          <HeroSection />

          {/* 2. Live Ground Pulse Ticker */}
          <CommunityLiveTicker />

          {/* 3. Interactive AI Waste Scanner */}
          <WasteScanner onOpenProofModalForCategory={() => setProofModalOpen(true)} />

          {/* 4. "Where Should I Throw This?" Search & Guide */}
          <WhereShouldIThrowThis />

          {/* 5. Ground Voices & Safai Mitra Stories */}
          <GroundVoicesSection />

          {/* 6. 8 Core Waste Streams */}
          <CategoryGrid3D />

          {/* 7. Gamification Hub: 3D Energy Ring, Level Path, Streaks */}
          <EcoPointsHub />

          {/* 8. Inter-Campus Eco Battle */}
          <EcoBattleSection />

          {/* 9. Community Missions & Challenges */}
          <CommunityMissions />

          {/* 10. Interactive Waste Hotspots & Collection Map */}
          <HotspotMap />

          {/* 11. Rewards Marketplace */}
          <RewardsMarketplace />

          {/* 12. Personal & Environmental Impact Dashboard */}
          <PersonalImpact />

          {/* 13. Multi-Scope Leaderboard (City, Ward, National) */}
          <Leaderboard />
        </div>
      )}

      {/* User Profile & 3D Eco Identity Modal */}
      <UserProfileModal />

      {/* Floating AI Assistant EcoCoach 🤖 (Bilingual Hindi / English) */}
      <EcoCoachDrawer />

      {/* Log Disposal Proof Modal */}
      <DisposalProofModal
        isOpen={proofModalOpen}
        onClose={() => setProofModalOpen(false)}
      />

      {/* Particle Confetti Celebration Engine */}
      <ConfettiCelebration />

      {/* Toast Notification Stack */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto p-4 rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl backdrop-blur-xl flex items-start gap-3 transition-all animate-slide-in text-slate-100"
          >
            {t.type === 'celebration' && <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
            {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
            {t.type === 'warning' && <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />}
            {t.type === 'info' && <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />}

            <div className="flex-1 text-xs">
              <h4 className="font-bold text-white text-sm">{t.title}</h4>
              <p className="mt-0.5 text-slate-300 leading-snug">{t.message}</p>
            </div>

            <button
              onClick={() => dismissToast(t.id)}
              className="text-slate-400 hover:text-slate-200 p-1 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Futuristic Sci-Fi WasteWise Eco Footer */}
      <footer className="mt-20 border-t border-slate-800/80 bg-slate-950/80 py-12 px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-400 space-y-4 backdrop-blur-md">
        <div className="flex items-center justify-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/25">
            <span className="text-base">♻️</span>
          </div>
          <span className="font-black text-white text-lg tracking-tight">WasteWise</span>
          <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
            Eco 2.0
          </span>
        </div>
        <p className="max-w-md mx-auto text-slate-300">
          “Don’t Just Throw It. Know It. Sort It. Earn It.” • AI-Powered Smart Waste Management, Gamification & Eco Rewards
        </p>
        <p className="text-[11px] text-slate-500 font-mono">
          © 2026 WasteWise. Swachh Bharat Mission 2.0 • SWM Rules 2016 Compliant • Built for Indian Circular Economy
        </p>
      </footer>
    </main>
  );
}
