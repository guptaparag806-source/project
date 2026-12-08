'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { WasteCategoryType } from '@/types';
import { WASTE_CATEGORIES } from '@/lib/mockData';
import { X, MapPin, AlertTriangle, Sparkles, Upload } from 'lucide-react';

interface ReportHotspotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportHotspotModal: React.FC<ReportHotspotModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { reportHotspot } = useAppState();

  const [title, setTitle] = useState('');
  const [locationName, setLocationName] = useState('Indore Vijay Nagar Market Area');
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high'>('high');
  const [category, setCategory] = useState<WasteCategoryType>('plastic');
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
      lat: 22.7533,
      lng: 75.8937,
      severity,
      category,
      description,
      imageUrl,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="glass-panel-glow rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-rose-500/30 relative shadow-2xl animate-scale-up text-white backdrop-blur-xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-rose-950/80 border border-rose-500/40 flex items-center justify-center text-2xl shadow-md">
            📍
          </div>
          <div>
            <h3 className="text-xl font-black text-white">Report Waste Hotspot</h3>
            <p className="text-xs text-slate-400">Pin illegal dumps or overflowing municipal bins for swift cleanup</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
              Hotspot Title / Spot Name
            </label>
            <input
              type="text"
              placeholder="e.g. Garment Carton Dump behind Market"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-rose-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Location Name
              </label>
              <input
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-rose-500"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Severity Level
              </label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-rose-500"
              >
                <option value="high">🔴 High (Urgent)</option>
                <option value="medium">🟡 Medium</option>
                <option value="low">🟢 Low</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
              Primary Waste Stream
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-rose-500 capitalize"
            >
              {WASTE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
              Description / Notes
            </label>
            <textarea
              rows={2}
              placeholder="Describe the pile, odor, or blockage..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-rose-500 resize-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs shadow-lg shadow-rose-600/25 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Submit Hotspot Report (+15 XP)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
