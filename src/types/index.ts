export type UserRole = 'citizen' | 'partner' | 'admin';

export type WasteCategoryType =
  | 'plastic'
  | 'paper'
  | 'glass'
  | 'metal'
  | 'organic'
  | 'ewaste'
  | 'hazardous'
  | 'textile';

export type CharityCategory =
  | 'education'
  | 'hunger'
  | 'environment'
  | 'animals'
  | 'community'
  | 'emergency';

export interface EcoGoal {
  id: string;
  title: string;
  current: number;
  target: number;
  unit: string;
  category: WasteCategoryType | 'all' | 'streak' | 'mission';
  progressPercent: number;
  icon: string;
  rewardXp?: number;
  deadline?: string;
  isCompleted?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  username?: string;
  email: string;
  role: UserRole;
  avatar: string;
  phone?: string;
  city?: string;
  ward?: string;
  swachhId?: string;
  memberSince?: string;
  bio?: string;
  points: number; // Current Available Points
  level: number;
  levelName: string;
  xpToNextLevel?: number;
  nextLevelTargetXp?: number;
  streak: number;
  longestStreak: number;
  lastActiveDate?: string;
  wasteDivertedKg: number;
  monthlyTargetKg?: number;
  correctDisposalsCount: number;
  wasteScannedCount?: number;
  completedMissionsCount: number;
  rewardsRedeemedCount?: number;
  charityDonatedPoints?: number;
  charityDonationsCount?: number;
  cleanupDrivesCount?: number;
  communityReportsCount?: number;
  rankUniversity?: number;
  rankCity?: number;
  rankNational?: number;
  rankWard?: number;
  ecoScore?: number;
  ecoScoreHabits?: number;
  ecoScoreCommunity?: number;
  ecoScoreConsistency?: number;
  ecoScoreMissions?: number;
  university?: string;
  notificationsEnabled?: boolean;
  preferredLanguage?: 'English' | 'Hinglish' | 'Hindi';
  preferredWasteCategories?: WasteCategoryType[];
  badges: Badge[];
  milestones?: EcoMilestone[];
  goals?: EcoGoal[];
  inventory?: RedeemedReward[];
  qrToken?: string;
  nfcId?: string;
}

export interface Badge {
  id: string;
  title: string;
  icon: string;
  description: string;
  unlockedAt?: string;
  category: 'streak' | 'disposal' | 'mission' | 'charity' | 'special';
  isUnlocked: boolean;
  progressPercent?: number;
}

export interface EcoMilestone {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: string;
  pointsEarned?: number;
  pointsAwarded?: number;
  isCompleted: boolean;
  category?: string;
}

export interface WasteCategoryInfo {
  id: WasteCategoryType;
  name: string;
  icon: string;
  color: string;
  gradient?: string;
  description: string;
  disposalRules: string[];
  recyclingRate: number;
  co2SavedPerKg: number; // in kg CO2e
  basePointsPerKg?: number;
  commonExamples: string[];
  hazardLevel?: 'None' | 'Low' | 'Medium' | 'High' | 'Extreme';
}

export type WasteCategory = WasteCategoryInfo;

export interface AIClassificationResult {
  category: WasteCategoryType;
  categoryName: string;
  itemName: string;
  confidence: number;
  recyclability: 'High' | 'Moderate' | 'Special Handling' | 'Non-Recyclable';
  disposalInstructions: string;
  materialComposition: string;
  pointsEarned: number;
  pointsAwarded?: number;
  estimatedCo2SavedKg?: number;
  co2SavedKg?: number;
  recyclingSymbol?: string;
  nearestCollectionPoint: {
    name: string;
    distance?: string;
    distanceKm?: number;
    address: string;
    accepts?: WasteCategoryType[];
  };
  warning?: string;
  commonMistake?: string;
  disposalDestination?: string;
  suggestedAction?: string;
}

export interface WasteRecord {
  id: string;
  userId: string;
  userName: string;
  category: WasteCategoryType;
  itemName: string;
  quantityKg: number;
  pointsEarned?: number;
  pointsAwarded?: number;
  timestamp?: string;
  createdAt?: string;
  verifiedAt?: string;
  image: string;
  aiConfidence?: number;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  locationName: string;
  stationId?: string;
  qrCodeToken: string;
  partnerId?: string;
  partnerName?: string;
}

export interface CollectionPoint {
  id: string;
  name: string;
  partnerName?: string;
  address: string;
  city?: string;
  lat: number;
  lng: number;
  distance?: string;
  distanceKm?: number;
  acceptedCategories: WasteCategoryType[];
  openingHours: string;
  rating?: number;
  phone?: string;
  contactNumber?: string;
  partnerId: string;
  isVerified?: boolean;
  isSmartStation?: boolean;
  nfcEnabled?: boolean;
  currentCapacityPercent: number;
  rewardMultiplier?: number;
  qrVerificationAvailable?: boolean;
}

