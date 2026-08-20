import { LanguageCode } from '../types';

export class SpeechService {
  private static synth: SpeechSynthesis | null = typeof window !== 'undefined' ? window.speechSynthesis : null;
  private static recognition: any = null;
  private static cachedVoices: SpeechSynthesisVoice[] = [];
  private static isVoicesLoaded = false;
  private static activeUtterance: SpeechSynthesisUtterance | null = null;

  static {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      const loadVoices = () => {
        try {
          const v = window.speechSynthesis.getVoices();
          if (v && v.length > 0) {
            this.cachedVoices = v;
            this.isVoicesLoaded = true;
          }
        } catch (e) {
          console.warn('Could not prefetch voices', e);
        }
      };

      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }

  public static isSpeechRecognitionSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  }

  public static isSpeechSynthesisSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return !!window.speechSynthesis;
  }

  public static isSpeaking(): boolean {
    if (!this.synth) return false;
    return this.synth.speaking;
  }

  public static startListening(
    langCode: LanguageCode,
    onResult: (text: string, isFinal: boolean) => void,
    onError: (err: string) => void,
    onEnd: () => void
  ): any {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      onError('Speech recognition is not supported in this browser. Please use Google Chrome or Edge, or type your question below.');
      return null;
    }

    try {
      this.stopListening();
      this.stopSpeaking();

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      const langMap: Record<LanguageCode, string> = {
        en: 'en-IN',
        hi: 'hi-IN',
        mr: 'mr-IN',
        pa: 'pa-IN',
        te: 'te-IN',
        ta: 'ta-IN',
        kn: 'kn-IN',
        bn: 'bn-IN',
        gu: 'gu-IN',
      };

      recognition.lang = langMap[langCode] || 'en-IN';

      recognition.onresult = (event: any) => {
        let interimText = '';
        let finalText = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const item = event.results[i];
          if (item.isFinal) {
            finalText += item[0].transcript;
          } else {
            interimText += item[0].transcript;
          }
        }

        const combined = (finalText || interimText).trim();
        if (combined) {
          onResult(combined, Boolean(finalText));
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          onError('Microphone access was denied. Please allow microphone permission in your browser URL bar.');
        } else if (event.error === 'no-speech') {
          onError('No speech was detected. Please tap the mic and try speaking again.');
        } else if (event.error === 'network') {
          onError('Speech service network error. You can also type your question directly.');
        } else {
          onError(`Microphone note: ${event.error || 'Check mic settings'}`);
        }
      };

      recognition.onend = () => {
        this.recognition = null;
        onEnd();
      };

      recognition.start();
      this.recognition = recognition;
      return recognition;
    } catch (err: any) {
      console.warn('Mic start failed:', err);
      onError(err.message || 'Could not start microphone. Please check permissions.');
      return null;
    }
  }

  public static stopListening(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {
        try {
          this.recognition.abort();
        } catch (e2) {}
      }
      this.recognition = null;
    }
  }

  public static speakText(
    text: string,
    langCode: LanguageCode = 'en',
    onStart?: () => void,
    onEnd?: () => void,
    rate: number = 0.92
  ): void {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    try {
      this.stopSpeaking();

      // Clean markdown tags, emojis, bullets, and URLs
      const cleanText = text
        .replace(/https?:\/\/\S+/g, '')
        .replace(/[*#_`~[\]]/g, '')
        .replace(/[🌾🌿🦠🧪🌱💰🌦️☀️⛅🌧️⚠️💡✨🎙️🧑‍🌾🇮🇳•\-\–]/g, ' ')
        .replace(/\s+/g, ' ')
        .replace(/\n+/g, '. ')
        .trim();

      if (!cleanText) {
        if (onEnd) onEnd();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);

      const langMap: Record<LanguageCode, string> = {
        en: 'en-IN',
        hi: 'hi-IN',
        mr: 'mr-IN',
        pa: 'pa-IN',
        te: 'te-IN',
        ta: 'ta-IN',
        kn: 'kn-IN',
        bn: 'bn-IN',
        gu: 'gu-IN',
      };

      const targetLang = langMap[langCode] || 'en-IN';
      utterance.lang = targetLang;
      utterance.rate = rate;
      utterance.pitch = 1.0;

      // Match voice from available browser voices
      const voices = this.cachedVoices.length > 0 ? this.cachedVoices : this.synth.getVoices();
      if (voices && voices.length > 0) {
        const langPrefix = targetLang.slice(0, 2).toLowerCase();
        const voice = voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
                      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix)) ||
                      voices.find((v) => v.lang.includes('IN') || v.lang.includes('India')) ||
                      voices.find((v) => v.lang.startsWith('en'));

        if (voice) {
          utterance.voice = voice;
        }
      }

      utterance.onstart = () => {
        this.activeUtterance = utterance;
        if (onStart) onStart();
      };

      utterance.onend = () => {
        this.activeUtterance = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        console.warn('Speech synthesis playback error:', e);
        this.activeUtterance = null;
        if (onEnd) onEnd();
      };

      this.synth.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis failed:', e);
      if (onEnd) onEnd();
    }
  }

  public static stopSpeaking(): void {
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (e) {}
    }
    this.activeUtterance = null;
  }
}
