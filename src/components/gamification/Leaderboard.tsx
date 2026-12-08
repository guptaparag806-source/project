'use client';

import React, { useState, useMemo } from 'react';
import { useAppState } from '@/context/AppStateContext';
import {
  ALL_INDIAN_CITIES,
  ALL_INDIAN_WARDS,
  ALL_CITIZEN_CHAMPIONS,
} from '@/lib/leaderboardData';
import {
  Trophy,
  Medal,
  Flame,
  Sparkles,
  User,
  School,
  Building2,
  MapPin,
  Globe,
  ChevronUp,
  ChevronDown,
  Search,
  ArrowUpRight,
  TrendingUp,
  ShieldCheck,
  Award,
  Crown,
  Layers,
} from 'lucide-react';

type LeaderboardScope = 'national' | 'city' | 'ward' | 'city_league' | 'universities';

export const Leaderboard: React.FC = () => {
  const { currentUser, ecoBattles } = useAppState();

  const [activeScope, setActiveScope] = useState<LeaderboardScope>('city');
  const [selectedCity, setSelectedCity] = useState<string>(currentUser.city || 'Indore');
  const [selectedWard, setSelectedWard] = useState<string>('All Wards');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeframe, setTimeframe] = useState<'weekly' | 'monthly' | 'all_time'>('weekly');

  // Filter cities for city dropdown
  const uniqueCityNames = useMemo(() => {
    return Array.from(new Set(ALL_INDIAN_CITIES.map((c) => c.cityName)));
  }, []);

  // Filter wards based on selected city
  const cityWards = useMemo(() => {
    return ALL_INDIAN_WARDS.filter((w) => w.cityName.toLowerCase() === selectedCity.toLowerCase());
  }, [selectedCity]);

  // Compute filtered individuals based on scope, city, ward, search
  const filteredCitizens = useMemo(() => {
    let list = [...ALL_CITIZEN_CHAMPIONS];

    // Merge current user's live live-state if present
    list = list.map((item) => {
      if (item.username === currentUser.username || item.isUser) {
        return {
          ...item,
          name: currentUser.name,
          points: currentUser.points,
          wasteDivertedKg: currentUser.wasteDivertedKg,
          streak: currentUser.streak,
          level: currentUser.level,
          levelName: currentUser.levelName,
          avatar: currentUser.avatar,
          city: currentUser.city || 'Indore',
          ward: currentUser.ward || 'Ward 12 (Vijay Nagar)',
        };
      }
      return item;
    });

    // Scope filter
    if (activeScope === 'city') {
      list = list.filter((c) => c.city.toLowerCase() === selectedCity.toLowerCase());
    } else if (activeScope === 'ward' && selectedWard !== 'All Wards') {
      list = list.filter((c) => (c.ward || '').toLowerCase().includes(selectedWard.toLowerCase()));
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.username.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          (c.ward || '').toLowerCase().includes(q)
      );
    }

    // Sort by points desc
    list.sort((a, b) => b.points - a.points);

    // Reassign localized rank
    return list.map((item, idx) => ({
      ...item,
      rank: idx + 1,
    }));
  }, [activeScope, selectedCity, selectedWard, searchQuery, currentUser]);

  // Find user's position in current view
  const userLeaderboardPos = useMemo(() => {
    const idx = filteredCitizens.findIndex((c) => c.isUser || c.username === currentUser.username);
    if (idx === -1) return null;
    const userEntry = filteredCitizens[idx];
    const prevEntry = idx > 0 ? filteredCitizens[idx - 1] : null;
    const ptsToOvertake = prevEntry ? prevEntry.points - userEntry.points + 1 : 0;
    return {
      rank: userEntry.rank,
      total: filteredCitizens.length,
      prevEntry,
      ptsToOvertake,
    };
  }, [filteredCitizens, currentUser]);

  // Top 3 Podium
  const topThree = filteredCitizens.slice(0, 3);

  return (
    <section id="leaderboard" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Main Container Card */}
      <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 shadow-2xl space-y-6 text-white backdrop-blur-xl">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-amber-950/80 border border-amber-500/40 flex items-center justify-center text-3xl shadow-md">
              🏆
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase text-amber-400 bg-amber-950 px-2.5 py-0.5 rounded border border-amber-500/30">
                  Swachh Survekshan Live Rankings
                </span>
                <span className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-950 px-2.5 py-0.5 rounded border border-emerald-500/30">
                  SBM 2.0 Verified
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                National & City Eco Leaderboards (स्वच्छता लीडरबोर्ड)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Track top citizens, compare Indian cities, and compete in your local municipal ward.
              </p>
            </div>
          </div>

          {/* Timeframe Filter Pills */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 self-start lg:self-auto">
            {[
              { id: 'weekly', label: '⚡ This Week' },
              { id: 'monthly', label: '📅 This Month' },
              { id: 'all_time', label: '👑 All-Time' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTimeframe(t.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  timeframe === t.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Multi-Scope Tab Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'city', label: `🏙️ City-Wise (${selectedCity})`, icon: Building2 },
            { id: 'ward', label: '🏘️ Local Ward / Mohalla', icon: MapPin },
            { id: 'national', label: '🇮🇳 National (All-India)', icon: Globe },
            { id: 'city_league', label: '🏆 Inter-City League (City vs City)', icon: Trophy },
            { id: 'universities', label: '🏫 Universities & Campuses', icon: School },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeScope === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveScope(tab.id as LeaderboardScope)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 border ${
                  isActive
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm scale-102'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-700'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Controls (City Selector, Ward Selector, Search) */}
        {(activeScope === 'city' || activeScope === 'ward' || activeScope === 'national') && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
            {/* City Dropdown */}
            {(activeScope === 'city' || activeScope === 'ward') && (
              <div className="sm:col-span-4">
                <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 mb-1">
                  Select Indian City / शहर चुनें
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    setSelectedWard('All Wards');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold focus:outline-none focus:border-emerald-500"
                >
                  {uniqueCityNames.map((city) => (
                    <option key={city} value={city}>
                      📍 {city}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Ward Dropdown (when Ward Scope is active) */}
            {activeScope === 'ward' && (
              <div className="sm:col-span-4">
                <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 mb-1">
                  Select Municipal Ward / वार्ड
                </label>
                <select
                  value={selectedWard}
                  onChange={(e) => setSelectedWard(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-bold focus:outline-none focus:border-emerald-500"
                >
                  <option value="All Wards">🏛️ All Wards in {selectedCity}</option>
                  {cityWards.map((w) => (
                    <option key={w.wardNumber} value={w.wardNumber}>
                      {w.wardNumber} - {w.wardName}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Search Input */}
            <div className={`${activeScope === 'national' ? 'sm:col-span-12' : activeScope === 'ward' ? 'sm:col-span-4' : 'sm:col-span-8'}`}>
              <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 mb-1">
                Search Citizen or Username
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name, @username or area..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* User Rank Live Notification Banner */}
        {userLeaderboardPos && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-slate-900 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white font-mono font-black text-sm flex items-center justify-center shadow-xs">
                #{userLeaderboardPos.rank}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Your Current Standing: <span className="text-emerald-800 font-mono">Rank #{userLeaderboardPos.rank}</span> out of {userLeaderboardPos.total} in {activeScope === 'city' ? selectedCity : activeScope === 'ward' ? `${selectedCity} Wards` : 'India'}
                </p>
                <p className="text-[11px] text-slate-600">
                  Level {currentUser.level} • {currentUser.levelName} • <span className="font-mono font-bold text-emerald-800">{currentUser.points} XP</span>
                </p>
              </div>
            </div>

            {userLeaderboardPos.prevEntry && (
              <div className="bg-white px-3.5 py-2 rounded-xl border border-emerald-200 text-xs text-slate-700 shadow-2xs flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Only <strong className="text-emerald-800 font-mono">+{userLeaderboardPos.ptsToOvertake} XP</strong> needed to overtake <strong className="text-slate-900">{userLeaderboardPos.prevEntry.name.split(' ')[0]}</strong> (#{userLeaderboardPos.prevEntry.rank})!
                </span>
              </div>
            )}
          </div>
        )}

        {/* SCOPE 1: INDIVIDUALS / CITIZENS (City, Ward, National) */}
        {(activeScope === 'city' || activeScope === 'ward' || activeScope === 'national') && (
          <>
            {/* Top 3 Podium Visual (Gold, Silver, Bronze) */}
            {topThree.length >= 3 && !searchQuery && (
              <div className="pt-4 pb-2">
                <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-2xl mx-auto items-end text-center">
                  {/* Rank 2 (Silver) */}
                  <div className="bg-slate-50 p-3 sm:p-4 rounded-3xl border border-slate-200 flex flex-col items-center relative shadow-2xs">
                    <span className="text-xl sm:text-2xl mb-1">🥈</span>
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden ring-2 ring-slate-300 shadow-xs mb-2">
                      <img src={topThree[1].avatar} alt={topThree[1].name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xs font-bold text-slate-900 truncate w-full">{topThree[1].name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{topThree[1].city}</span>
                    <span className="text-xs font-mono font-black text-slate-700 mt-1">{topThree[1].points} XP</span>
                    <div className="mt-2 w-full py-1 rounded-xl bg-slate-200 text-[10px] font-black font-mono text-slate-700">
                      RANK #2
                    </div>
                  </div>

                  {/* Rank 1 (Gold - Elevated) */}
                  <div className="bg-amber-50/80 p-3.5 sm:p-5 rounded-3xl border-2 border-amber-300 flex flex-col items-center relative shadow-md transform -translate-y-2">
                    <Crown className="w-6 h-6 text-amber-500 fill-amber-400 mb-1 animate-bounce" />
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden ring-4 ring-amber-400 shadow-sm mb-2">
                      <img src={topThree[0].avatar} alt={topThree[0].name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xs sm:text-sm font-black text-slate-900 truncate w-full">{topThree[0].name}</span>
                    <span className="text-[10px] text-amber-800 font-mono font-bold">{topThree[0].city}</span>
                    <span className="text-sm font-mono font-black text-amber-900 mt-1">{topThree[0].points} XP</span>
                    <div className="mt-2 w-full py-1.5 rounded-xl bg-amber-500 text-[10px] font-black font-mono text-white shadow-xs">
                      👑 RANK #1 CHAMPION
                    </div>
                  </div>

                  {/* Rank 3 (Bronze) */}
                  <div className="bg-amber-50/40 p-3 sm:p-4 rounded-3xl border border-amber-200 flex flex-col items-center relative shadow-2xs">
                    <span className="text-xl sm:text-2xl mb-1">🥉</span>
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden ring-2 ring-amber-300 shadow-xs mb-2">
                      <img src={topThree[2].avatar} alt={topThree[2].name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xs font-bold text-slate-900 truncate w-full">{topThree[2].name}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{topThree[2].city}</span>
                    <span className="text-xs font-mono font-black text-amber-800 mt-1">{topThree[2].points} XP</span>
                    <div className="mt-2 w-full py-1 rounded-xl bg-amber-200 text-[10px] font-black font-mono text-amber-900">
                      RANK #3
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Ranking Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-slate-500 font-mono uppercase text-[10px] border-b border-slate-100 bg-slate-50/60">
                  <tr>
                    <th className="p-3.5">Rank</th>
                    <th className="p-3.5">Citizen / Area</th>
                    <th className="p-3.5">Level Tier</th>
                    <th className="p-3.5">Waste Diverted</th>
                    <th className="p-3.5">Streak</th>
                    <th className="p-3.5 text-right">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCitizens.map((person) => {
                    const isCurrentUser = person.isUser || person.username === currentUser.username;
                    return (
                      <tr
                        key={person.id}
                        className={`transition-colors ${
                          isCurrentUser
                            ? 'bg-emerald-50/90 font-semibold text-emerald-950 ring-1 ring-emerald-300'
                            : 'hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <td className="p-3.5 font-black font-mono">
                          <span
                            className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs ${
                              person.rank === 1
                                ? 'bg-amber-400 text-slate-950 font-black shadow-xs'
                                : person.rank === 2
                                ? 'bg-slate-200 text-slate-800 font-black'
                                : person.rank === 3
                                ? 'bg-amber-100 text-amber-900 font-black'
                                : 'text-slate-500 font-medium'
                            }`}
                          >
                            {person.rank}
                          </span>
                        </td>

                        <td className="p-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl overflow-hidden bg-slate-100 shrink-0 ring-1 ring-slate-200">
                              <img src={person.avatar} alt={person.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-slate-900">{person.name}</span>
                                {isCurrentUser && (
                                  <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[9px] font-mono font-bold">
                                    YOU
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-500 font-mono">
                                {person.ward} • {person.city}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="p-3.5">
                          <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-[11px] font-bold text-slate-700 border border-slate-200">
                            Level {person.level} • {person.levelName}
                          </span>
                        </td>

                        <td className="p-3.5 font-mono font-bold text-emerald-700">
                          {person.wasteDivertedKg} kg
                        </td>

                        <td className="p-3.5">
                          <span className="inline-flex items-center gap-1 text-amber-600 font-mono font-bold">
                            <Flame className="w-3.5 h-3.5 fill-current" />
                            <span>{person.streak}d</span>
                          </span>
                        </td>

                        <td className="p-3.5 text-right font-mono font-black text-slate-900 text-sm">
                          {person.points} XP
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* SCOPE 2: INTER-CITY SWACHH LEAGUE (City vs City) */}
        {activeScope === 'city_league' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-950 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-sky-600 shrink-0" />
                <span>
                  <strong>National Swachh Survekshan City League:</strong> Verified city metrics based on citizen participation, source segregation rate, and total landfill diversion.
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold bg-sky-100 text-sky-800 px-2 py-1 rounded">
                14 Cities Ranked
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-slate-500 font-mono uppercase text-[10px] border-b border-slate-100 bg-slate-50/60">
                  <tr>
                    <th className="p-3.5">Rank</th>
                    <th className="p-3.5">City & State</th>
                    <th className="p-3.5">SBM 2.0 Rating</th>
                    <th className="p-3.5">Clean Score</th>
                    <th className="p-3.5">Active Citizens</th>
                    <th className="p-3.5">Diverted (Tons)</th>
                    <th className="p-3.5 text-right">Top Ward</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ALL_INDIAN_CITIES.map((c) => (
                    <tr
                      key={c.rank}
                      className={`hover:bg-slate-50 transition-colors ${
                        c.cityName.toLowerCase() === (currentUser.city || 'indore').toLowerCase()
                          ? 'bg-emerald-50/80 font-semibold'
                          : ''
                      }`}
                    >
                      <td className="p-3.5 font-black font-mono">
                        <span
                          className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs ${
                            c.rank === 1
                              ? 'bg-amber-400 text-slate-950 font-black shadow-xs'
                              : c.rank === 2
                              ? 'bg-slate-200 text-slate-800 font-black'
                              : c.rank === 3
                              ? 'bg-amber-100 text-amber-900 font-black'
                              : 'text-slate-500'
                          }`}
                        >
                          {c.rank}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{c.cityName}</span>
                          <span className="text-[10px] text-slate-500 font-mono">({c.state})</span>
                          {c.cityName.toLowerCase() === (currentUser.city || 'indore').toLowerCase() && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[9px] font-mono font-bold">
                              YOUR CITY
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-emerald-700 font-medium">{c.badge}</span>
                      </td>

                      <td className="p-3.5">
                        <span className="px-2.5 py-1 rounded-xl bg-slate-100 text-[11px] font-bold text-slate-800 border border-slate-200">
                          {c.sbmStarRating}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-2 rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className="h-full bg-emerald-600 rounded-full"
                              style={{ width: `${c.cleanScore}%` }}
                            />
                          </div>
                          <span className="font-mono font-bold text-emerald-800">{c.cleanScore}%</span>
                        </div>
                      </td>

                      <td className="p-3.5 font-mono text-slate-700">
                        {c.totalCitizens.toLocaleString()}
                      </td>

                      <td className="p-3.5 font-mono font-bold text-emerald-700">
                        {c.wasteDivertedTons} T
                      </td>

                      <td className="p-3.5 text-right font-mono text-slate-600 text-[11px]">
                        {c.topWard}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SCOPE 3: UNIVERSITIES & CAMPUSES */}
        {activeScope === 'universities' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs text-purple-950 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <School className="w-5 h-5 text-purple-600 shrink-0" />
                <span>
                  <strong>Inter-Campus Eco Battle Standings:</strong> Top participating higher education institutions and university green councils.
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold bg-purple-100 text-purple-800 px-2 py-1 rounded">
                Monthly Shield
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-slate-500 font-mono uppercase text-[10px] border-b border-slate-100 bg-slate-50/60">
                  <tr>
                    <th className="p-3.5">Rank</th>
                    <th className="p-3.5">Institution</th>
                    <th className="p-3.5">City</th>
                    <th className="p-3.5">Students Active</th>
                    <th className="p-3.5">Diverted</th>
                    <th className="p-3.5 text-right">Lead Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ecoBattles.map((team) => (
                    <tr
                      key={team.id}
                      className={`hover:bg-slate-50 transition-colors ${
                        team.name.includes('Vikrant') ? 'bg-emerald-50/80 font-semibold' : ''
                      }`}
                    >
                      <td className="p-3.5 font-black font-mono">
                        <span
                          className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs ${
                            team.rank === 1
                              ? 'bg-amber-400 text-slate-950 font-black'
                              : team.rank === 2
                              ? 'bg-slate-200 text-slate-800 font-black'
                              : 'bg-amber-100 text-amber-900 font-black'
                          }`}
                        >
                          {team.rank}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl">{team.logo}</span>
                          <div>
                            <span className="font-bold text-slate-900 text-sm">{team.name}</span>
                            <p className="text-[10px] text-slate-500 font-mono">{team.category}</p>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5 text-slate-600 font-medium">
                        {team.city}, {team.state}
                      </td>

                      <td className="p-3.5 font-mono text-slate-700">
                        {team.membersCount.toLocaleString()}
                      </td>

                      <td className="p-3.5 font-mono font-bold text-emerald-700">
                        {team.scoreKg} kg
                      </td>

                      <td className="p-3.5 text-right font-mono font-black text-emerald-800">
                        {team.leadPercent}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
