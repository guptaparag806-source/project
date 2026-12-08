'use client';

import React from 'react';
import { Heart, Quote, CheckCircle2, Sparkles, Star } from 'lucide-react';

export const GroundVoicesSection: React.FC = () => {
  const stories = [
    {
      name: 'Rameshwar Ji',
      role: 'Senior Safai Mitra, Indore (#1 Cleanest City for 7 Years)',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
      quote: '“Bhaiya, doodh ke packet ka chhota kona alag se mat kaata karo. Woh itna chhota hota hai ki machine me nahi aata aur naale me fas kar jal-jamao karta hai. Kona packet se laga rehne do!”',
      tag: '🥛 Milk Pouch Tip',
      impact: '100% Microplastic Prevention',
      location: 'Indore, MP',
      badge: '👑 Swachhata Ratan'
    },
    {
      name: 'Geetha Akka',
      role: 'Dry Waste Collection Incharge, BBMP Bengaluru',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
      quote: '“Whenever households rinse their plastic containers and sweet boxes before dropping them, our sorting time drops by 60%, and no foul smell attracts pests. Your 1-minute wash makes our dignity at work possible.”',
      tag: '🧼 Clean Dry Waste',
      impact: 'Dignified Labor & 90% Faster Sorting',
      location: 'Bengaluru, KA',
      badge: '✨ Green Champion'
    },
    {
      name: 'Santosh Bhai',
      role: 'Kabadiwala & Scrap Aggregator, Lajpat Nagar Delhi',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
      quote: '“Agar cardboard dry aur saaf mile toh paper mills me achha rate milta hai. Oily samosa paper ya wet food kabhi raddi me mat milao — alag rakhne se raddi ka poora daam milta hai.”',
      tag: '📦 Clean Raddi Value',
      impact: 'Fair Scrap Economy & Fair Rates',
      location: 'New Delhi',
      badge: '⚡ Circular Economy Hero'
    },
    {
      name: 'Sneha & Priya',
      role: 'Vikrant University Green Hostel Council, MP',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      quote: '“Humne hostel mess me spent chai patti aur vegetable trimmings ke liye alag green bin lagaya. Ab hamare college botanical garden me 100% organic compost banta hai!”',
      tag: '🍃 Hostel Composting',
      impact: '45kg Waste Diverted / Week',
      location: 'Vikrant Campus',
      badge: '🌱 Student Eco Leader'
    }
  ];

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Soft Glow */}
      <div className="glow-orb-amber w-[400px] h-[400px] top-1/2 -left-20 opacity-20 pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1b1408]/90 border border-amber-500/40 text-amber-300 text-xs font-sans font-semibold tracking-wide mb-3 backdrop-blur-md">
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          <span>ज़मीनी सीख • Ground Voices & Safai Mitra Stories</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Every Habit Has a <span className="bg-gradient-to-r from-amber-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">Human Story</span>
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-300">
          Small acts in our kitchens change the lives of the sanitation heroes keeping Indian cities clean.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {stories.map((s, idx) => (
          <div
            key={idx}
            className="eco-card rounded-3xl p-6 border border-slate-800/90 flex flex-col justify-between hover:border-emerald-500/40 hover:shadow-2xl transition-all backdrop-blur-xl group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-sans font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                  {s.tag}
                </span>
                <Quote className="w-5 h-5 text-emerald-400/40 group-hover:text-emerald-400 transition-colors" />
              </div>

              <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed italic mb-6">
                {s.quote}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800/80 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-emerald-500/50 group-hover:ring-emerald-400 shrink-0 shadow-md">
                  <img src={s.avatar} alt={s.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-white group-hover:text-emerald-300 truncate">{s.name}</h4>
                  <p className="text-[10px] text-slate-400 leading-tight line-clamp-1">{s.role}</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/40 font-mono">
                <span className="text-emerald-400 font-semibold">{s.badge}</span>
                <span>{s.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
