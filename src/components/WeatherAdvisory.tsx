import React, { useState } from 'react';
import { 
  CloudSun, 
  CloudRain, 
  Wind, 
  Droplets, 
  Sun, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  MapPin, 
  Calendar,
  Sparkles,
  Info,
  ThermometerSun,
  ShieldAlert
} from 'lucide-react';
import { LanguageCode, WeatherDay } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { AudioPlayerButton } from './AudioPlayerButton';

interface WeatherAdvisoryProps {
  currentLanguage: LanguageCode;
}

const INDIAN_REGIONS = [
  { id: 'punjab-ludhiana', state: 'Punjab', district: 'Ludhiana', zone: 'North Alluvial Plain', soil: 'Alluvial Loam' },
  { id: 'mh-amravati', state: 'Maharashtra', district: 'Amravati (Vidarbha)', zone: 'Vidarbha Semi-Arid', soil: 'Deep Black Cotton' },
  { id: 'mh-nashik', state: 'Maharashtra', district: 'Nashik', zone: 'Western Ghats / Deccan', soil: 'Medium Black' },
  { id: 'up-varanasi', state: 'Uttar Pradesh', district: 'Varanasi', zone: 'Middle Gangetic Plain', soil: 'Alluvial Clay' },
  { id: 'mp-indore', state: 'Madhya Pradesh', district: 'Indore (Malwa)', zone: 'Malwa Plateau', soil: 'Black Clay' },
  { id: 'gj-rajkot', state: 'Gujarat', district: 'Rajkot (Saurashtra)', zone: 'Saurashtra Dry Zone', soil: 'Medium Black' },
  { id: 'ts-warangal', state: 'Telangana', district: 'Warangal', zone: 'Southern Semi-Arid', soil: 'Red Sandy Loam' },
  { id: 'ka-dharwad', state: 'Karnataka', district: 'Dharwad', zone: 'Northern Transition Zone', soil: 'Black Cotton' },
  { id: 'tn-thanjavur', state: 'Tamil Nadu', district: 'Thanjavur', zone: 'Cauvery Delta Zone', soil: 'Deltaic Alluvium' },
  { id: 'wb-bardhaman', state: 'West Bengal', district: 'Purba Bardhaman', zone: 'Lower Gangetic Plain', soil: 'Alluvial Silt' },
];

