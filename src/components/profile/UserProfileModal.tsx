'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { EcoAvatar3D } from './EcoAvatar3D';
import { EcoPassportCard } from './EcoPassportCard';
import { EcoScoreMeter3D } from './EcoScoreMeter3D';
import { EcoJourneyTimeline } from './EcoJourneyTimeline';
import { EcoStreakCalendar } from './EcoStreakCalendar';
import { EcoGoalsTracker } from './EcoGoalsTracker';
import { EditProfileModal } from './EditProfileModal';
import {
  X,
  User,
  Sparkles,
  Flame,
  Award,
  Calendar,
  MapPin,
  School,
  Phone,
  Mail,
  QrCode,
  Edit3,
  CheckCircle2,
  Clock,
  ShieldCheck,
  TreePine,
  Droplets,
  Zap,
  Box,
  Copy,
  Gift,
  Download,
  Settings,
  Bell,
  Globe,
  Sliders,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Target,
  Trophy,
  Users,
  Compass,
  ArrowRight,
  Camera,
  Check,
  Bot,
  Lock,
  Share2,
} from 'lucide-react';

export const UserProfileModal: React.FC = () => {
  const {
    isProfileModalOpen,
    setIsProfileModalOpen,
    currentUser,
    wasteRecords,
    claimDailyStreak,
    hasClaimedStreakToday,
    updateUserProfile,
    redeemReward,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<
    'identity' | 'passport' | 'journey' | 'achievements' | 'goals' | 'history' | 'settings'
  >('identity');

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedBadgeCelebration, setSelectedBadgeCelebration] = useState<any | null>(null);
  const [shareQrModalOpen, setShareQrModalOpen] = useState(false);

  if (!isProfileModalOpen) return null;

  const userDisposals = wasteRecords.filter((r) => r.userId === currentUser.id || r.userId.includes('parag') || r.userId.includes('usr'));

  const handleBadgeClick = (badge: any) => {
    setSelectedBadgeCelebration(badge);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md">
      <div className="bg-slate-950/95 rounded-3xl max-w-6xl w-full max-h-[94vh] border border-emerald-500/30 shadow-2xl animate-scale-up flex flex-col overflow-hidden text-slate-100 backdrop-blur-xl">
        {/* Top Floating App Bar */}
        <div className="p-4 sm:p-6 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-white text-lg shadow-md">
              ♻️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                  WasteWise Eco Identity
                </span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  Level {currentUser.level}
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-black text-white tracking-tight">
                MY ECO IDENTITY (मेरी पहचान)
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 hover:bg-slate-800 flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Edit Profile</span>
            </button>

            <button
              onClick={() => setIsProfileModalOpen(false)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-colors shadow-xs"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Strip */}
        <div className="bg-slate-900/60 px-4 sm:px-6 border-b border-slate-800 flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: 'identity', label: 'Eco Identity', icon: User },
            { id: 'passport', label: 'Eco Passport', icon: ShieldCheck },
            { id: 'journey', label: 'Eco Journey', icon: Zap },
            { id: 'achievements', label: `Achievements (${currentUser.badges.filter((b) => b.isUnlocked).length}/${currentUser.badges.length})`, icon: Award },
            { id: 'goals', label: `Goals (${currentUser.goals?.length || 5})`, icon: Target },
            { id: 'history', label: `Disposal Log (${userDisposals.length})`, icon: Calendar },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3.5 text-xs font-bold whitespace-nowrap transition-all border-b-2 ${
                  isActive
                    ? 'border-emerald-400 text-emerald-300 bg-slate-900/80 shadow-xs'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-emerald-400" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Viewport */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto flex-1 space-y-6 bg-slate-950">
          {/* TAB 1: MAIN ECO IDENTITY & OVERVIEW */}
          {activeTab === 'identity' && (
            <div className="space-y-6">
              {/* 1. Hero Identity Card */}
              <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 relative overflow-hidden backdrop-blur-xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left: 3D Avatar */}
                  <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
                    <EcoAvatar3D
                      avatarUrl={currentUser.avatar}
                      points={currentUser.points}
                      level={currentUser.level}
                      streak={currentUser.streak}
                      onAvatarUpload={() => setIsEditModalOpen(true)}
                    />
                    <p className="text-[10px] text-slate-400 font-mono mt-1">
                      Interactive 3D Avatar • Hover to rotate
                    </p>
                  </div>

                  {/* Right: Identity Info */}
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                          Level {currentUser.level} • {currentUser.levelName}
                        </span>
                        <span className="text-xs font-mono text-emerald-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                          {currentUser.swachhId}
                        </span>
                      </div>
                      <h2 className="text-3xl font-black text-white">{currentUser.name}</h2>
                      <p className="text-xs font-mono text-slate-400">{currentUser.username} • {currentUser.email}</p>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-medium bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
                      {currentUser.bio}
                    </p>

                    {/* Level Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-400">
                          XP Progress: <strong className="text-emerald-400">{currentUser.points} XP</strong>
                        </span>
                        <span className="text-slate-400">Target: {currentUser.nextLevelTargetXp || 1200} XP</span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-1000"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round((currentUser.points / (currentUser.nextLevelTargetXp || 1200)) * 100)
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Quick Stats Pills */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                      <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 text-center">
                        <p className="text-xl font-black text-emerald-400 font-mono">{currentUser.points}</p>
                        <span className="text-[10px] text-slate-400 font-mono">Eco Points</span>
                      </div>
                      <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 text-center">
                        <p className="text-xl font-black text-amber-400 font-mono">🔥 {currentUser.streak}d</p>
                        <span className="text-[10px] text-slate-400 font-mono">Current Streak</span>
                      </div>
                      <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 text-center">
                        <p className="text-xl font-black text-cyan-400 font-mono">{currentUser.wasteDivertedKg}kg</p>
                        <span className="text-[10px] text-slate-400 font-mono">Diverted</span>
                      </div>
                      <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 text-center">
                        <p className="text-xl font-black text-purple-400 font-mono">#{currentUser.rankCity}</p>
                        <span className="text-[10px] text-slate-400 font-mono">Indore Rank</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. 3D Eco Score Meter & Streak Calendar */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6">
                  <EcoScoreMeter3D
                    score={currentUser.ecoScore}
                    habitsScore={currentUser.ecoScoreHabits}
                    communityScore={currentUser.ecoScoreCommunity}
                    consistencyScore={currentUser.ecoScoreConsistency}
                    missionsScore={currentUser.ecoScoreMissions}
                  />
                </div>

                <div className="lg:col-span-6">
                  <EcoStreakCalendar
                    currentStreak={currentUser.streak}
                    longestStreak={currentUser.longestStreak}
                    lastActiveDate={currentUser.lastActiveDate}
                    onClaimStreak={claimDailyStreak}
                    hasClaimedToday={hasClaimedStreakToday}
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ECO PASSPORT */}
          {activeTab === 'passport' && (
            <EcoPassportCard user={currentUser} />
          )}

          {/* TAB 3: ECO JOURNEY TIMELINE */}
          {activeTab === 'journey' && (
            <EcoJourneyTimeline milestones={currentUser.milestones || []} />
          )}

          {/* TAB 4: ACHIEVEMENTS & BADGES */}
          {activeTab === 'achievements' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Earned Badges & Medals</h3>
                  <p className="text-xs text-slate-400">Unlock official Swachh Bharat holographic achievements</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentUser.badges.map((badge) => (
                  <div
                    key={badge.id}
                    onClick={() => handleBadgeClick(badge)}
                    className={`p-5 rounded-3xl border transition-all flex items-start gap-4 cursor-pointer group ${
                      badge.isUnlocked
                        ? 'bg-slate-900/80 border-emerald-500/40 hover:border-emerald-400'
                        : 'bg-slate-950/40 border-slate-900 opacity-60'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-3xl shrink-0 group-hover:scale-110 transition-transform">
                      {badge.icon}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-white group-hover:text-emerald-300">{badge.title}</h4>
                        {badge.isUnlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{badge.description}</p>
                      <span className="text-[10px] font-mono text-emerald-400 block pt-1">
                        {badge.isUnlocked ? `Unlocked ${badge.unlockedAt}` : 'Locked (In Progress)'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: GOALS */}
          {activeTab === 'goals' && (
            <EcoGoalsTracker goals={currentUser.goals || []} />
          )}

          {/* TAB 6: DISPOSAL HISTORY */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white">Verified Drop-off Logs</h3>
              <div className="space-y-2.5">
                {userDisposals.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-4 text-xs font-mono"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-lg">
                        ♻️
                      </div>
                      <div>
                        <p className="font-bold text-white">{rec.itemName}</p>
                        <p className="text-slate-400 text-[11px]">{rec.locationName} • {rec.timestamp}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-emerald-400 text-sm">+{rec.pointsEarned} XP</span>
                      <span className="block text-[10px] text-slate-500 uppercase">{rec.verificationStatus}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-4 max-w-xl text-xs">
              <h3 className="text-base font-bold text-white">Preferences & Notification Controls</h3>
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span>Push Notifications for Daily Streaks</span>
                  <input type="checkbox" defaultChecked className="toggle-checkbox" />
                </div>
                <div className="flex items-center justify-between">
                  <span>Show Profile on Public City Leaderboard</span>
                  <input type="checkbox" defaultChecked className="toggle-checkbox" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <EditProfileModal
          currentUser={currentUser}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={updateUserProfile}
        />
      )}
    </div>
  );
};
