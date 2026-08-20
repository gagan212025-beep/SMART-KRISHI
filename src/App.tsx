import React, { useState } from 'react';
import { 
  Sprout, 
  Sparkles, 
  CloudSun, 
  Layers, 
  TrendingUp, 
  MessageSquareText, 
  Building2, 
  HeartHandshake, 
  PhoneCall, 
  Languages, 
  ShieldCheck,
  CheckCircle2,
  Mic
} from 'lucide-react';
import { LanguageCode } from './types';
import { TRANSLATIONS } from './data/translations';
import { Navbar } from './components/Navbar';
import { CropDoctor } from './components/CropDoctor';
import { WeatherAdvisory } from './components/WeatherAdvisory';
import { SoilPlanner } from './components/SoilPlanner';
import { MandiTracker } from './components/MandiTracker';
import { KrishiMitraChat } from './components/KrishiMitraChat';
import { GovtSchemes } from './components/GovtSchemes';
import { VoiceModal } from './components/VoiceModal';
import { FeedbackModal } from './components/FeedbackModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('doctor');
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('en');
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState<boolean>(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState<boolean>(false);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col font-sans selection:bg-emerald-200">
      {/* Primary Sticky Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentLanguage={currentLanguage}
        setCurrentLanguage={setCurrentLanguage}
        onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Research & NABARD Supporting Metrics Strip */}
        <div className="bg-emerald-900 text-emerald-100 rounded-2xl px-4 py-2.5 mb-6 text-xs flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-emerald-950 font-bold px-2 py-0.5 rounded text-[10px]">
              NABARD
            </span>
            <span className="font-medium">
              {t.nabardBanner}
            </span>
          </div>
          <button
            onClick={() => setIsFeedbackOpen(true)}
            className="flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold cursor-pointer underline text-[11px]"
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>{t.shareFeedback}</span>
          </button>
        </div>

        {/* Tab Modules */}
        {activeTab === 'doctor' && <CropDoctor currentLanguage={currentLanguage} />}
        {activeTab === 'weather' && <WeatherAdvisory currentLanguage={currentLanguage} />}
        {activeTab === 'soil' && <SoilPlanner currentLanguage={currentLanguage} />}
        {activeTab === 'mandi' && <MandiTracker currentLanguage={currentLanguage} />}
        {activeTab === 'chat' && <KrishiMitraChat currentLanguage={currentLanguage} />}
        {activeTab === 'schemes' && <GovtSchemes currentLanguage={currentLanguage} />}
      </main>

      {/* Persistent Voice Floating Action Button (FAB) */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsVoiceModalOpen(true)}
          className="bg-gradient-to-tr from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 p-4 rounded-full shadow-2xl shadow-amber-500/40 flex items-center gap-2 font-black transition-all hover:scale-110 cursor-pointer border-2 border-white group"
          title={t.voiceAiBtn}
        >
          <Mic className="w-6 h-6 text-slate-950 animate-pulse" />
          <span className="hidden group-hover:inline text-xs font-bold pr-1">
            {t.voiceAiBtn}
          </span>
        </button>
      </div>

      {/* Voice Assistant Fullscreen Modal */}
      <VoiceModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        currentLanguage={currentLanguage}
      />

      {/* Feedback & Impact Modal */}
      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        currentLanguage={currentLanguage}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 border-t border-slate-800 mt-12 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center">
                <Sprout className="w-5 h-5 text-white" />
              </div>
              <span className="text-base font-bold font-serif">{t.appTitle}</span>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <span className="text-slate-300">Smart India Hackathon 2025 (SIH25010)</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">{t.icarAligned}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
            <p>
              {t.footerMission}
            </p>
            <div className="flex items-center gap-4">
              <span className="text-slate-400">{t.footerHelpline}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
