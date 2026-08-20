import React from 'react';
import { 
  Building2, 
  ExternalLink, 
  PhoneCall, 
  CheckCircle2, 
  FileText, 
  BadgeCheck, 
  Sparkles,
  ShieldCheck,
  Coins
} from 'lucide-react';
import { LanguageCode } from '../types';
import { GOVT_SCHEMES } from '../data/schemesData';
import { TRANSLATIONS } from '../data/translations';
import { AudioPlayerButton } from './AudioPlayerButton';

interface GovtSchemesProps {
  currentLanguage: LanguageCode;
}

export const GovtSchemes: React.FC<GovtSchemesProps> = ({ currentLanguage }) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-700/60 border border-blue-500/30 text-blue-200 text-xs px-3 py-1 rounded-full font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Direct Farmer Benefit & Welfare Schemes</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-serif text-white">
            {t.tabSchemes}
          </h2>
          <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
            Direct farmer benefit initiatives: PM-Kisan Samman Nidhi, Crop Insurance (PMFBY), Soil Health Card, and subsidized agricultural credit guidelines.
          </p>
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GOVT_SCHEMES.map((scheme) => {
          const voiceAudioText = currentLanguage === 'en'
            ? `${scheme.title}. Benefit: ${scheme.benefitAmount}. Key eligibility: ${scheme.eligibility.join(', ')}. Required documents: ${scheme.documentsRequired.join(', ')}. Helpline: ${scheme.helpline}.`
            : `${scheme.title}। इस योजना का लाभ: ${scheme.benefitAmount}। मुख्य पात्रता: ${scheme.eligibility.join(', ')}। आवश्यक दस्तावेज: ${scheme.documentsRequired.join(', ')}। हेल्पलाइन नंबर: ${scheme.helpline}।`;

          return (
            <div
              key={scheme.id}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="bg-blue-100 text-blue-900 text-xs font-bold px-2.5 py-0.5 rounded-full">
                      {scheme.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 font-serif pt-1">
                      {scheme.title}
                    </h3>
                    <p className="text-xs text-blue-800 font-semibold">
                      {scheme.titleLocal}
                    </p>
                  </div>
                  <AudioPlayerButton
                    textToSpeak={voiceAudioText}
                    langCode={currentLanguage}
                    label="🔊"
                    size="sm"
                  />
                </div>

                {/* Financial Benefit Banner */}
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Coins className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-emerald-800 uppercase block">
                      Financial Support / Benefit Amount:
                    </span>
                    <p className="text-sm font-extrabold text-emerald-950">
                      {scheme.benefitAmount}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {scheme.description}
                </p>

                {/* Eligibility Criteria */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <BadgeCheck className="w-3.5 h-3.5 text-blue-600" />
                    Eligibility Criteria:
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1">
                    {scheme.eligibility.map((el, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{el}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Documents Required */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-amber-600" />
                    Required Documents:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {scheme.documentsRequired.map((doc, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-700 text-[11px] px-2.5 py-1 rounded-lg font-medium">
                        📄 {doc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Portal & Helpline Footer */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-1.5 text-slate-600">
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-semibold">{scheme.helpline}</span>
                </div>

                <a
                  href={scheme.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  <span>{t.schemePortal}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
