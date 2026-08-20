import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Volume2, 
  HelpCircle, 
  RotateCcw,
  Languages,
  CheckCircle2
} from 'lucide-react';
import { LanguageCode, ChatMessage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { SpeechService } from '../services/speechService';
import { AudioPlayerButton } from './AudioPlayerButton';

interface KrishiMitraChatProps {
  currentLanguage: LanguageCode;
}

export const KrishiMitraChat: React.FC<KrishiMitraChatProps> = ({ currentLanguage }) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const getInitialMessage = (): ChatMessage => ({
    id: 'msg-1',
    sender: 'assistant',
    text: currentLanguage === 'en'
      ? 'Hello Farmer Friend! I am your AI Krishi Mitra. Ask me anything about crop disease control, fertilizer dosage, weather advice, or mandi prices by speaking or typing.'
      : 'नमस्ते किसान भाई! मैं आपका AI कृषि मित्र (Smart Krishi Mitra) हूँ। आप मुझसे फसल में कीट नियंत्रण, खाद की मात्रा, मौसम सलाह या मंडी भाव के बारे में बोलकर या लिखकर कुछ भी पूछ सकते हैं।',
    timestamp: 'Just now',
    suggestedQuestions: currentLanguage === 'en'
      ? [
          'How to control Pink Bollworm in cotton crops?',
          'When should I apply the first irrigation & urea dose to wheat?',
          'What is the organic remedy for stem borer in paddy?',
          'Rain is forecast for tomorrow, can I spray pesticides today?',
        ]
      : [
          'कपास में गुलाबी सुंडी (Pink Bollworm) कैसे रोकें?',
          'गेहूं में पहली सिंचाई और यूरिया कब डालें?',
          'धान की फसल में तना छेदक का जैविक इलाज क्या है?',
          'कल बारिश होने वाली है, क्या आज दवा छिड़क सकते हैं?',
        ],
  });

  const [messages, setMessages] = useState<ChatMessage[]>([getInitialMessage()]);
  const [inputText, setInputText] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // When language changes and only initial greeting is present, refresh it
    if (messages.length === 1 && messages[0].id === 'msg-1') {
      setMessages([getInitialMessage()]);
    }
  }, [currentLanguage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Voice recording toggle
  const handleToggleVoice = () => {
    if (isListening) {
      SpeechService.stopListening();
      setIsListening(false);
    } else {
      setIsListening(true);
      SpeechService.startListening(
        currentLanguage,
        (transcript, isFinal) => {
          setInputText(transcript);
          if (isFinal && transcript.trim().length > 4) {
            setTimeout(() => {
              handleSendMessage(transcript);
            }, 1000);
          }
        },
        (error) => {
          console.warn('Speech recognition error:', error);
          setIsListening(false);
        },
        () => {
          setIsListening(false);
        }
      );
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim() || isLoading) return;

    if (isListening) {
      SpeechService.stopListening();
      setIsListening(false);
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/advisory/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.slice(-4),
          language: currentLanguage,
        }),
      });

      const data = await response.json();
      if (data.success) {
        const assistantMessage: ChatMessage = {
          id: `bot-${Date.now()}`,
          sender: 'assistant',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedQuestions: data.suggestedQuestions,
        };
        setMessages((prev) => [...prev, assistantMessage]);

        // Auto speak response
        SpeechService.speakText(data.reply, currentLanguage);
      }
    } catch (error) {
      console.warn('Chat error', error);
      const fallbackMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: currentLanguage === 'en'
          ? 'For pest protection, spray 5ml neem oil per liter of water and ensure proper field drainage.'
          : 'फसल में किसी भी रोग या कीट के लिए 5ml नीम का तेल प्रति लीटर पानी में मिलाकर छिड़काव करें और खेत में जल निकासी की उचित व्यवस्था रखें।',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-emerald-700/60 border border-emerald-500/30 text-emerald-200 text-xs px-3 py-1 rounded-full font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Voice-Enabled Farmer AI Assistant</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif text-white">
            {t.tabChat}
          </h2>
          <p className="text-emerald-100/90 text-xs sm:text-sm">
            Tap mic and ask any farming, fertilizer, disease, seed, or mandi question in your language.
          </p>
        </div>

        <button
          onClick={() => {
            setMessages([getInitialMessage()]);
          }}
          className="text-xs text-emerald-200 hover:text-white bg-white/10 px-3 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> {t.newChat}
        </button>
      </div>

      {/* Chat Messages Box */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs min-h-[460px] max-h-[600px] flex flex-col justify-between space-y-4">
        {/* Messages Stream */}
        <div className="overflow-y-auto space-y-4 pr-2 flex-1">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-9 h-9 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Bot className="w-5 h-5" />
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[75%] space-y-2`}>
                  <div
                    className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      isUser
                        ? 'bg-emerald-700 text-white rounded-br-none shadow-xs'
                        : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-bl-none'
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.text}</div>
                    <div className="flex items-center justify-between gap-4 mt-2 pt-1 border-t border-black/5 text-[10px] opacity-70">
                      <span>{msg.timestamp}</span>
                      {!isUser && (
                        <AudioPlayerButton
                          textToSpeak={msg.text}
                          langCode={currentLanguage}
                          label={t.listenVoice}
                          size="sm"
                        />
                      )}
                    </div>
                  </div>

                  {/* Suggested Question Chips */}
                  {msg.suggestedQuestions && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                        <HelpCircle className="w-3 h-3 text-emerald-600" />
                        {t.quickQuestions}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.suggestedQuestions.map((q, i) => (
                          <button
                            key={i}
                            onClick={() => handleSendMessage(q)}
                            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs px-3 py-1.5 rounded-xl font-medium text-left cursor-pointer transition-all hover:scale-[1.01]"
                          >
                            💡 {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-9 h-9 rounded-2xl bg-slate-800 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <User className="w-5 h-5" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-3 text-slate-500 text-xs italic">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center animate-pulse">
                <Bot className="w-4 h-4" />
              </div>
              <span>Krishi Mitra is thinking...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar with Prominent Microphone */}
        <div className="pt-3 border-t border-slate-100 space-y-2">
          {isListening && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 flex items-center justify-between text-xs text-amber-900 animate-pulse">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                <span className="font-bold">{t.listening}</span>
              </div>
              <button
                onClick={handleToggleVoice}
                className="text-xs text-red-600 font-bold hover:underline cursor-pointer"
              >
                {t.stop}
              </button>
            </div>
          )}

          <div className="flex items-center gap-2">
            {/* Big Mic Button for Farmers */}
            <button
              onClick={handleToggleVoice}
              className={`p-3.5 rounded-2xl flex items-center justify-center transition-all cursor-pointer shadow-md ${
                isListening
                  ? 'bg-red-500 text-white animate-bounce'
                  : 'bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold'
              }`}
              title={t.startVoice}
            >
              {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>

            {/* Text Input */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
              placeholder={t.chatPlaceholder}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />

            {/* Send Button */}
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim() || isLoading}
              className={`p-3.5 rounded-2xl flex items-center justify-center transition-all cursor-pointer shadow-md ${
                !inputText.trim() || isLoading
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                  : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-emerald-700/20'
              }`}
              title="Send"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
