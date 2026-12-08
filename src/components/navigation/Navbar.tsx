'use client';

import React, { useState, useEffect } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { UserRole } from '@/types';
import {
  Sparkles,
  Flame,
  Shield,
  Building2,
  User,
  RotateCcw,
  Menu,
  X,
  Compass,
  Scan,
  MapPin,
  Trophy,
  Gift,
  HelpCircle,
  Languages,
} from 'lucide-react';

interface NavbarProps {
  onOpenProofModal?: () => void;
  onOpenCoach?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenProofModal, onOpenCoach }) => {
  const {
    currentRole,
    setRole,
    currentUser,
    claimDailyStreak,
    hasClaimedStreakToday,
    resetDemoData,
    openProfileModal,
    updateUserProfile,
  } = useAppState();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHindi = currentUser.preferredLanguage === 'Hindi';
  const isHinglish = currentUser.preferredLanguage === 'Hinglish';

  const navLinks = [
    { label: isHindi ? 'कचरा स्कैन' : isHinglish ? 'Scan Waste' : 'Scan Waste', href: '#scanner', icon: Scan },
    { label: isHindi ? 'छंटाई गाइड' : isHinglish ? 'Sorting Guide' : 'Sorting Guide', href: '#knowledge', icon: HelpCircle },
    { label: isHindi ? 'हॉटस्पॉट मैप' : isHinglish ? 'Radar Map' : 'Disposal Map', href: '#hotspots', icon: MapPin },
    { label: isHindi ? 'इको बैटल' : isHinglish ? 'Eco Battle' : 'Eco Battle', href: '#battle', icon: Trophy },
    { label: isHindi ? 'मिशन' : isHinglish ? 'Missions' : 'Missions', href: '#missions', icon: Compass },
    { label: isHindi ? 'रिवॉर्ड्स' : isHinglish ? 'Rewards' : 'Rewards', href: '#rewards', icon: Gift },
    { label: isHindi ? 'प्रभाव' : isHinglish ? 'Impact' : 'Impact', href: '#impact', icon: Sparkles },
    { label: isHindi ? 'लीडरबोर्ड' : isHinglish ? 'Leaderboard' : 'Leaderboard', href: '#leaderboard', icon: Trophy },
  ];

  const handleLanguageChange = (lang: 'English' | 'Hindi' | 'Hinglish') => {
    updateUserProfile({ preferredLanguage: lang });
    setLangDropdownOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/85 backdrop-blur-xl border-b border-emerald-500/20 py-3 shadow-2xl shadow-black/40'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform border border-emerald-400/30">
            <span className="text-xl">♻️</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                WasteWise
              </span>
              <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-950/90 text-emerald-400 border border-emerald-500/40">
                🇮🇳 SBM 2.0
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block font-mono">Smart Waste & Swachh Rewards</p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 border border-slate-800 shadow-inner rounded-full px-3 py-1.5 backdrop-blur-md">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-emerald-400 hover:bg-emerald-950/40 rounded-full transition-all"
              >
                <Icon className="w-3.5 h-3.5 text-emerald-400" />
                {link.label}
              </a>
            );
          })}

          <button
            onClick={openProfileModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-emerald-300 bg-emerald-950/80 hover:bg-emerald-900/90 border border-emerald-500/40 rounded-full transition-all ml-1"
          >
            <User className="w-3.5 h-3.5 text-emerald-400" />
            <span>My Profile</span>
          </button>
        </nav>

        {/* Right Side Widgets: Language, XP Badge, Streak, Role Switcher, Avatar */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Quick Language Toggle Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-bold text-slate-200 hover:border-emerald-500/50 transition-all shadow-xs backdrop-blur-md"
              title="Change Language (भाषा बदलें)"
            >
              <Languages className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[11px]">
                {currentUser.preferredLanguage === 'Hindi' ? '🇮🇳 हिन्दी' : currentUser.preferredLanguage === 'Hinglish' ? '💬 Hinglish' : '🇬🇧 EN'}
              </span>
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-slate-900/95 rounded-2xl p-1.5 border border-slate-700 shadow-2xl z-50 animate-scale-up backdrop-blur-xl">
                <div className="px-2.5 py-1.5 border-b border-slate-800 mb-1">
                  <p className="text-[10px] uppercase font-mono text-slate-400 font-bold">Select Language</p>
                </div>
                {[
                  { id: 'Hindi', label: '🇮🇳 हिन्दी (Hindi)' },
                  { id: 'Hinglish', label: '💬 Hinglish (मिक्स)' },
                  { id: 'English', label: '🇬🇧 English' },
                ].map((l) => (
                  <button
                    key={l.id}
                    onClick={() => handleLanguageChange(l.id as any)}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-xl text-left transition-all ${
                      currentUser.preferredLanguage === l.id
                        ? 'bg-emerald-950/80 text-emerald-300 font-bold border border-emerald-500/30'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{l.label}</span>
                    {currentUser.preferredLanguage === l.id && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* XP & Streak Widget (for Citizen) */}
          {currentRole === 'citizen' && (
            <>
              <button
                onClick={claimDailyStreak}
                title={hasClaimedStreakToday ? 'Streak active for today' : 'Click to claim daily Swachh streak bonus!'}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${
                  hasClaimedStreakToday
                    ? 'bg-amber-950/60 border-amber-500/40 text-amber-300'
                    : 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/30 animate-pulse hover:scale-105'
                }`}
              >
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span>{currentUser.streak}d</span>
              </button>

              <button
                onClick={openProfileModal}
                className="hidden sm:flex items-center gap-1.5 bg-emerald-950/70 border border-emerald-500/40 px-3.5 py-1.5 rounded-full hover:bg-emerald-900/80 transition-all text-white shadow-xs backdrop-blur-md"
                title="View Eco Profile"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-xs font-black text-emerald-300">{currentUser.points.toLocaleString()}</span>
                <span className="text-[10px] text-emerald-400 font-mono">XP</span>
              </button>
            </>
          )}

          {/* Quick Role Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-semibold text-slate-200 hover:border-emerald-500/50 transition-all shadow-xs backdrop-blur-md"
            >
              {currentRole === 'citizen' && <User className="w-3.5 h-3.5 text-emerald-400" />}
              {currentRole === 'partner' && <Building2 className="w-3.5 h-3.5 text-emerald-400" />}
              {currentRole === 'admin' && <Shield className="w-3.5 h-3.5 text-emerald-400" />}
              <span className="capitalize hidden md:inline font-mono">
                {currentRole === 'citizen' ? 'Citizen' : currentRole === 'partner' ? 'Partner' : 'Admin'}
              </span>
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-slate-900/95 rounded-2xl p-2 border border-slate-700 shadow-2xl z-50 animate-scale-up backdrop-blur-xl">
                <div className="px-3 py-2 border-b border-slate-800 mb-1">
                  <p className="text-[10px] uppercase font-mono text-slate-400 font-bold">Switch Persona</p>
                </div>
                {(['citizen', 'partner', 'admin'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRole(r);
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-xl text-left transition-all ${
                      currentRole === r
                        ? 'bg-emerald-950/80 text-emerald-300 font-bold border border-emerald-500/30'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-2 capitalize">
                      {r === 'citizen' ? '👤 Citizen' : r === 'partner' ? '🏢 Collection Hub' : '🛡️ Administrator'}
                    </span>
                    {currentRole === r && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
                  </button>
                ))}

                <div className="border-t border-slate-800 mt-2 pt-2">
                  <button
                    onClick={() => {
                      resetDemoData();
                      setRoleDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 rounded-lg transition-all"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset Demo State
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Avatar Button */}
          <button
            onClick={openProfileModal}
            className="w-9 h-9 rounded-full ring-2 ring-emerald-500/40 hover:ring-emerald-400 overflow-hidden bg-slate-800 flex items-center justify-center transition-all hover:scale-105 shadow-md"
            title="Open Eco Identity"
          >
            {currentUser.avatar ? (
              <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-sm font-bold text-emerald-400">{currentUser.name.charAt(0)}</span>
            )}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-emerald-400"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-t border-slate-800 px-4 pt-3 pb-6 mt-3 space-y-2 shadow-2xl backdrop-blur-xl">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openProfileModal();
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 mb-2 shadow-md"
          >
            <User className="w-4 h-4" />
            <span>View My Eco Identity</span>
          </button>

          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-emerald-400"
              >
                <Icon className="w-4 h-4 text-emerald-400" />
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};
