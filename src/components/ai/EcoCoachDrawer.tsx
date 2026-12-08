'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAppState } from '@/context/AppStateContext';
import { EcoCoachOrb3D } from '../3d/EcoCoachOrb3D';
import {
  Sparkles,
  Send,
  X,
  Bot,
  User,
  ArrowRight,
  HelpCircle,
  Zap,
  MapPin,
  Scan,
  Languages,
} from 'lucide-react';

export const EcoCoachDrawer: React.FC = () => {
  const { chatMessages, sendCoachMessage, isCoachThinking, currentUser, updateUserProfile } = useAppState();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [selectedLang, setSelectedLang] = useState<'English' | 'Hindi' | 'Hinglish'>(
    currentUser?.preferredLanguage || 'English'
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePromptChips = selectedLang === 'Hindi'
    ? [
        'दूध के पैकेट कहाँ डालें?',
        'चाय पत्ती से खाद कैसे बनाएं?',
        'बैटरी कैसे रीसायकल करें?',
        'स्वीगी कूपन कैसे पाएं?',
        'पुराना फोन कहाँ जमा करें?',
        'स्वच्छ भारत नियम क्या हैं?',
      ]
    : selectedLang === 'Hinglish'
    ? [
        'Doodh ka packet kahan daalein?',
        'Chai patti compost kaise karein?',
        'Battery safe disposal?',
        'Swiggy coupon kaise milega?',
        'Purana phone recycle karein',
        'Eco points kaise badhayein?',
      ]
    : [
        'Where do I throw milk packets?',
        'How to compost spent chai patti?',
        'Where do I throw lithium batteries?',
        'How do I earn Swiggy coupons?',
        'How to recycle old smartphone?',
        'What are SWM 2016 rules in India?',
      ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isOpen]);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;
    sendCoachMessage(text.trim());
    setInputText('');
  };

  const handleLanguageChange = (lang: 'English' | 'Hindi' | 'Hinglish') => {
    setSelectedLang(lang);
    updateUserProfile({ preferredLanguage: lang });
  };

  const renderFormattedText = (content: string) => {
    return content.split('\n').map((line, idx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <span key={idx} className="block min-h-[1.2em]">
          {parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={pIdx} className="font-bold text-white">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith('*') && part.endsWith('*')) {
              return (
                <em key={pIdx} className="italic text-emerald-300">
                  {part.slice(1, -1)}
                </em>
              );
            }
            return part;
          })}
        </span>
      );
    });
  };

  return (
    <>
      {/* Floating 3D Glowing Orb Trigger */}
      <EcoCoachOrb3D onClick={() => setIsOpen(!isOpen)} isOpen={isOpen} />

      {/* Slide-over Chat Interface Drawer */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[92vw] sm:w-[440px] max-h-[600px] h-[600px] glass-panel-glow rounded-3xl border border-emerald-500/40 shadow-2xl flex flex-col overflow-hidden animate-scale-up text-white backdrop-blur-2xl">
          {/* Drawer Header */}
          <div className="p-3.5 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-emerald-950/90 border border-emerald-500/40 flex items-center justify-center text-white text-base shadow-md">
                🤖
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-white">EcoCoach AI</h3>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <p className="text-[10px] text-emerald-400 font-mono">
                  {selectedLang === 'Hindi' ? 'हिन्दी एवं अंग्रेज़ी दोनों समर्थित' : 'Bilingual Hindi & English Support'}
                </p>
              </div>
            </div>

            {/* Language Quick Switcher */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 shadow-inner">
              {(['English', 'Hinglish', 'Hindi'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleLanguageChange(lang)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
                    selectedLang === lang
                      ? 'bg-emerald-500 text-slate-950 shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lang === 'Hindi' ? 'हिन्दी' : lang}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-950/80">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ecocoach' && (
                  <div className="w-7 h-7 rounded-xl bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-xs text-emerald-300 shrink-0 mt-0.5 shadow-md">
                    <Bot className="w-4 h-4 text-emerald-400" />
                  </div>
                )}

                <div
                  className={`max-w-[84%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 rounded-br-none shadow-md font-bold'
                      : 'bg-slate-900/90 text-slate-200 rounded-bl-none border border-slate-800 shadow-md'
                  }`}
                >
                  <div>{renderFormattedText(msg.text)}</div>

                  {msg.actionButton && (
                    <div className="mt-3 pt-2.5 border-t border-slate-800">
                      <a
                        href={
                          msg.actionButton.actionType === 'open_scanner'
                            ? '#scanner'
                            : msg.actionButton.actionType === 'open_map'
                            ? '#hotspots'
                            : msg.actionButton.actionType === 'open_rewards'
                            ? '#rewards'
                            : '#missions'
                        }
                        onClick={() => setIsOpen(false)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-[11px] hover:bg-emerald-400 shadow-xs transition-transform hover:scale-105"
                      >
                        <span>{msg.actionButton.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-slate-200 shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isCoachThinking && (
              <div className="flex gap-2.5 items-center text-xs text-slate-400">
                <div className="w-7 h-7 rounded-xl bg-emerald-950 border border-emerald-500/40 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-emerald-400 animate-spin" />
                </div>
                <span>
                  {selectedLang === 'Hindi'
                    ? 'इकोकोच AI सटीक नियम जांच रहा है...'
                    : 'EcoCoach AI is analyzing SWM rules...'}
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Suggestions in Selected Language */}
          <div className="p-2 bg-slate-900 border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {samplePromptChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                className="px-2.5 py-1 rounded-xl text-[11px] font-medium bg-slate-950 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 whitespace-nowrap shrink-0 transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 border-t border-slate-800 bg-slate-950 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                selectedLang === 'Hindi'
                  ? 'कचरा अलग करने के नियम पूछें...'
                  : selectedLang === 'Hinglish'
                  ? 'Kuch bhi pucho... (e.g. Milk pouch, Chai patti)'
                  : 'Ask about waste sorting, recycling, XP...'
              }
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500"
            />

            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-transform hover:scale-105"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
