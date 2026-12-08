'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { WasteCategoryType } from '@/types';
import { WASTE_CATEGORIES } from '@/lib/mockData';
import { X, MapPin, Camera, AlertTriangle, Sparkles, Check } from 'lucide-react';

interface ReportHotspotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportHotspotModal: React.FC<ReportHotspotModalProps> = ({ isOpen, onClose }) => {
  const { reportHotspot } = useAppState();

  const [title, setTitle] = useState('');
  const [locationName, setLocationName] = useState('Market Area Sector 4');
  const [category, setCategory] = useState<WasteCategoryType>('plastic');
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high'>('high');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=600&auto=format&fit=crop&q=80'
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    reportHotspot({
      title,
      locationName,
      lat: 28.615 + (Math.random() - 0.5) * 0.04,
      lng: 77.21 + (Math.random() - 0.5) * 0.04,
      severity,
      category,
      description: description || 'Excess waste overflow requiring immediate municipal collection dispatch.',
      imageUrl,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 relative shadow-2xl animate-scale-up text-slate-900">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-2xl shadow-xs">
            📍
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase text-rose-800 font-bold">
                Citizen GIS Dispatch
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold border border-emerald-200">
                +15 Eco Points
              </span>
            </div>
            <h3 className="text-xl font-black text-slate-900">Report Waste Hotspot</h3>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
              Hotspot Title / Problem
            </label>
            <input
              type="text"
              placeholder="e.g., Overflowing Plastic Dump near Park Gate"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-600" />
                <span>Location Landmark</span>
              </label>
              <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                Primary Waste Type
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as WasteCategoryType)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-emerald-500 capitalize"
              >
                {WASTE_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
              Urgency Severity Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'low', label: '🟢 Low (Minor)', color: 'border-emerald-500 bg-emerald-50 text-emerald-900' },
                { id: 'medium', label: '🟡 Medium (Growing)', color: 'border-amber-500 bg-amber-50 text-amber-900' },
                { id: 'high', label: '🔴 High (Hazard)', color: 'border-rose-500 bg-rose-50 text-rose-900' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSeverity(s.id as any)}
                  className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                    severity === s.id
                      ? s.color
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
              Description (Optional details)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe condition, obstruction, or nearby hazards..."
              rows={2}
              className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-1 flex items-center gap-1">
              <Camera className="w-3.5 h-3.5 text-rose-600" />
              <span>Evidence Photo URL</span>
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-emerald-500 font-mono text-[11px]"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Dispatches directly to Municipal SWM cell
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs text-slate-600 hover:text-slate-900 bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-xs"
              >
                Dispatch Report
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
