'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { WasteHotspot, CollectionPoint } from '@/types';
import { ReportHotspotModal } from '../common/ReportHotspotModal';
import {
  MapPin,
  AlertTriangle,
  Building2,
  Navigation,
  Sparkles,
  Plus,
  Compass,
  ArrowRight,
  Filter,
  CheckCircle2,
  Radio,
} from 'lucide-react';

export const HotspotMap: React.FC = () => {
  const { hotspots, collectionPoints, updateHotspotStatus } = useAppState();

  const [activeLayer, setActiveLayer] = useState<'hotspots' | 'hubs'>('hotspots');
  const [selectedHotspot, setSelectedHotspot] = useState<WasteHotspot | null>(hotspots[0] || null);
  const [selectedCollectionPoint, setSelectedCollectionPoint] = useState<CollectionPoint | null>(null);
  const [severityFilter, setSeverityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [showReportModal, setShowReportModal] = useState(false);

  const filteredHotspots = hotspots.filter((h) => {
    if (severityFilter === 'all') return true;
    return h.severity === severityFilter;
  });

  return (
    <section id="hotspots" className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider mb-3 backdrop-blur-md">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Waste Hotspot Radar Map</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            City Waste <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Hotspot Radar</span>
          </h2>
          <p className="mt-2 text-sm text-slate-300 max-w-2xl">
            Live interactive radar tracking overflowing bins, illegal garbage piles, and verified collection hubs. Report any dump to earn +15 XP.
          </p>
        </div>

        <button
          onClick={() => setShowReportModal(true)}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-black text-xs shadow-lg shadow-rose-600/25 flex items-center justify-center gap-2 shrink-0 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Report Hotspot (+15 XP)</span>
        </button>
      </div>

      {/* Map Control Bar: Layers & Severity Filters */}
      <div className="glass-panel rounded-2xl p-4 mb-6 border border-slate-800 flex flex-wrap items-center justify-between gap-4 backdrop-blur-xl">
        {/* Layer Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => {
              setActiveLayer('hotspots');
              setSelectedCollectionPoint(null);
              if (hotspots.length > 0) setSelectedHotspot(hotspots[0]);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeLayer === 'hotspots'
                ? 'bg-rose-950 text-rose-300 border border-rose-500/40 shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>Waste Hotspots ({hotspots.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveLayer('hubs');
              setSelectedHotspot(null);
              if (collectionPoints.length > 0) setSelectedCollectionPoint(collectionPoints[0]);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeLayer === 'hubs'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Collection Hubs ({collectionPoints.length})</span>
          </button>
        </div>

        {/* Severity Badges (🟢 Low, 🟡 Medium, 🔴 High) */}
        {activeLayer === 'hotspots' && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Severity:
            </span>
            {(['all', 'high', 'medium', 'low'] as const).map((sev) => (
              <button
                key={sev}
                onClick={() => setSeverityFilter(sev)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize transition-all border ${
                  severityFilter === sev
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {sev === 'all'
                  ? 'All'
                  : sev === 'high'
                  ? '🔴 High'
                  : sev === 'medium'
                  ? '🟡 Med'
                  : '🟢 Low'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Map Visual Canvas + Interactive Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Radar Map Visualization Canvas */}
        <div className="lg:col-span-8 bg-slate-950 rounded-3xl p-6 border border-slate-800 min-h-[440px] relative overflow-hidden flex flex-col justify-between shadow-2xl">
          {/* Radar Center Coordinate Overlay */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <Navigation className="w-3.5 h-3.5 animate-pulse" />
              <span>METRO SECTOR RADAR 28.6139° N, 77.2090° E</span>
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 font-bold border border-emerald-500/30">
              SATELLITE SYNC: ACTIVE
            </span>
          </div>

          {/* Interactive Radar Pins Grid */}
          <div className="relative z-10 my-8 h-64 sm:h-80 w-full">
            {/* Map Roads & Boundary Schematic Lines */}
            <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
              <path d="M 50,150 Q 200,80 450,150 T 800,120" stroke="#10b981" strokeWidth="2" fill="none" />
              <path d="M 120,30 Q 300,200 650,220" stroke="#06b6d4" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
              <circle cx="50%" cy="50%" r="120" stroke="#334155" strokeWidth="1" fill="none" />
              <circle cx="50%" cy="50%" r="60" stroke="#334155" strokeWidth="1" fill="none" />
            </svg>

            {/* Render Hotspot Pins */}
            {activeLayer === 'hotspots' &&
              filteredHotspots.map((spot, idx) => {
                const isSelected = selectedHotspot?.id === spot.id;
                const topPos = 20 + ((idx * 27) % 60);
                const leftPos = 15 + ((idx * 33) % 70);

                return (
                  <button
                    key={spot.id}
                    onClick={() => setSelectedHotspot(spot)}
                    style={{ top: `${topPos}%`, left: `${leftPos}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-2xl transition-all duration-300 flex items-center gap-1.5 shadow-xl group ${
                      isSelected
                        ? 'bg-rose-500 text-white scale-125 z-30 ring-4 ring-rose-500/30 animate-bounce'
                        : 'bg-slate-900 border border-slate-700 text-slate-200 hover:scale-110 z-20'
                    }`}
                  >
                    <span className="text-xs">
                      {spot.severity === 'high' ? '🔴' : spot.severity === 'medium' ? '🟡' : '🟢'}
                    </span>
                    <span className="text-[10px] font-bold font-mono max-w-[100px] truncate hidden sm:inline">
                      {spot.title.split(' ')[0]}
                    </span>
                  </button>
                );
              })}

            {/* Render Collection Hub Pins */}
            {activeLayer === 'hubs' &&
              collectionPoints.map((hub, idx) => {
                const isSelected = selectedCollectionPoint?.id === hub.id;
                const topPos = 25 + ((idx * 31) % 55);
                const leftPos = 20 + ((idx * 29) % 65);

                return (
                  <button
                    key={hub.id}
                    onClick={() => setSelectedCollectionPoint(hub)}
                    style={{ top: `${topPos}%`, left: `${leftPos}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-2xl transition-all duration-300 flex items-center gap-1.5 shadow-xl ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 scale-125 z-30 ring-4 ring-emerald-500/30'
                        : 'bg-slate-900 border border-emerald-500/30 text-emerald-400 hover:scale-110 z-20'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span className="text-[10px] font-bold font-mono max-w-[110px] truncate hidden sm:inline">
                      {hub.name.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
          </div>

          {/* Map Footer Note */}
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-slate-800/80 pt-3">
            <span>⚡ Click any radar blip to inspect live severity status</span>
            <span className="text-emerald-400">GPS ACCURACY: ±3.2m</span>
          </div>
        </div>

        {/* Right: Inspector Detail Panel */}
        <div className="lg:col-span-4">
          {activeLayer === 'hotspots' && selectedHotspot ? (
            <div className="glass-panel-glow rounded-3xl p-6 border border-rose-500/30 text-white space-y-4 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-rose-950 text-rose-300 border border-rose-500/30">
                  {selectedHotspot.severity.toUpperCase()} SEVERITY
                </span>
                <span className="text-[10px] font-mono text-slate-400">{selectedHotspot.reportedAt}</span>
              </div>

              <div className="h-36 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 relative">
                <img
                  src={selectedHotspot.imageUrl}
                  alt={selectedHotspot.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 text-[10px] font-mono bg-slate-950/80 px-2 py-0.5 rounded text-white border border-slate-700">
                  📸 Citizen GPS Capture
                </span>
              </div>

              <div>
                <h4 className="text-base font-bold text-white">{selectedHotspot.title}</h4>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-1 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>{selectedHotspot.locationName}</span>
                </p>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
                {selectedHotspot.description}
              </p>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Status: <strong className="text-amber-400 uppercase">{selectedHotspot.status}</strong></span>
                <button
                  onClick={() => updateHotspotStatus(selectedHotspot.id, 'cleaned')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-colors"
                >
                  Mark Cleared
                </button>
              </div>
            </div>
          ) : activeLayer === 'hubs' && selectedCollectionPoint ? (
            <div className="glass-panel-glow rounded-3xl p-6 border border-emerald-500/30 text-white space-y-4 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  MUNICIPAL DROP HUB
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {selectedCollectionPoint.distance || (selectedCollectionPoint.distanceKm ? `${selectedCollectionPoint.distanceKm} km` : '1.4 km')}
                </span>
              </div>

              <div>
                <h4 className="text-base font-bold text-white">{selectedCollectionPoint.name}</h4>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-1 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{selectedCollectionPoint.address}</span>
                </p>
              </div>

              <div className="space-y-1.5 p-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs">
                <div className="flex justify-between font-mono">
                  <span className="text-slate-400">Bin Capacity:</span>
                  <span className="text-emerald-400 font-bold">{selectedCollectionPoint.currentCapacityPercent}% Full</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ width: `${selectedCollectionPoint.currentCapacityPercent}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1 text-xs font-mono text-slate-300">
                <p className="text-slate-400">Accepted Material Streams:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedCollectionPoint.acceptedCategories.map((cat) => (
                    <span key={cat} className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] capitalize text-white">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="#scanner"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-500/25"
              >
                <span>Navigate & Scan Items</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-8 border border-slate-800 text-center text-slate-400 text-xs font-mono">
              Select any radar marker to view detailed telemetry
            </div>
          )}
        </div>
      </div>

      {/* Report Hotspot Modal */}
      {showReportModal && (
        <ReportHotspotModal
          isOpen={showReportModal}
          onClose={() => setShowReportModal(false)}
        />
      )}
    </section>
  );
};
