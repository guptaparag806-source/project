'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { WASTE_CATEGORIES } from '@/lib/mockData';
import { WasteCategoryType, PointRuleConfig } from '@/types';
import {
  Shield,
  BarChart2,
  Users,
  AlertTriangle,
  Compass,
  CheckCircle,
  Plus,
  Trash2,
  Sparkles,
  TrendingUp,
  Activity,
  Heart,
  Settings,
  X,
  Radio,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export const AdminDashboard: React.FC = () => {
  const {
    hotspots,
    updateHotspotStatus,
    wasteRecords,
    missions,
    createMission,
    currentUser,
    pointRules,
    updatePointRules,
    collectionPoints,
  } = useAppState();

  const [showCreateMissionModal, setShowCreateMissionModal] = useState(false);
  const [showPointConfigModal, setShowPointConfigModal] = useState(false);
  const [editableRules, setEditableRules] = useState<PointRuleConfig>(pointRules);

  const [missionTitle, setMissionTitle] = useState('');
  const [missionTagline, setMissionTagline] = useState('');
  const [missionTargetKg, setMissionTargetKg] = useState(300);
  const [missionCategory, setMissionCategory] = useState<WasteCategoryType | 'all'>('plastic');
  const [missionRewardPoints, setMissionRewardPoints] = useState(150);

  const weeklyTrends = [
    { day: 'Mon', kg: 45, xp: 850 },
    { day: 'Tue', kg: 68, xp: 1240 },
    { day: 'Wed', kg: 92, xp: 1680 },
    { day: 'Thu', kg: 84, xp: 1520 },
    { day: 'Fri', kg: 110, xp: 2100 },
    { day: 'Sat', kg: 145, xp: 2890 },
    { day: 'Sun', kg: 130, xp: 2450 },
  ];

  const categoryDistributionData = [
    { name: 'Plastic', value: 38, color: '#0284c7' },
    { name: 'E-Waste', value: 24, color: '#a855f7' },
    { name: 'Paper', value: 18, color: '#f59e0b' },
    { name: 'Organic', value: 12, color: '#10b981' },
    { name: 'Metal', value: 8, color: '#94a3b8' },
  ];

  const handleCreateMissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!missionTitle.trim()) return;

    createMission({
      title: missionTitle,
      tagline: missionTagline || 'Community sustainability sprint challenge.',
      category: missionCategory,
      targetKg: Number(missionTargetKg),
      rewardPoints: Number(missionRewardPoints),
      startDate: '2026-08-21',
      endDate: '2026-09-05',
      daysRemaining: 14,
      icon: missionCategory === 'plastic' ? '♻️' : missionCategory === 'ewaste' ? '💻' : '🏙️',
    });

    setShowCreateMissionModal(false);
    setMissionTitle('');
    setMissionTagline('');
  };

  const handleSavePointRules = (e: React.FormEvent) => {
    e.preventDefault();
    updatePointRules(editableRules);
    setShowPointConfigModal(false);
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 text-white">
      {/* Admin Header */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-purple-500/30 flex flex-col md:flex-row md:items-center justify-between gap-6 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-purple-950/80 border border-purple-500/40 flex items-center justify-center text-3xl shadow-md">
            🛡️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase text-purple-400 font-bold">
                WasteWise Master Administration Console
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-purple-950 text-purple-300 font-bold border border-purple-500/30">
                City Sustainability Director
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">{currentUser.name}</h2>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              Live municipal telemetry, hotspot resolution queue, and city mission management
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCreateMissionModal(true)}
            className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2 shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Launch Mission</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-3xl p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-400 font-mono">Total Users</span>
            <Users className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white font-mono mt-2">1,428</p>
          <span className="text-[11px] text-emerald-400 font-semibold font-mono">+14% this week</span>
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-400 font-mono">Waste Diverted</span>
            <Activity className="w-4 h-4 text-sky-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-white font-mono mt-2">8,940 kg</p>
          <span className="text-[11px] text-sky-400 font-semibold font-mono">16.2 tons CO2e saved</span>
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-400 font-mono">Verified Drops</span>
            <CheckCircle className="w-4 h-4 text-teal-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-teal-300 font-mono mt-2">412</p>
          <span className="text-[11px] text-teal-400 font-semibold font-mono">98.4% verified</span>
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-400 font-mono">Active Hotspots</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-rose-400 font-mono mt-2">{hotspots.length}</p>
          <span className="text-[11px] text-rose-400 font-semibold font-mono">2 dispatched</span>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Volume Area Chart */}
        <div className="lg:col-span-8 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Daily Disposal Volume Trends</span>
              </h3>
              <p className="text-xs text-slate-400">Kilograms diverted across 7 days</p>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold">Live Data</span>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyTrends}>
                <defs>
                  <linearGradient id="colorKgAdmin" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  }}
                />
                <Area type="monotone" dataKey="kg" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorKgAdmin)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Pie Chart */}
        <div className="lg:col-span-4 glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-sky-400" />
            <span>Material Distribution</span>
          </h3>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={68}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#f8fafc',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {categoryDistributionData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-300 font-medium">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-mono font-bold text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Launch Mission Modal */}
      {showCreateMissionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-panel-glow rounded-3xl max-w-md w-full p-6 border border-purple-500/30 relative shadow-2xl animate-scale-up space-y-4 text-white backdrop-blur-xl">
            <button
              onClick={() => setShowCreateMissionModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-base font-bold text-white">Launch City Sustainability Mission</h3>

            <form onSubmit={handleCreateMissionSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Mission Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Clean Campus E-Waste Drive"
                  value={missionTitle}
                  onChange={(e) => setMissionTitle(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  placeholder="e.g. Divert 500kg electronics"
                  value={missionTagline}
                  onChange={(e) => setMissionTagline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                    Target (Kg)
                  </label>
                  <input
                    type="number"
                    value={missionTargetKg}
                    onChange={(e) => setMissionTargetKg(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                    Reward (XP)
                  </label>
                  <input
                    type="number"
                    value={missionRewardPoints}
                    onChange={(e) => setMissionRewardPoints(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateMissionModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md"
                >
                  Publish Campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
