'use client';

import React, { useState } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { WasteCategoryType } from '@/types';
import { WASTE_CATEGORIES, INITIAL_COLLECTION_POINTS } from '@/lib/mockData';
import { X, Sparkles, Camera, MapPin, Scale, ShieldCheck } from 'lucide-react';

interface DisposalProofModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: WasteCategoryType;
}

export const DisposalProofModal: React.FC<DisposalProofModalProps> = ({
  isOpen,
  onClose,
  defaultCategory = 'plastic',
}) => {
  const { submitDisposalProof, collectionPoints } = useAppState();

  const [category, setCategory] = useState<WasteCategoryType>(defaultCategory);
  const [itemName, setItemName] = useState('Sorted PET Plastic Containers');
  const [quantityKg, setQuantityKg] = useState<number>(2.5);
  const [selectedPointId, setSelectedPointId] = useState<string>(collectionPoints[0].id);
  const [imageUrl, setImageUrl] = useState<string>(
    'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=80'
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const point = collectionPoints.find((cp) => cp.id === selectedPointId) || collectionPoints[0];

    submitDisposalProof({
      category,
      itemName,
      quantityKg: Number(quantityKg),
      image: imageUrl,
      locationName: point.name,
      partnerId: point.partnerId,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="glass-panel-glow rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-emerald-500/30 relative shadow-2xl animate-scale-up text-white backdrop-blur-xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-2xl shadow-md">
            📋
          </div>
          <div>
            <h3 className="text-xl font-black text-white">Log Disposal Proof</h3>
            <p className="text-xs text-slate-400">Record your verified drop-off to earn points</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
              Waste Category
            </label>
            <div className="grid grid-cols-4 gap-2">
              {WASTE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center gap-1 ${
                    category === cat.id
                      ? 'bg-emerald-950 border-emerald-500 text-emerald-300 shadow-md ring-1 ring-emerald-400/40'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <span className="text-xl">{cat.icon}</span>
                  <span className="capitalize text-[10px] truncate w-full text-center">{cat.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
              Item Description
            </label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Estimated Weight (Kg)
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={quantityKg}
                onChange={(e) => setQuantityKg(Number(e.target.value))}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Collection Hub
              </label>
              <select
                value={selectedPointId}
                onChange={(e) => setSelectedPointId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500 truncate font-mono"
              >
                {collectionPoints.map((cp) => (
                  <option key={cp.id} value={cp.id} className="bg-slate-900 text-white">
                    {cp.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Submit & Earn +{Math.round(quantityKg * 10)} XP</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