export interface CommunityMission {
  id: string;
  title: string;
  tagline: string;
  category: WasteCategoryType | 'all';
  targetKg: number;
  currentKg: number;
  rewardPoints: number;
  startDate: string;
  endDate: string;
  daysRemaining: number;
  participantsCount: number;
  icon: string;
  isJoined?: boolean;
  status: 'active' | 'completed';
}

export interface EcoBattleTeam {
  id: string;
  name: string;
  city?: string;
  state?: string;
  category?: string;
  type?: string;
  logo: string;
  points: number;
  kgCollected?: number;
  scoreKg?: number;
  membersCount: number;
  rank: number;
  color?: string;
  leadPercent?: number;
  progressPercent?: number;
}

export interface RewardItem {
  id: string;
  title: string;
  brand: string;
  category: 'voucher' | 'product' | 'stationery' | 'plants' | 'bottle' | 'bag' | 'badge' | 'tree';
  costPoints: number;
  discountValue: string;
  description: string;
  image: string;
  couponCode?: string;
  isFeatured?: boolean;
  stockRemaining: number;
}

export interface RedeemedReward {
  id: string;
  rewardId: string;
  title: string;
  brand?: string;
  couponCode?: string;
  voucherCode?: string;
  costPoints?: number;
  pointsSpent?: number;
  redeemedAt: string;
  expiryDate: string;
  status?: 'active' | 'used';
  image?: string;
  icon?: string;
  qrToken?: string;
}

export interface CharityOrganization {
  id: string;
  name: string;
  category: CharityCategory;
  tagline: string;
  description: string;
  logo: string;
  image: string;
  verified: boolean;
  targetPoints: number;
  raisedPoints: number;
  donorCount: number;
  impactStatement: string;
  taxExempt80G: boolean;
  featured?: boolean;
}

export interface CharityDonationRecord {
  id: string;
  userId: string;
  userName: string;
  charityId: string;
  charityName: string;
  charityCategory: CharityCategory;
  pointsDonated: number;
  timestamp: string;
  certificateId: string;
  impactGenerated: string;
}

export interface WalletTransaction {
  id: string;
  type: 'disposal_reward' | 'redeem_spend' | 'charity_donation' | 'streak_bonus' | 'mission_reward';
  amount: number;
  timestamp: string;
  title: string;
  description: string;
  category?: WasteCategoryType | 'rewards' | 'charity' | 'streak' | 'mission';
  status: 'completed' | 'pending';
  referenceId?: string;
  icon?: string;
}

export interface EcoWalletSummary {
  currentBalance: number;
  pendingPoints: number;
  totalEarnedAllTime: number;
  totalSpentOnRewards: number;
  totalDonatedToCharity: number;
}

export interface PointRuleConfig {
  plastic: number;
  paper: number;
  glass: number;
  metal: number;
  ewaste: number;
  organic: number;
  hazardous: number;
  textile: number;
}

export interface HotspotReport {
  id: string;
  userId: string;
  userName: string;
  title: string;
  locationName: string;
  lat: number;
  lng: number;
  severity: 'low' | 'medium' | 'high';
  category: WasteCategoryType;
  description: string;
  imageUrl: string;
  reportedAt: string;
  status: 'reported' | 'investigating' | 'dispatched' | 'cleaned' | 'resolved';
  upvotes: number;
  hasUpvoted?: boolean;
}

export type WasteHotspot = HotspotReport;

export interface WasteSearchItem {
  id: string;
  name: string;
  hindiName?: string;
  icon?: string;
  color?: string;
  category: WasteCategoryType;
  categoryName: string;
  disposalSummary: string;
  detailedSteps?: string[];
  dos?: string;
  donts?: string;
  nearestFacility?: string;
  nearestFacilityType?: string;
  recyclingSymbol?: string;
  warning?: string;
  commonMistake?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ecocoach';
  text: string;
  timestamp: string;
  actionButton?: {
    label: string;
    actionType: 'open_scanner' | 'open_map' | 'open_rewards' | 'open_missions' | 'open_station' | 'open_charity' | 'open_wallet';
  };
  recommendedCategory?: WasteCategoryType;
}

export interface EcoImpactMetrics {
  totalWasteDivertedKg: number;
  totalCo2SavedKg: number;
  treesEquivalent: number;
  waterSavedLiters: number;
  landfillSpaceSavedM3: number;
  electricitySavedKwh: number;
}

export interface CitizenLeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  username: string;
  avatar: string;
  city: string;
  ward?: string;
  state?: string;
  level: number;
  levelName: string;
  points: number;
  wasteDivertedKg: number;
  streak: number;
  isUser?: boolean;
  badge: string;
  verifiedDisposals: number;
  charityDonatedPoints?: number;
}

export interface CityLeaderboardEntry {
  rank: number;
  cityName: string;
  state: string;
  totalCitizens: number;
  wasteDivertedTons: number;
  sbmStarRating: string;
  cleanScore: number;
  topWard: string;
  activeStreakPercent: number;
  badge: string;
}

export interface WardLeaderboardEntry {
  rank: number;
  wardNumber: string;
  wardName: string;
  cityName: string;
  totalCitizens: number;
  kgDiverted: number;
  points: number;
  greenIndex: number;
  topContributor: string;
}
