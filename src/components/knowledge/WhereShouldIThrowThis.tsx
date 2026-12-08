'use client';

import React, { useState } from 'react';
import { WASTE_ENCYCLOPEDIA } from '@/lib/mockData';
import { WasteSearchItem } from '@/types';
import {
  Search,
  MapPin,
  AlertTriangle,
  ArrowRight,
  HelpCircle,
  Sparkles,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export const WhereShouldIThrowThis: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<WasteSearchItem | null>(WASTE_ENCYCLOPEDIA[0]);

  const filteredItems = WASTE_ENCYCLOPEDIA.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.disposalSummary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const quickSearchTags = [
    'Amul Milk Pouch',
    'Chai Patti (Tea)',
    'Diwali Diya / Kulhad',
    'Pooja Flowers (Nirmalya)',
    'Chips / Namkeen Packet',
    'Coconut Shell',
    'All-Out / GoodKnight',
    'Old Smartphone (ई-कचरा)',
  ];

  return (
    <section id="knowledge" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-sans font-semibold tracking-wide mb-3 backdrop-blur-md">
          <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>स्वच्छता ज्ञानकोश • Household Sorting Encyclopedia</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Where Should I <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">Throw This?</span>
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-300">
          Instant answers for everyday Indian household items (दूध के पैकेट, चाय पत्ती, दीये, मिठाई के डिब्बे, ई-कचरा).
        </p>
      </div>

      {/* Main Search Bar & Quick Chips */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-emerald-400 group-focus-within:text-emerald-300">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 Search item (e.g., milk packet, chai patti, diya, smartphone, medicine, coconut)..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[#0a181b]/90 border border-slate-700/80 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 shadow-xl backdrop-blur-md transition-all"
          />
        </div>

        {/* Quick Search Chips */}
        <div className="flex flex-wrap items-center gap-2 mt-4 justify-center">
          <span className="text-xs text-slate-400 font-sans font-medium">Frequent Searches:</span>
          {quickSearchTags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setSearchQuery(tag.split(' ')[0]);
                const found = WASTE_ENCYCLOPEDIA.find((i) => i.name.toLowerCase().includes(tag.toLowerCase().split(' ')[0]));
                if (found) setSelectedItem(found);
              }}
              className="px-3.5 py-1.5 rounded-xl text-xs bg-[#0b1b1e]/90 border border-slate-800 hover:border-emerald-500/50 hover:bg-[#122b30] text-slate-200 hover:text-emerald-300 transition-all font-medium backdrop-blur-xs shadow-xs"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
        {/* Left: Search Results List */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group ${
                  selectedItem?.id === item.id
                    ? 'bg-emerald-950/70 border-emerald-500/60 shadow-lg shadow-emerald-950/50'
                    : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl p-2 rounded-xl bg-slate-800/80 border border-slate-700 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-emerald-300">
                      {item.name}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">{item.categoryName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            ))
          ) : (
            <div className="p-8 text-center bg-slate-900/60 rounded-3xl border border-slate-800 text-slate-400 text-xs font-mono">
              No matching item found. Try asking EcoCoach AI for custom advice!
            </div>
          )}
        </div>

        {/* Right: Detailed Guide Card for Selected Item */}
        <div className="lg:col-span-7">
          {selectedItem && (
            <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 text-white space-y-5 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-3xl shadow-md">
                    {selectedItem.icon}
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                      {selectedItem.categoryName} Stream
                    </span>
                    <h3 className="text-2xl font-black text-white mt-0.5">{selectedItem.name}</h3>
                  </div>
                </div>

                <span
                  className="px-3 py-1 rounded-full text-xs font-bold font-mono shrink-0 border"
                  style={{
                    backgroundColor: `${selectedItem.color}20`,
                    borderColor: selectedItem.color,
                    color: selectedItem.color,
                  }}
                >
                  {selectedItem.hindiName}
                </span>
              </div>

              {/* Summary */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-bold">Summary</span>
                <p className="text-sm text-slate-200 leading-relaxed font-medium">
                  {selectedItem.disposalSummary}
                </p>
              </div>

              {/* Tips & Dos and Don'ts */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono uppercase text-slate-400 font-bold">
                  Recommended Protocol
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-1">
                    <p className="font-bold text-emerald-400 flex items-center gap-1.5">
                      <span>✓</span> Do This
                    </p>
                    <p className="text-slate-300 leading-relaxed">{selectedItem.dos}</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-rose-950/40 border border-rose-500/30 space-y-1">
                    <p className="font-bold text-rose-400 flex items-center gap-1.5">
                      <span>✗</span> Avoid This
                    </p>
                    <p className="text-slate-300 leading-relaxed">{selectedItem.donts}</p>
                  </div>
                </div>
              </div>

              {/* Nearest Point Box */}
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-bold text-white">Nearest Designated Drop</p>
                    <p className="text-slate-400 text-[11px]">{selectedItem.nearestFacility}</p>
                  </div>
                </div>
                <a
                  href="#hotspots"
                  className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors shrink-0 shadow-xs"
                >
                  Directions →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
