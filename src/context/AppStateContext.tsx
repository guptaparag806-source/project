'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  UserProfile,
  UserRole,
  WasteRecord,
  CollectionPoint,
  CommunityMission,
  EcoBattleTeam,
  RewardItem,
  RedeemedReward,
  HotspotReport,
  ChatMessage,
  WasteCategoryType,
  AIClassificationResult,
  CharityOrganization,
  CharityDonationRecord,
  WalletTransaction,
  PointRuleConfig,
} from '@/types';
import {
  INITIAL_CITIZEN_USER,
  INITIAL_PARTNER_USER,
  INITIAL_ADMIN_USER,
  INITIAL_COLLECTION_POINTS,
  INITIAL_MISSIONS,
  INITIAL_ECO_BATTLE_TEAMS,
  INITIAL_REWARDS,
  INITIAL_HOTSPOTS,
  INITIAL_DISPOSAL_RECORDS,
  ECO_LEVELS,
} from '@/lib/mockData';
import { INITIAL_CHARITIES, INITIAL_CHARITY_DONATIONS } from '@/lib/charityData';
import { INITIAL_WALLET_TRANSACTIONS, DEFAULT_POINT_RULES } from '@/lib/walletData';
import { analyzeWasteImage } from '@/lib/aiClassifier';
import { generateEcoCoachAnswer } from '@/lib/ecoCoachAI';

interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'celebration';
}

interface AppStateContextType {
  // Role & Authentication
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  currentUser: UserProfile;

  // Data Collections
  wasteRecords: WasteRecord[];
  collectionPoints: CollectionPoint[];
  missions: CommunityMission[];
  ecoBattles: EcoBattleTeam[];
  rewards: RewardItem[];
  charities: CharityOrganization[];
  charityDonations: CharityDonationRecord[];
  walletTransactions: WalletTransaction[];
  pointRules: PointRuleConfig;
  hotspots: HotspotReport[];
  chatMessages: ChatMessage[];

  // Interactive Actions
  scanResult: AIClassificationResult | null;
  setScanResult: (result: AIClassificationResult | null) => void;
  isScanning: boolean;
  setIsScanning: (scanning: boolean) => void;
  performScan: (hintOrFile: string, presetId?: string) => Promise<AIClassificationResult>;

  // Gamification Actions
  addPoints: (amount: number, reason: string) => void;
  claimDailyStreak: () => void;
  hasClaimedStreakToday: boolean;
  joinMission: (missionId: string) => void;
  joinEcoBattleTeam: (teamId: string) => void;
  userTeamId: string;

  // Smart Station & Disposal Workflow
  recordStationDisposal: (data: {
    category: WasteCategoryType;
    quantityKg: number;
    pointsEarned: number;
    stationName: string;
    receiptToken: string;
  }) => void;
  submitDisposalProof: (data: {
    category: WasteCategoryType;
    itemName: string;
    quantityKg: number;
    image: string;
    locationName: string;
    partnerId?: string;
  }) => WasteRecord;
  verifyDisposalRecord: (recordId: string, status: 'verified' | 'rejected') => void;

  // Charity Donation Workflow
  donatePointsToCharity: (charityId: string, points: number, certificateId: string) => boolean;

  // Rewards Workflow
  redeemReward: (rewardId: string) => boolean;

  // Admin Config
  updatePointRules: (newRules: Partial<PointRuleConfig>) => void;
  updateBinCapacity: (pointId: string, newCapacity: number) => void;
  createMission: (mission: Omit<CommunityMission, 'id' | 'currentKg' | 'participantsCount' | 'status'>) => void;

  // Hotspots Workflow
  reportHotspot: (data: {
    title: string;
    locationName: string;
    lat: number;
    lng: number;
    severity: 'low' | 'medium' | 'high';
    category: WasteCategoryType;
    description: string;
    imageUrl: string;
  }) => void;
  upvoteHotspot: (hotspotId: string) => void;
  updateHotspotStatus: (hotspotId: string, status: HotspotReport['status']) => void;

  // EcoCoach AI
  sendCoachMessage: (text: string) => void;
  isCoachThinking: boolean;

