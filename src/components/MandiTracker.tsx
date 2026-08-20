import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  Filter, 
  MapPin, 
  Sparkles, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  Building2,
  CheckCircle2
} from 'lucide-react';
import { LanguageCode, MandiRateItem } from '../types';
import { MANDI_RATES } from '../data/mandiData';
import { TRANSLATIONS } from '../data/translations';
import { AudioPlayerButton } from './AudioPlayerButton';

interface MandiTrackerProps {
  currentLanguage: LanguageCode;
}

export const MandiTracker: React.FC<MandiTrackerProps> = ({ currentLanguage }) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedCommodity, setSelectedCommodity] = useState<string>('All');

  const states = ['All', 'Maharashtra', 'Punjab', 'Madhya Pradesh', 'Gujarat', 'Rajasthan', 'Haryana', 'Uttar Pradesh', 'Andhra Pradesh'];
  const commodities = ['All', 'Wheat', 'Cotton', 'Soybean', 'Onion', 'Paddy / Rice', 'Mustard', 'Red Chilli', 'Potato', 'Groundnut', 'Gram / Chana'];

  const filteredRates = MANDI_RATES.filter((item) => {
    const matchesSearch = 
      item.commodity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.mandiName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.commodityLocal.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesState = selectedState === 'All' || item.state === selectedState;
    const matchesCommodity = selectedCommodity === 'All' || item.commodity.toLowerCase().includes(selectedCommodity.toLowerCase());

    return matchesSearch && matchesState && matchesCommodity;
  });

  const getRecommendationBadge = (rec: MandiRateItem['sellRecommendation']) => {
    switch (rec) {
      case 'Strong Sell':
        return (
          <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold px-2.5 py-1 rounded-full text-xs flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-700" />
            {t.goodTimeToSell}
          </span>
        );
      case 'Hold (Price Expected to Rise)':
        return (
          <span className="bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2.5 py-1 rounded-full text-xs flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-700" />
            {t.holdAdvice}
          </span>
        );
      default:
        return (
          <span className="bg-slate-100 text-slate-800 border border-slate-300 font-medium px-2.5 py-1 rounded-full text-xs">
            {t.normalMarket}
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Card */}
      <div className="bg-gradient-to-br from-teal-800 via-emerald-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 bg-teal-700/60 border border-teal-500/30 text-teal-200 text-xs px-3 py-1 rounded-full font-medium">
            <TrendingUp className="w-3.5 h-3.5 text-amber-300" />
            <span>APMC e-NAM Mandi Real-Time Price Engine</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-serif text-white">
            {t.mandiTitle}
          </h2>
          <p className="text-teal-100/90 text-sm sm:text-base leading-relaxed">
            {t.mandiSubtitle}. Check wholesale prices, minimum support prices (MSP), price trend directions, and AI guidance on the right window to sell your produce.
          </p>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t.searchCommodity}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* State & Commodity Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              {states.map((st) => (
                <option key={st} value={st}>
                  State: {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedCommodity}
              onChange={(e) => setSelectedCommodity(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              {commodities.map((c) => (
                <option key={c} value={c}>
                  Crop: {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Mandi Rates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredRates.map((rate) => {
          const isAboveMsp = rate.mspPrice > 0 && rate.modalPrice >= rate.mspPrice;
          const diffWithMsp = rate.mspPrice > 0 ? rate.modalPrice - rate.mspPrice : 0;

          const voiceAudioText = currentLanguage === 'en'
            ? `In ${rate.mandiName} market, the modal rate for ${rate.commodity} is rupees ${rate.modalPrice} per quintal. Compared to MSP, this is ${diffWithMsp >= 0 ? diffWithMsp + ' rupees higher' : Math.abs(diffWithMsp) + ' rupees lower'}. Market recommendation: ${rate.sellRecommendation}.`
            : `${rate.commodity} का ${rate.mandiName} मंडी में आज का औसत भाव ₹${rate.modalPrice} प्रति क्विंटल है। सरकारी एमएसपी से यह ${diffWithMsp >= 0 ? diffWithMsp + ' रुपये अधिक' : Math.abs(diffWithMsp) + ' रुपये कम'} है। बिक्री सलाह: ${rate.sellRecommendation}।`;

          return (
            <div
              key={rate.id}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Header: Commodity & Mandi */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 font-serif">
                      {rate.commodity}
                    </h3>
                    <p className="text-xs text-emerald-800 font-semibold">
                      {rate.commodityLocal} ({rate.variety})
                    </p>
                  </div>
                  <AudioPlayerButton
                    textToSpeak={voiceAudioText}
                    langCode={currentLanguage}
                    label="🔊"
                    size="sm"
                  />
                </div>

                {/* Mandi Location & Arrival */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-50 p-2 rounded-xl border border-slate-100">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="font-semibold text-slate-700">{rate.mandiName}</span>
                  <span>• {rate.district}, {rate.state}</span>
                </div>

                {/* Price Display */}
                <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-emerald-800 uppercase block">
                      {t.modalPrice}
                    </span>
                    <div className="text-3xl font-black text-slate-950 mt-0.5">
                      ₹{rate.modalPrice.toLocaleString('en-IN')}
                      <span className="text-xs text-slate-600 font-normal ml-1">/ Quintal</span>
                    </div>
                    <span className="text-[11px] text-slate-500">
                      Range: ₹{rate.minPrice} - ₹{rate.maxPrice}
                    </span>
                  </div>

                  <div className="text-right">
                    <div className={`flex items-center justify-end font-bold text-xs ${
                      rate.trend === 'up' ? 'text-emerald-700' : rate.trend === 'down' ? 'text-red-600' : 'text-slate-600'
                    }`}>
                      {rate.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 mr-1" />
                      ) : (
                        <TrendingDown className="w-4 h-4 mr-1" />
                      )}
                      {rate.priceChange24h > 0 ? `+₹${rate.priceChange24h}` : `₹${rate.priceChange24h}`} (24h)
                    </div>
                  </div>
                </div>

                {/* MSP Comparison Benchmark */}
                {rate.mspPrice > 0 && (
                  <div className="text-xs text-slate-600 flex items-center justify-between px-1">
                    <span>{t.msp}:</span>
                    <span className="font-bold text-slate-900">₹{rate.mspPrice}/Q</span>
                    {isAboveMsp ? (
                      <span className="text-emerald-700 font-semibold text-[11px] bg-emerald-100 px-1.5 py-0.5 rounded">
                        +₹{diffWithMsp} {t.aboveMsp}
                      </span>
                    ) : (
                      <span className="text-amber-700 font-semibold text-[11px] bg-amber-100 px-1.5 py-0.5 rounded">
                        -₹{Math.abs(diffWithMsp)} {t.belowMsp}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Recommendation Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">{t.sellAdvice}:</span>
                {getRecommendationBadge(rate.sellRecommendation)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
