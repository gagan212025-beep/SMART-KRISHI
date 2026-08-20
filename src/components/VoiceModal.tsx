import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Mic, 
  MicOff, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Bot, 
  RotateCcw, 
  Send, 
  Languages, 
  Check, 
  AlertCircle,
  Play,
  Square,
  HelpCircle
} from 'lucide-react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { SpeechService } from '../services/speechService';

interface VoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: LanguageCode;
  onLanguageChange?: (lang: LanguageCode) => void;
}

export const VoiceModal: React.FC<VoiceModalProps> = ({ 
  isOpen, 
  onClose, 
  currentLanguage,
  onLanguageChange 
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>('');
  const [responseText, setResponseText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [textInput, setTextInput] = useState<string>('');
  const [speechRate, setSpeechRate] = useState<number>(0.95);

  const silenceTimeoutRef = useRef<any>(null);

  // Stop active speech/listening when modal closes
  useEffect(() => {
    if (!isOpen) {
      SpeechService.stopListening();
      SpeechService.stopSpeaking();
      setIsListening(false);
      setIsSpeaking(false);
      setTranscript('');
      setResponseText('');
      setErrorMsg(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleStartListening = () => {
    setErrorMsg(null);
    SpeechService.stopSpeaking();
    setIsSpeaking(false);
    setIsListening(true);
    setTranscript('');

    SpeechService.startListening(
      currentLanguage,
      (liveText, isFinal) => {
        setTranscript(liveText);
        setTextInput(liveText);
        setErrorMsg(null);

        // Reset silence timer on new text
        if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);
        if (isFinal && liveText.length > 5) {
          // Auto submit after 1.5s silence on final sentence
          silenceTimeoutRef.current = setTimeout(() => {
            handleAskQuestion(liveText);
          }, 1400);
        }
      },
      (err) => {
        setErrorMsg(err);
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleStopListening = () => {
    if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);
    SpeechService.stopListening();
    setIsListening(false);
  };

  const handleAskQuestion = async (queryToSubmit?: string) => {
    if (silenceTimeoutRef.current) clearTimeout(silenceTimeoutRef.current);
    handleStopListening();

    const query = (queryToSubmit || transcript || textInput).trim();
    if (!query) {
      setErrorMsg(currentLanguage === 'en' ? 'Please speak or type a question first.' : 'कृपया पहले अपना प्रश्न बोलें या टाइप करें।');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/advisory/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          language: currentLanguage,
          location: 'India Farm Region',
        }),
      });

      const data = await res.json();
      if (data.success && data.reply) {
        setResponseText(data.reply);
        handleSpeakResponse(data.reply);
      } else {
        throw new Error('No reply received');
      }
    } catch (e: any) {
      console.warn('Voice query error:', e);
      const fallback = currentLanguage === 'en'
        ? 'For crop protection, spray 5ml cold-pressed Neem Oil per litre of water. Ensure proper field drainage before upcoming rainfall.'
        : 'फसल सुरक्षा के लिए 5 मिली नीम का तेल प्रति लीटर पानी में मिलाकर छिड़कें। बारिश से पहले खेत में उचित जल निकासी रखें।';
      setResponseText(fallback);
      handleSpeakResponse(fallback);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeakResponse = (text: string) => {
    SpeechService.stopSpeaking();
    setIsSpeaking(true);
    SpeechService.speakText(
      text,
      currentLanguage,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
      speechRate
    );
  };

  const handleStopSpeaking = () => {
    SpeechService.stopSpeaking();
    setIsSpeaking(false);
  };

  const quickQuestions = currentLanguage === 'en'
    ? [
        'How to prevent Pink Bollworm in cotton?',
        'When should I apply first irrigation in wheat?',
        'What is the organic remedy for rice blast?',
        'Will it rain in my region this week?',
        'What is the standard NPK dose for maize?',
      ]
    : [
        'कपास में गुलाबी सुंडी कैसे रोकें?',
        'गेहूं में पहली सिंचाई और खाद कब डालें?',
        'धान में ब्लास्ट रोग का जैविक उपाय क्या है?',
        'इस सप्ताह मौसम और बारिश का क्या अनुमान है?',
        'सोयाबीन और मक्का के लिए NPK खाद की सही मात्रा क्या है?',
      ];

  const languageNames: { code: LanguageCode; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'mr', name: 'मराठी' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'kn', name: 'ಕನ್ನಡ' },
    { code: 'bn', name: 'বাংলা' },
    { code: 'gu', name: 'ગુજરાતી' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200/90 relative overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-500 text-slate-950 flex items-center justify-center font-bold shadow-xs">
              <Mic className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 font-serif leading-tight">
                Krishi Mitra Voice AI
              </h3>
              <p className="text-[11px] text-slate-500">
                {currentLanguage === 'en' ? 'Multilingual Farmer Voice Assistant' : 'बहुभाषी किसान वॉयस सहायक'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switcher pill */}
            {onLanguageChange && (
              <select
                value={currentLanguage}
                onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-1.5 px-2.5 rounded-xl border border-slate-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {languageNames.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.name}
                  </option>
                ))}
              </select>
            )}

            <button
              onClick={() => {
                SpeechService.stopSpeaking();
                SpeechService.stopListening();
                onClose();
              }}
              className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto space-y-5 py-4 pr-1">
          
          {/* Main Visualizer Area */}
          <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950 text-white rounded-3xl p-6 text-center relative overflow-hidden shadow-inner space-y-4">
            
            {/* Background Glow */}
            <div className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
              isListening ? 'bg-red-500/15' : isSpeaking ? 'bg-emerald-500/15' : 'bg-amber-500/5'
            }`} />

            {/* Status Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border border-white/10 bg-white/5">
              {isListening ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
                  <span className="text-red-200 font-bold">
                    {currentLanguage === 'en' ? '🎙️ Listening... Speak Now' : '🎙️ सुन रहे हैं... बोलिए'}
                  </span>
                </>
              ) : isLoading ? (
                <>
                  <div className="w-3 h-3 border-2 border-amber-300 border-t-transparent rounded-full animate-spin" />
                  <span className="text-amber-200 font-bold">
                    {currentLanguage === 'en' ? '✨ Krishi Mitra is Thinking...' : '✨ उत्तर तैयार किया जा रहा है...'}
                  </span>
                </>
              ) : isSpeaking ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-200 font-bold">
                    {currentLanguage === 'en' ? '🔊 Speaking Answer...' : '🔊 उत्तर सुना रहे हैं...'}
                  </span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span className="text-slate-200">
                    {currentLanguage === 'en' ? 'Tap mic to ask anything' : 'माइक दबाकर कुछ भी पूछें'}
                  </span>
                </>
              )}
            </div>

            {/* Animated Audio Equalizer Bars */}
            <div className="flex items-center justify-center gap-1.5 h-10 py-1">
              {[40, 75, 100, 60, 90, 50, 80, 45].map((h, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-full transition-all duration-200 ${
                    isListening
                      ? 'bg-red-400 animate-pulse'
                      : isSpeaking
                      ? 'bg-emerald-400 animate-pulse'
                      : 'bg-slate-700'
                  }`}
                  style={{
                    height: isListening || isSpeaking ? `${Math.max(12, (h * Math.random() * 0.8) + 10)}px` : '6px',
                  }}
                />
              ))}
            </div>

            {/* Giant Central Button */}
            <div className="flex items-center justify-center gap-4">
              <div className="relative">
                {isListening && (
                  <>
                    <div className="absolute -inset-3 rounded-full bg-red-500/40 animate-ping" />
                    <div className="absolute -inset-6 rounded-full bg-red-500/20 animate-pulse" />
                  </>
                )}
                <button
                  onClick={isListening ? handleStopListening : handleStartListening}
                  disabled={isLoading}
                  className={`relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center shadow-2xl transition-all cursor-pointer ${
                    isListening
                      ? 'bg-red-500 hover:bg-red-600 text-white scale-105'
                      : 'bg-gradient-to-tr from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-slate-950 hover:scale-105 shadow-amber-500/25'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-8 h-8 sm:w-10 sm:h-10" />
                  ) : (
                    <Mic className="w-8 h-8 sm:w-10 sm:h-10" />
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-300 font-medium">
              {isListening
                ? (currentLanguage === 'en' ? 'Tap mic again or wait to submit your question' : 'बोलने के बाद माइक दोबारा दबाएं या 2 सेकंड रुकें')
                : (currentLanguage === 'en' ? 'Tap to start speaking in your language' : 'अपनी भाषा में बोलने के लिए माइक पर टैप करें')}
            </p>
          </div>

          {/* Error Message if any */}
          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-2xl flex items-start gap-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <div className="space-y-1 flex-1">
                <p className="font-semibold">{errorMsg}</p>
                <p className="text-[11px] text-red-600">
                  {currentLanguage === 'en' 
                    ? 'Tip: You can also type your query directly in the input box below.'
                    : 'सुझाव: आप नीचे दिए गए बॉक्स में अपना प्रश्न सीधे टाइप भी कर सकते हैं।'}
                </p>
              </div>
            </div>
          )}

          {/* Live Transcript / Input Preview */}
          {(transcript || isListening) && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm text-slate-900 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  {currentLanguage === 'en' ? 'Spoken Question' : 'आपका प्रश्न'}
                </span>
                {!isListening && transcript && (
                  <button
                    onClick={() => handleAskQuestion(transcript)}
                    disabled={isLoading}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <Send className="w-3 h-3" /> {currentLanguage === 'en' ? 'Ask Now' : 'उत्तर पूछें'}
                  </button>
                )}
              </div>
              <p className="font-medium text-slate-800">
                "{transcript || (currentLanguage === 'en' ? 'Listening to voice...' : 'आवाज़ रिकॉर्ड हो रही है...')}"
              </p>
            </div>
          )}

          {/* AI Response Card */}
          {responseText && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-5 space-y-3 shadow-xs animate-fadeIn">
              <div className="flex items-center justify-between pb-2 border-b border-emerald-200/60">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-emerald-950 font-serif">
                    {currentLanguage === 'en' ? 'Krishi Mitra Advisory' : 'कृषि मित्र की सलाह'}
                  </span>
                </div>

                {/* Voice Control Buttons */}
                <div className="flex items-center gap-2">
                  {isSpeaking ? (
                    <button
                      onClick={handleStopSpeaking}
                      className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <Square className="w-3 h-3 fill-white" /> Stop
                    </button>
                  ) : (
                    <button
                      onClick={() => handleSpeakResponse(responseText)}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> {t.listenVoice}
                    </button>
                  )}
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line space-y-2">
                {responseText}
              </div>
            </div>
          )}

          {/* Quick Fallback Text Query Input */}
          <div className="space-y-2 pt-1">
            <span className="text-[11px] font-bold text-slate-500 block">
              {currentLanguage === 'en' ? 'Or type your farming question:' : 'या अपना सवाल यहां टाइप करें:'}
            </span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAskQuestion();
                }}
                placeholder={currentLanguage === 'en' ? 'Ask about pests, urea dose, weather, mandi rate...' : 'कीट, खाद, मौसम या मंडी भाव के बारे में लिखें...'}
                className="flex-1 text-xs sm:text-sm bg-slate-50 border border-slate-300 focus:border-emerald-600 rounded-2xl px-4 py-2.5 outline-none text-slate-900"
              />
              <button
                onClick={() => handleAskQuestion()}
                disabled={!textInput.trim() || isLoading}
                className="bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-200 disabled:text-slate-400 text-white p-2.5 rounded-2xl font-bold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Spoken Preset Questions */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-amber-500" />
              {currentLanguage === 'en' ? 'Quick Sample Questions:' : 'त्वरित प्रश्न सुझाव:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setTextInput(q);
                    handleAskQuestion(q);
                  }}
                  className="text-left text-xs bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                >
                  🌾 {q}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