  // Notifications & Celebrations
  toasts: ToastNotification[];
  dismissToast: (id: string) => void;
  showToast: (title: string, message: string, type?: ToastNotification['type']) => void;
  confettiTrigger: number;
  triggerConfetti: () => void;

  // Modals Controls
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;
  openProfileModal: () => void;

  isStationModalOpen: boolean;
  setIsStationModalOpen: (open: boolean) => void;
  openStationModal: () => void;

  isWalletModalOpen: boolean;
  setIsWalletModalOpen: (open: boolean) => void;
  openWalletModal: () => void;

  isMyQRModalOpen: boolean;
  setIsMyQRModalOpen: (open: boolean) => void;
  openMyQRModal: () => void;

  updateUserProfile: (data: Partial<UserProfile>) => void;
  resetDemoData: () => void;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRoleState] = useState<UserRole>('citizen');
  const [citizenUser, setCitizenUser] = useState<UserProfile>(INITIAL_CITIZEN_USER);
  const [partnerUser, setPartnerUser] = useState<UserProfile>(INITIAL_PARTNER_USER);
  const [adminUser, setAdminUser] = useState<UserProfile>(INITIAL_ADMIN_USER);

  const [wasteRecords, setWasteRecords] = useState<WasteRecord[]>(INITIAL_DISPOSAL_RECORDS);
  const [collectionPoints, setCollectionPoints] = useState<CollectionPoint[]>(INITIAL_COLLECTION_POINTS);
  const [missions, setMissions] = useState<CommunityMission[]>(INITIAL_MISSIONS);
  const [ecoBattles, setEcoBattles] = useState<EcoBattleTeam[]>(INITIAL_ECO_BATTLE_TEAMS);
  const [rewards, setRewards] = useState<RewardItem[]>(INITIAL_REWARDS);
  const [charities, setCharities] = useState<CharityOrganization[]>(INITIAL_CHARITIES);
  const [charityDonations, setCharityDonations] = useState<CharityDonationRecord[]>(INITIAL_CHARITY_DONATIONS);
  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>(INITIAL_WALLET_TRANSACTIONS);
  const [pointRules, setPointRules] = useState<PointRuleConfig>(DEFAULT_POINT_RULES);
  const [hotspots, setHotspots] = useState<HotspotReport[]>(INITIAL_HOTSPOTS);

  const [userTeamId, setUserTeamId] = useState<string>('team-vikrant');
  const [hasClaimedStreakToday, setHasClaimedStreakToday] = useState<boolean>(false);

  const [scanResult, setScanResult] = useState<AIClassificationResult | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  // Modals state
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isStationModalOpen, setIsStationModalOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isMyQRModalOpen, setIsMyQRModalOpen] = useState(false);

  // Notifications & Confetti
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [confettiTrigger, setConfettiTrigger] = useState<number>(0);

  // EcoCoach AI
  const [isCoachThinking, setIsCoachThinking] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'ecocoach',
      text: 'Namaste! 🙏 I am **EcoCoach AI**, your personal guide for smart waste recycling, EcoLoop points, station drop-offs, and charity giving. How can I help you today?',
      timestamp: '10:00 AM',
      actionButton: {
        label: '📸 Scan Waste Now',
        actionType: 'open_scanner',
      },
    },
  ]);

  // Load from local storage if available
  useEffect(() => {
    try {
      const savedCitizen = localStorage.getItem('ecoloop_citizen_user');
      if (savedCitizen) {
        setCitizenUser(JSON.parse(savedCitizen));
      }
      const savedStreak = localStorage.getItem('ecoloop_streak_claimed');
      if (savedStreak === new Date().toISOString().slice(0, 10)) {
        setHasClaimedStreakToday(true);
      }
    } catch {
      // Ignore local storage error in SSR
    }
  }, []);

  const saveUserData = (updated: UserProfile) => {
    setCitizenUser(updated);
    try {
      localStorage.setItem('ecoloop_citizen_user', JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const showToast = (title: string, message: string, type: ToastNotification['type'] = 'info') => {
    const newToast: ToastNotification = {
      id: `toast-${Date.now()}-${Math.random()}`,
      title,
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      dismissToast(newToast.id);
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const triggerConfetti = () => {
    setConfettiTrigger((prev) => prev + 1);
  };

  const setRole = (role: UserRole) => {
    setCurrentRoleState(role);
    showToast(
      'Role Switched 🔄',
      `Switched view to ${role === 'citizen' ? 'Citizen Eco Identity' : role === 'partner' ? 'Collection Hub Partner' : 'City Admin Console'}.`,
      'info'
    );
  };

  const currentUser = currentRole === 'citizen' ? citizenUser : currentRole === 'partner' ? partnerUser : adminUser;

  // Level Progression Calculation
  const recalculateLevel = (currentXp: number): { level: number; levelName: string; xpToNext: number; targetXp: number } => {
    let currentLvl = ECO_LEVELS[0];
    let nextLvl = ECO_LEVELS[1];

    for (let i = 0; i < ECO_LEVELS.length; i++) {
      if (currentXp >= ECO_LEVELS[i].minXp) {
        currentLvl = ECO_LEVELS[i];
        nextLvl = ECO_LEVELS[i + 1] || ECO_LEVELS[i];
      }
    }

    const xpToNext = Math.max(0, nextLvl.minXp - currentXp);
    return {
      level: currentLvl.level,
      levelName: currentLvl.name,
      xpToNext,
      targetXp: nextLvl.minXp,
    };
  };

  const addPoints = (amount: number, reason: string) => {
    const newTotal = citizenUser.points + amount;
    const levelInfo = recalculateLevel(newTotal);

    const updatedUser: UserProfile = {
      ...citizenUser,
      points: newTotal,
      level: levelInfo.level,
      levelName: levelInfo.levelName,
      xpToNextLevel: levelInfo.xpToNext,
      nextLevelTargetXp: levelInfo.targetXp,
    };

    saveUserData(updatedUser);
    triggerConfetti();
    showToast(`+${amount} Eco Points! 🎉`, reason, 'celebration');
  };

  const claimDailyStreak = () => {
    if (hasClaimedStreakToday) {
      showToast('Streak Already Logged! 🔥', 'You have already checked in today. Keep up the habit tomorrow!', 'info');
      return;
    }

    const newStreak = citizenUser.streak + 1;
    const bonusXp = 10;
    const newTotal = citizenUser.points + bonusXp;
    const levelInfo = recalculateLevel(newTotal);

    const newTx: WalletTransaction = {
      id: `tx-strk-${Date.now()}`,
      type: 'streak_bonus',
      amount: bonusXp,
      timestamp: 'Just now',
      title: 'Daily Streak Maintained',
      description: `${newStreak}-Day Eco Streak check-in bonus`,
      category: 'streak',
      status: 'completed',
      referenceId: `STRK-D${newStreak}`,
      icon: '🔥',
    };

    setWalletTransactions((prev) => [newTx, ...prev]);

    const updatedUser: UserProfile = {
      ...citizenUser,
      streak: newStreak,
      longestStreak: Math.max(newStreak, citizenUser.longestStreak),
      points: newTotal,
      level: levelInfo.level,
      levelName: levelInfo.levelName,
      xpToNextLevel: levelInfo.xpToNext,
      nextLevelTargetXp: levelInfo.targetXp,
      lastActiveDate: new Date().toISOString().slice(0, 10),
    };

    saveUserData(updatedUser);
    setHasClaimedStreakToday(true);

    try {
      localStorage.setItem('ecoloop_streak_claimed', new Date().toISOString().slice(0, 10));
    } catch {
      // Ignore
    }

    triggerConfetti();
    showToast(`🔥 ${newStreak}-Day Streak! (+${bonusXp} XP)`, 'Daily environmental consistency bonus added to Eco Wallet!', 'celebration');
  };

  // Smart Station Disposal
  const recordStationDisposal = (data: {
    category: WasteCategoryType;
    quantityKg: number;
    pointsEarned: number;
    stationName: string;
    receiptToken: string;
  }) => {
    const newPoints = citizenUser.points + data.pointsEarned;
    const newDiverted = citizenUser.wasteDivertedKg + data.quantityKg;
    const levelInfo = recalculateLevel(newPoints);

    // Create Waste Record
    const newRecord: WasteRecord = {
      id: `rec-stn-${Date.now()}`,
      userId: citizenUser.id,
      userName: citizenUser.name,
      category: data.category,
      itemName: `Smart Station Drop (${data.quantityKg} kg ${data.category})`,
      quantityKg: data.quantityKg,
      pointsEarned: data.pointsEarned,
      timestamp: 'Just now',
      image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=80',
      verificationStatus: 'verified',
      locationName: data.stationName,
      qrCodeToken: data.receiptToken,
    };

    setWasteRecords((prev) => [newRecord, ...prev]);

    // Create Wallet Transaction
    const newTx: WalletTransaction = {
      id: `tx-stn-${Date.now()}`,
      type: 'disposal_reward',
      amount: data.pointsEarned,
      timestamp: 'Just now',
      title: 'Smart Waste Station Drop',
      description: `Recycled ${data.quantityKg} kg ${data.category} at ${data.stationName}`,
      category: data.category,
      status: 'completed',
      referenceId: data.receiptToken,
      icon: '🤖',
    };

    setWalletTransactions((prev) => [newTx, ...prev]);

    const updatedUser: UserProfile = {
      ...citizenUser,
      points: newPoints,
      wasteDivertedKg: parseFloat(newDiverted.toFixed(1)),
      correctDisposalsCount: citizenUser.correctDisposalsCount + 1,
      level: levelInfo.level,
      levelName: levelInfo.levelName,
      xpToNextLevel: levelInfo.xpToNext,
      nextLevelTargetXp: levelInfo.targetXp,
    };

    saveUserData(updatedUser);
    showToast(`+${data.pointsEarned} Eco Points Credited! ♻️`, `Smart Station verified ${data.quantityKg} kg ${data.category} drop!`, 'celebration');
  };

  // Charity Point Donation
  const donatePointsToCharity = (charityId: string, points: number, certificateId: string): boolean => {
    if (citizenUser.points < points || points <= 0) {
      showToast('Insufficient Points', 'You do not have enough Eco Points for this donation.', 'warning');
      return false;
    }

    const charity = charities.find((c) => c.id === charityId);
    if (!charity) return false;

    const remainingPoints = citizenUser.points - points;
    const newDonatedTotal = (citizenUser.charityDonatedPoints || 0) + points;
    const levelInfo = recalculateLevel(remainingPoints);

    // Update Charity Raised Total
    setCharities((prev) =>
      prev.map((c) =>
        c.id === charityId
          ? {
              ...c,
              raisedPoints: c.raisedPoints + points,
              donorCount: c.donorCount + 1,
            }
          : c
      )
    );

    // Create Donation Record
    const newDonationRecord: CharityDonationRecord = {
      id: `don-${Date.now()}`,
      userId: citizenUser.id,
      userName: citizenUser.name,
      charityId: charity.id,
      charityName: charity.name,
      charityCategory: charity.category,
      pointsDonated: points,
      timestamp: 'Just now',
      certificateId,
      impactGenerated: `Donated ${points} Eco Points toward ${charity.name}`,
    };

    setCharityDonations((prev) => [newDonationRecord, ...prev]);

    // Create Wallet Transaction
    const newTx: WalletTransaction = {
      id: `tx-don-${Date.now()}`,
      type: 'charity_donation',
      amount: -points,
      timestamp: 'Just now',
      title: `Donation: ${charity.name}`,
      description: `Certificate #${certificateId}`,
      category: 'charity',
      status: 'completed',
      referenceId: certificateId,
      icon: '💚',
    };

    setWalletTransactions((prev) => [newTx, ...prev]);

    const updatedUser: UserProfile = {
      ...citizenUser,
      points: remainingPoints,
      charityDonatedPoints: newDonatedTotal,
      charityDonationsCount: (citizenUser.charityDonationsCount || 0) + 1,
      level: levelInfo.level,
      levelName: levelInfo.levelName,
      xpToNextLevel: levelInfo.xpToNext,
      nextLevelTargetXp: levelInfo.targetXp,
    };

    saveUserData(updatedUser);
    showToast(`Donation Successful! 💚`, `Donated ${points} Eco Points to ${charity.name}`, 'celebration');
    return true;
  };

  // Rewards Store Redemption
  const redeemReward = (rewardId: string): boolean => {
    const item = rewards.find((r) => r.id === rewardId);
    if (!item) return false;

    if (citizenUser.points < item.costPoints) {
      showToast('Insufficient Points', `You need ${item.costPoints} XP to redeem this reward.`, 'warning');
      return false;
    }

    const remainingPoints = citizenUser.points - item.costPoints;
    const voucherCode = item.couponCode || `ECLP-${item.brand.replace(/\s+/g, '').toUpperCase().slice(0, 4)}-${Math.floor(1000 + Math.random() * 9000)}`;

    const redeemedObj: RedeemedReward = {
      id: `red-${Date.now()}`,
      rewardId: item.id,
      title: item.title,
      brand: item.brand,
      couponCode: voucherCode,
      costPoints: item.costPoints,
      redeemedAt: new Date().toISOString().slice(0, 10),
      expiryDate: '2026-12-31',
      status: 'active',
      image: item.image,
      qrToken: `VOUCH-${voucherCode}`,
    };

    // Create Wallet Transaction
    const newTx: WalletTransaction = {
      id: `tx-rdm-${Date.now()}`,
      type: 'redeem_spend',
      amount: -item.costPoints,
      timestamp: 'Just now',
      title: `Redeemed: ${item.title}`,
      description: `Voucher Code: ${voucherCode}`,
      category: 'rewards',
      status: 'completed',
      referenceId: voucherCode,
      icon: '🛍️',
    };

    setWalletTransactions((prev) => [newTx, ...prev]);

    const updatedInventory = [redeemedObj, ...(citizenUser.inventory || [])];
    const levelInfo = recalculateLevel(remainingPoints);

    const updatedUser: UserProfile = {
      ...citizenUser,
      points: remainingPoints,
      rewardsRedeemedCount: (citizenUser.rewardsRedeemedCount || 0) + 1,
      inventory: updatedInventory,
      level: levelInfo.level,
      levelName: levelInfo.levelName,
      xpToNextLevel: levelInfo.xpToNext,
      nextLevelTargetXp: levelInfo.targetXp,
    };

    saveUserData(updatedUser);
    triggerConfetti();
    showToast('Reward Redeemed! 🎁', `Code: ${voucherCode} (Saved to your Eco Identity passbook)`, 'celebration');
    return true;
  };

  // Perform AI Waste Scan
  const performScan = async (hintOrFile: string, presetId?: string): Promise<AIClassificationResult> => {
    setIsScanning(true);
    try {
      const result = await analyzeWasteImage(hintOrFile, presetId);
      setScanResult(result);
      setIsScanning(false);
      return result;
    } catch (err) {
      setIsScanning(false);
      throw err;
    }
  };

  const submitDisposalProof = (data: {
    category: WasteCategoryType;
    itemName: string;
    quantityKg: number;
    image: string;
    locationName: string;
    partnerId?: string;
  }): WasteRecord => {
    const rate = pointRules[data.category] || 10;
    const earned = Math.round(data.quantityKg * rate);

    const newRecord: WasteRecord = {
      id: `rec-${Date.now()}`,
      userId: citizenUser.id,
      userName: citizenUser.name,
      category: data.category,
      itemName: data.itemName,
      quantityKg: data.quantityKg,
      pointsEarned: earned,
      timestamp: 'Just now',
      image: data.image,
      verificationStatus: 'verified',
      locationName: data.locationName,
      qrCodeToken: `ECLP-DISP-${Math.floor(1000 + Math.random() * 9000)}`,
      partnerId: data.partnerId,
    };

    setWasteRecords((prev) => [newRecord, ...prev]);

    // Create Wallet Transaction
    const newTx: WalletTransaction = {
      id: `tx-disp-${Date.now()}`,
      type: 'disposal_reward',
      amount: earned,
      timestamp: 'Just now',
      title: `Disposal: ${data.itemName}`,
      description: `${data.quantityKg} kg ${data.category} verified at ${data.locationName}`,
      category: data.category,
      status: 'completed',
      referenceId: newRecord.qrCodeToken,
      icon: '♻️',
    };

    setWalletTransactions((prev) => [newTx, ...prev]);

    const newPoints = citizenUser.points + earned;
    const newDiverted = citizenUser.wasteDivertedKg + data.quantityKg;
    const levelInfo = recalculateLevel(newPoints);

    const updatedUser: UserProfile = {
      ...citizenUser,
      points: newPoints,
      wasteDivertedKg: parseFloat(newDiverted.toFixed(1)),
      correctDisposalsCount: citizenUser.correctDisposalsCount + 1,
      level: levelInfo.level,
      levelName: levelInfo.levelName,
      xpToNextLevel: levelInfo.xpToNext,
      nextLevelTargetXp: levelInfo.targetXp,
    };

    saveUserData(updatedUser);
    triggerConfetti();
    showToast(`+${earned} Eco Points! ♻️`, `Verified drop of ${data.quantityKg} kg ${data.itemName}`, 'celebration');
    return newRecord;
  };

  const verifyDisposalRecord = (recordId: string, status: 'verified' | 'rejected') => {
    setWasteRecords((prev) =>
      prev.map((r) => (r.id === recordId ? { ...r, verificationStatus: status } : r))
    );
    showToast(
      status === 'verified' ? 'Record Verified ✅' : 'Record Rejected ❌',
      `Drop-off ${recordId} has been marked as ${status}.`,
      status === 'verified' ? 'success' : 'warning'
    );
  };

  const reportHotspot = (data: {
    title: string;
    locationName: string;
    lat: number;
    lng: number;
    severity: 'low' | 'medium' | 'high';
    category: WasteCategoryType;
    description: string;
    imageUrl: string;
  }) => {
    const newReport: HotspotReport = {
      id: `hot-${Date.now()}`,
      userId: citizenUser.id,
      userName: citizenUser.name,
      title: data.title,
      locationName: data.locationName,
      lat: data.lat,
      lng: data.lng,
      severity: data.severity,
      category: data.category,
      description: data.description,
      imageUrl: data.imageUrl,
      reportedAt: 'Just now',
      status: 'reported',
      upvotes: 1,
      hasUpvoted: true,
    };

    setHotspots((prev) => [newReport, ...prev]);
    addPoints(15, 'Thank you for reporting a waste hotspot! GIS telemetry dispatched.');
  };

  const upvoteHotspot = (hotspotId: string) => {
    setHotspots((prev) =>
      prev.map((h) => {
        if (h.id === hotspotId) {
          const nextUpvoted = !h.hasUpvoted;
          return {
            ...h,
            upvotes: nextUpvoted ? h.upvotes + 1 : h.upvotes - 1,
            hasUpvoted: nextUpvoted,
          };
        }
        return h;
      })
    );
  };

  const updateHotspotStatus = (hotspotId: string, status: HotspotReport['status']) => {
    setHotspots((prev) =>
      prev.map((h) => (h.id === hotspotId ? { ...h, status } : h))
    );
    showToast('Hotspot Status Updated 📍', `Report marked as ${status}.`, 'info');
  };

  const joinMission = (missionId: string) => {
    setMissions((prev) =>
      prev.map((m) =>
        m.id === missionId
          ? {
              ...m,
              isJoined: true,
              participantsCount: m.participantsCount + 1,
            }
          : m
      )
    );
    showToast('Joined Mission 🎯', 'Every verified kilogram now advances this community challenge!', 'success');
  };

  const joinEcoBattleTeam = (teamId: string) => {
    setUserTeamId(teamId);
    showToast('Joined Eco Battle Grid ⚔️', 'Your verified drop-offs will now power your campus 3D tower!', 'success');
  };

  const updatePointRules = (newRules: Partial<PointRuleConfig>) => {
    setPointRules((prev) => ({ ...prev, ...newRules }));
    showToast('Point Rules Updated ⚙️', 'New category points multipliers are now live across all smart stations.', 'success');
  };

  const updateBinCapacity = (pointId: string, newCapacity: number) => {
    setCollectionPoints((prev) =>
      prev.map((p) => (p.id === pointId ? { ...p, currentCapacityPercent: newCapacity } : p))
    );
  };

  const createMission = (mission: Omit<CommunityMission, 'id' | 'currentKg' | 'participantsCount' | 'status'>) => {
    const newMission: CommunityMission = {
      ...mission,
      id: `mis-${Date.now()}`,
      currentKg: 0,
      participantsCount: 1,
      status: 'active',
      isJoined: false,
    };
    setMissions((prev) => [newMission, ...prev]);
    showToast('Mission Launched 🚀', `Challenge "${newMission.title}" is now live!`, 'success');
  };

  const sendCoachMessage = async (userText: string) => {
    const userMsg: ChatMessage = {
      id: `usr-msg-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: 'Just now',
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsCoachThinking(true);

    await new Promise((resolve) => setTimeout(resolve, 600));

    const response = generateEcoCoachAnswer(userText, currentUser);

    const aiMsg: ChatMessage = {
      id: `ai-msg-${Date.now()}`,
      sender: 'ecocoach',
      text: response.text,
      timestamp: 'Just now',
      actionButton: response.actionButton,
      recommendedCategory: response.recommendedCategory,
    };

    setChatMessages((prev) => [...prev, aiMsg]);
    setIsCoachThinking(false);
  };

  const openProfileModal = () => setIsProfileModalOpen(true);
  const openStationModal = () => setIsStationModalOpen(true);
  const openWalletModal = () => setIsWalletModalOpen(true);
  const openMyQRModal = () => setIsMyQRModalOpen(true);

  const updateUserProfile = (data: Partial<UserProfile>) => {
    if (currentRole === 'citizen') {
      const updated = { ...citizenUser, ...data };
      saveUserData(updated);
    } else if (currentRole === 'partner') {
      setPartnerUser((prev) => ({ ...prev, ...data }));
    } else {
      setAdminUser((prev) => ({ ...prev, ...data }));
    }
    showToast('Profile Updated ✅', 'Your changes have been saved!', 'success');
  };

  const resetDemoData = () => {
    setCitizenUser(INITIAL_CITIZEN_USER);
    setPartnerUser(INITIAL_PARTNER_USER);
    setAdminUser(INITIAL_ADMIN_USER);
    setWasteRecords(INITIAL_DISPOSAL_RECORDS);
    setCollectionPoints(INITIAL_COLLECTION_POINTS);
    setMissions(INITIAL_MISSIONS);
    setEcoBattles(INITIAL_ECO_BATTLE_TEAMS);
    setRewards(INITIAL_REWARDS);
    setCharities(INITIAL_CHARITIES);
    setCharityDonations(INITIAL_CHARITY_DONATIONS);
    setWalletTransactions(INITIAL_WALLET_TRANSACTIONS);
    setPointRules(DEFAULT_POINT_RULES);
    setHotspots(INITIAL_HOTSPOTS);
    setHasClaimedStreakToday(false);
    showToast('Demo State Reset 🔄', 'All data restored to default values.', 'info');
  };

  return (
    <AppStateContext.Provider
      value={{
        currentRole,
        setRole,
        currentUser,
        wasteRecords,
        collectionPoints,
        missions,
        ecoBattles,
        rewards,
        charities,
        charityDonations,
        walletTransactions,
        pointRules,
        hotspots,
        chatMessages,
        scanResult,
        setScanResult,
        isScanning,
        setIsScanning,
        performScan,
        addPoints,
        claimDailyStreak,
        hasClaimedStreakToday,
        joinMission,
        joinEcoBattleTeam,
        userTeamId,
        recordStationDisposal,
        submitDisposalProof,
        verifyDisposalRecord,
        donatePointsToCharity,
        redeemReward,
        updatePointRules,
        updateBinCapacity,
        createMission,
        reportHotspot,
        upvoteHotspot,
        updateHotspotStatus,
        sendCoachMessage,
        isCoachThinking,
        toasts,
        dismissToast,
        showToast,
        confettiTrigger,
        triggerConfetti,
        isProfileModalOpen,
        setIsProfileModalOpen,
        openProfileModal,
        isStationModalOpen,
        setIsStationModalOpen,
        openStationModal,
        isWalletModalOpen,
        setIsWalletModalOpen,
        openWalletModal,
        isMyQRModalOpen,
        setIsMyQRModalOpen,
        openMyQRModal,
        updateUserProfile,
        resetDemoData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