export const WeatherAdvisory: React.FC<WeatherAdvisoryProps> = ({ currentLanguage }) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  const [selectedLocation, setSelectedLocation] = useState(INDIAN_REGIONS[1]); // Default Vidarbha/Amravati

  // Sample 5-day forecast tailored for agro-actions
  const forecast: WeatherDay[] = [
    {
      day: currentLanguage === 'en' ? 'Today' : 'आज (Today)',
      date: '19 Aug',
      tempMax: 32,
      tempMin: 23,
      humidity: 65,
      rainChance: 20,
      rainfallMm: 0,
      windSpeedKmH: 8,
      condition: 'Partly Cloudy',
      icon: 'partly-cloudy',
      sprayingFeasibility: 'Safe',
      irrigationAdvice: 'Irrigate Today',
      sowingSuitability: 'Favorable',
      advisoryNote: currentLanguage === 'en' 
        ? 'Wind speed is 8 km/h and rain probability is low. Optimal day for foliar nutrient and pesticide spray before afternoon.'
        : 'हवा की गति 8 km/h है और बारिश की संभावना कम है। कीटनाशक व पर्ण स्प्रे के लिए आज का दिन सर्वोत्तम है।',
    },
    {
      day: currentLanguage === 'en' ? 'Tomorrow' : 'कल (Tomorrow)',
      date: '20 Aug',
      tempMax: 30,
      tempMin: 22,
      humidity: 82,
      rainChance: 75,
      rainfallMm: 22,
      windSpeedKmH: 24,
      condition: 'Heavy Rain',
      icon: 'rain',
      sprayingFeasibility: 'Do Not Spray',
      irrigationAdvice: 'Skip Irrigation',
      sowingSuitability: 'Unfavorable',
      advisoryNote: currentLanguage === 'en'
        ? 'Moderate to heavy rain (22mm) and gusts up to 24 km/h expected. Postpone all chemical spray and keep field drainage clear.'
        : 'मध्यम से भारी बारिश (22mm) और 24 km/h की तेज हवाएं संभव। कीटनाशक छिड़काव बिल्कुल न करें (दवा धुल जाएगी)। खेतों में जल निकासी नालियां साफ रखें।',
    },
    {
      day: currentLanguage === 'en' ? 'Day 3' : 'परसों (Day 3)',
      date: '21 Aug',
      tempMax: 29,
      tempMin: 21,
      humidity: 88,
      rainChance: 60,
      rainfallMm: 12,
      windSpeedKmH: 15,
      condition: 'Light Rain',
      icon: 'light-rain',
      sprayingFeasibility: 'Do Not Spray',
      irrigationAdvice: 'Skip Irrigation',
      sowingSuitability: 'Moderate',
      advisoryNote: currentLanguage === 'en'
        ? 'Overcast with light showers. Adequate soil moisture makes it favorable for top-dressing granular bio-fertilizers.'
        : 'आसमान में बादल और हल्की बूंदाबांदी। यूरिया का टॉप ड्रेसिंग छिड़काव मिट्टी की पर्याप्त नमी में लाभकारी रहेगा।',
    },
    {
      day: currentLanguage === 'en' ? 'Day 4' : 'Day 4',
      date: '22 Aug',
      tempMax: 33,
      tempMin: 24,
      humidity: 58,
      rainChance: 10,
      rainfallMm: 0,
      windSpeedKmH: 9,
      condition: 'Sunny',
      icon: 'sunny',
      sprayingFeasibility: 'Safe',
      irrigationAdvice: 'Irrigate Today',
      sowingSuitability: 'Favorable',
      advisoryNote: currentLanguage === 'en'
        ? 'Clear sunshine and drying soil. Resume weeding, hoeing, and intercultural operations.'
        : 'धूप खिलेगी और मिट्टी सूखेगी। खरपतवार नियंत्रण एवं निंदाई-गुड़ाई का कार्य प्रारंभ करें।',
    },
    {
      day: currentLanguage === 'en' ? 'Day 5' : 'Day 5',
      date: '23 Aug',
      tempMax: 34,
      tempMin: 25,
      humidity: 55,
      rainChance: 5,
      rainfallMm: 0,
      windSpeedKmH: 11,
      condition: 'Sunny',
      icon: 'sunny',
      sprayingFeasibility: 'Safe',
      irrigationAdvice: 'Irrigate Today',
      sowingSuitability: 'Favorable',
      advisoryNote: currentLanguage === 'en'
        ? 'Mild temperature rise. Provide light drip irrigation to prevent moisture stress in flowering crops.'
        : 'तापमान में हल्की वृद्धि। ड्रिप या स्प्रिंकलर से संतुलित सिंचाई करें।',
    },
  ];

  const todayWeather = forecast[0];
  const tomorrowWeather = forecast[1];

  const fullAudioWeatherText = currentLanguage === 'en'
    ? `Weather Advisory for ${selectedLocation.district}: Today maximum temperature is 32 degrees Celsius with humidity at 65 percent. Weather is safe for pesticide spraying today. Notice: heavy rainfall of 22 millimeters is forecast for tomorrow, August 20, so please postpone chemical sprays and pause irrigation.`
    : `मौसम चेतावनी: आज ${selectedLocation.district} में तापमान 32 डिग्री और आर्द्रता 65 प्रतिशत है। आज कीटनाशक छिड़काव के लिए मौसम सुरक्षित है। ध्यान दें, कल 20 अगस्त को भारी बारिश (22 मिलीमीटर) का अनुमान है, इसलिए कल रासायनिक छिड़काव स्थगित रखें और सिंचाई रोक दें।`;

  return (
    <div className="space-y-8 pb-12">
      {/* Top Region Selector Bar */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-slate-500 font-medium">Selected Agri-District / Region:</span>
            <div className="flex items-center gap-2">
              <select
                value={selectedLocation.id}
                onChange={(e) => {
                  const found = INDIAN_REGIONS.find(r => r.id === e.target.value);
                  if (found) setSelectedLocation(found);
                }}
                className="text-base font-bold text-slate-900 bg-transparent border-b-2 border-emerald-600 focus:outline-none cursor-pointer pr-4"
              >
                {INDIAN_REGIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.district} • {r.state}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <AudioPlayerButton
            textToSpeak={fullAudioWeatherText}
            langCode={currentLanguage}
            label={t.weatherBulletin}
            size="md"
          />
        </div>
      </div>

      {/* Main Live Weather & Actionable Decision Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Current Weather Card */}
        <div className="lg:col-span-4 bg-gradient-to-br from-emerald-800 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="bg-white/10 text-emerald-200 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                {t.currentWeather}
              </span>
              <span className="text-xs text-emerald-200">
                {selectedLocation.zone}
              </span>
            </div>
            <h3 className="text-3xl font-black font-serif">
              {selectedLocation.district}
            </h3>
            <p className="text-xs text-emerald-200/80">
              Soil: {selectedLocation.soil}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-5xl sm:text-6xl font-extrabold tracking-tight">
                {todayWeather.tempMax}°<span className="text-2xl font-light">C</span>
              </div>
              <p className="text-emerald-200 text-sm mt-1 font-medium">
                {todayWeather.condition} (Min: {todayWeather.tempMin}°C)
              </p>
            </div>
            <Sun className="w-16 h-16 text-amber-400 animate-spin-slow" />
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-center">
            <div className="bg-white/5 rounded-xl p-2.5">
              <Droplets className="w-4 h-4 text-cyan-300 mx-auto mb-1" />
              <span className="text-[11px] text-emerald-200">Humidity</span>
              <p className="font-bold text-sm">{todayWeather.humidity}%</p>
            </div>
            <div className="bg-white/5 rounded-xl p-2.5">
              <CloudRain className="w-4 h-4 text-blue-300 mx-auto mb-1" />
              <span className="text-[11px] text-emerald-200">Rain Chance</span>
              <p className="font-bold text-sm">{todayWeather.rainChance}%</p>
            </div>
            <div className="bg-white/5 rounded-xl p-2.5">
              <Wind className="w-4 h-4 text-teal-300 mx-auto mb-1" />
              <span className="text-[11px] text-emerald-200">Wind</span>
              <p className="font-bold text-sm">{todayWeather.windSpeedKmH} km/h</p>
            </div>
          </div>
        </div>

        {/* Actionable Farming Feasibility Matrix */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-serif flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <span>{t.actionTriggers}</span>
              </h3>
              <p className="text-xs text-slate-500">
                {t.actionTriggersSubtitle}
              </p>
            </div>
          </div>

          {/* 3 Key Decision Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* 1. Spraying Window */}
            <div className="p-4 rounded-2xl border bg-emerald-50/60 border-emerald-300 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">{t.spraySafety}</span>
                <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Today Safe ✓
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Gentle wind (8km/h). Ideal for foliar spray before noon.
              </p>
              <div className="text-[11px] text-red-600 font-bold flex items-center gap-1 pt-1 border-t border-emerald-200">
                <AlertTriangle className="w-3 h-3 text-red-500" /> Rain expected tomorrow
              </div>
            </div>

            {/* 2. Irrigation Advice */}
            <div className="p-4 rounded-2xl border bg-amber-50/60 border-amber-300 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">{t.irrigationStatus}</span>
                <span className="bg-amber-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Pause Tomorrow ⚠
                </span>
              </div>
              <p className="text-xs text-slate-600">
                22mm rainfall expected tomorrow. Skip heavy watering today to avoid waterlogging.
              </p>
              <div className="text-[11px] text-amber-800 font-medium pt-1 border-t border-amber-200">
                Saves electricity & water costs
              </div>
            </div>

            {/* 3. Sowing Feasibility */}
            <div className="p-4 rounded-2xl border bg-slate-50 border-slate-300 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">{t.sowingStatus}</span>
                <span className="bg-slate-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Favorable
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Soil temperature of 28°C is optimal for seed germination.
              </p>
              <div className="text-[11px] text-slate-700 font-medium pt-1 border-t border-slate-200">
                Ensure proper field drainage
              </div>
            </div>
          </div>

          {/* Tomorrow Warning Alert Banner */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-red-900">
            <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">{t.alertWeather} ({selectedLocation.district}):</span>{' '}
              Heavy rain accompanied by gusty winds possible tomorrow. Keep harvested crops covered under tarpaulin and secure farm machinery.
            </div>
          </div>
        </div>
      </div>

      {/* 5-Day Interactive Weather Cards */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 font-serif flex items-center gap-2">
          <Calendar className="w-5 h-5 text-emerald-600" />
          <span>{t.fiveDayForecast}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {forecast.map((f, index) => {
            const isToday = index === 0;
            const hasRain = f.rainChance > 50;

            return (
              <div
                key={index}
                className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                  isToday
                    ? 'bg-emerald-50/70 border-emerald-400 ring-2 ring-emerald-500/20'
                    : hasRain
                    ? 'bg-blue-50/40 border-blue-200'
                    : 'bg-slate-50/60 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-slate-900">{f.day}</span>
                    <span className="text-[11px] text-slate-500">{f.date}</span>
                  </div>

                  <div className="flex items-center justify-between py-2">
                    <span className="text-2xl font-black text-slate-900">{f.tempMax}°</span>
                    {hasRain ? (
                      <CloudRain className="w-7 h-7 text-blue-500" />
                    ) : (
                      <Sun className="w-7 h-7 text-amber-500" />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-600 flex items-center justify-between">
                    <span>Rain: {f.rainChance}%</span>
                    <span>Wind: {f.windSpeedKmH} km/h</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/70 text-[11px] text-slate-700 leading-snug">
                  <p className="line-clamp-3">{f.advisoryNote}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
