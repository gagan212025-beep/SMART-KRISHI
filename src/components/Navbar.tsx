import React from 'react';
import { 
  Sprout, 
  CloudSun, 
  Layers, 
  TrendingUp, 
  MessageSquareText, 
  Building2, 
  PhoneCall, 
  Languages,
  Mic,
  Sparkles
} from 'lucide-react';
import { LanguageCode } from '../types';
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentLanguage: LanguageCode;
  setCurrentLanguage: (lang: LanguageCode) => void;
  onOpenVoiceModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentLanguage,
  setCurrentLanguage,
  onOpenVoiceModal,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const navItems = [
    { id: 'doctor', label: t.tabDoctor, icon: Sprout, badge: 'AI Vision' },
    { id: 'weather', label: t.tabWeather, icon: CloudSun, badge: 'Live' },
    { id: 'soil', label: t.tabSoil, icon: Layers, badge: 'NPK' },
    { id: 'mandi', label: t.tabMandi, icon: TrendingUp, badge: 'APMC' },
    { id: 'chat', label: t.tabChat, icon: MessageSquareText, badge: 'Voice' },
    { id: 'schemes', label: t.tabSchemes, icon: Building2, badge: 'Govt' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs">
      {/* Top Kisan Toll-Free Alert Banner */}
      <div className="bg-emerald-800 text-emerald-50 px-4 py-1.5 text-xs sm:text-sm font-medium flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 max-w-2xl">
          <span className="bg-amber-400 text-emerald-950 font-bold px-2 py-0.5 rounded text-[11px] uppercase tracking-wider">
            {t.sihBadge}
          </span>
          <span className="hidden sm:inline text-emerald-200">|</span>
          <div className="flex items-center gap-1.5 text-emerald-100">
            <PhoneCall className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>{t.helplineText}</span>
          </div>
        </div>

        {/* Language Selector in Header */}
        <div className="flex items-center gap-2 ml-auto">
          <Languages className="w-4 h-4 text-emerald-300" />
          <select
            value={currentLanguage}
            onChange={(e) => setCurrentLanguage(e.target.value as LanguageCode)}
            className="bg-emerald-900/90 text-white text-xs sm:text-sm rounded-lg px-2.5 py-1 border border-emerald-600 focus:outline-none focus:ring-2 focus:ring-amber-400 font-medium cursor-pointer"
            aria-label="Select Language"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code} className="bg-slate-900 text-white">
                {lang.flagEmoji} {lang.name} ({lang.nativeName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand Title */}
          <div 
            onClick={() => setActiveTab('doctor')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-2xl font-black tracking-tight text-slate-900 font-serif">
                  {t.appTitle}
                </h1>
                <span className="hidden md:inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full font-semibold border border-emerald-200">
                  <Sparkles className="w-3 h-3 text-emerald-600" /> AI Doctor
                </span>
              </div>
              <p className="text-xs text-slate-500 line-clamp-1 font-medium">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Quick Voice Assistant Floating Button for Farmers */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenVoiceModal}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl shadow-md shadow-emerald-700/25 font-semibold text-xs sm:text-sm transition-all hover:scale-[1.02] cursor-pointer"
            >
              <div className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />
              <Mic className="w-4 h-4 text-amber-200" />
              <span className="hidden sm:inline">{t.voiceAiBtn}</span>
              <span className="sm:hidden">{t.voiceShort || 'Voice AI'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex overflow-x-auto no-scrollbar gap-1 sm:gap-2 pb-2 pt-1 border-t border-slate-100">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-700/20'
                    : 'text-slate-600 hover:text-emerald-800 hover:bg-emerald-50/80 bg-slate-50/70 border border-slate-200/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                    isActive ? 'bg-emerald-800 text-amber-300' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
