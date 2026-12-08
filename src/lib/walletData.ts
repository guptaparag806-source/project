import { WalletTransaction, PointRuleConfig } from '@/types';

export const DEFAULT_POINT_RULES: PointRuleConfig = {
  plastic: 10,  // 10 pts per kg / verified item
  paper: 7,     // 7 pts per kg
  glass: 12,    // 12 pts per kg
  metal: 15,    // 15 pts per kg
  ewaste: 25,   // 25 pts per gadget/kg
  organic: 8,   // 8 pts per kg
  hazardous: 30,// 30 pts per safe drop
  textile: 10,  // 10 pts per kg
};

export const INITIAL_WALLET_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 'tx-001',
    type: 'disposal_reward',
    amount: 30,
    timestamp: 'Today, 10:24 AM',
    title: 'Smart Waste Station Drop',
    description: 'Recycled 2.4 kg PET Plastic Bottles at Station #IND-04 (Palasia Hub)',
    category: 'plastic',
    status: 'completed',
    referenceId: 'STN-IND-8821',
    icon: '🥤',
  },
  {
    id: 'tx-002',
    type: 'streak_bonus',
    amount: 10,
    timestamp: 'Today, 08:00 AM',
    title: 'Daily Streak Maintained',
    description: '12-Day Eco Streak extension bonus credited',
    category: 'streak',
    status: 'completed',
    referenceId: 'STRK-D12',
    icon: '🔥',
  },
  {
    id: 'tx-003',
    type: 'charity_donation',
    amount: -300,
    timestamp: '21 Aug 2026',
    title: 'Donation: Aravalli Green Wall',
    description: '1 Native Peepal tree planted with Grow-Trees (Cert #ECO-DON-8821)',
    category: 'charity',
    status: 'completed',
    referenceId: 'ECO-DON-8821-ENV',
    icon: '🌳',
  },
  {
    id: 'tx-004',
    type: 'disposal_reward',
    amount: 45,
    timestamp: '20 Aug 2026',
    title: 'E-Waste Drop Verification',
    description: 'Defunct smartphone & charger drop at Croma MRF Kiosk',
    category: 'ewaste',
    status: 'completed',
    referenceId: 'EPR-CRM-9912',
    icon: '💻',
  },
  {
    id: 'tx-005',
    type: 'mission_reward',
    amount: 150,
    timestamp: '19 Aug 2026',
    title: 'Mission Reward: Swachh Campus Sprint',
    description: 'Contributed 18 kg segregated waste to Vikrant University Tower',
    category: 'mission',
    status: 'completed',
    referenceId: 'MSN-VKR-01',
    icon: '🏆',
  },
  {
    id: 'tx-006',
    type: 'charity_donation',
    amount: -100,
    timestamp: '19 Aug 2026',
    title: 'Donation: Feeding India Kitchens',
    description: '1 Midday Meal funded for daily wage community',
    category: 'charity',
    status: 'completed',
    referenceId: 'ECO-DON-7419-FDG',
    icon: '🍲',
  },
];
