import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { LanguageCode } from '../types';
import { SpeechService } from '../services/speechService';

interface AudioPlayerButtonProps {
  textToSpeak: string;
  langCode: LanguageCode;
  label?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AudioPlayerButton: React.FC<AudioPlayerButtonProps> = ({
  textToSpeak,
  langCode,
  label = 'Listen (आवाज सुनें)',
  className = '',
  size = 'md',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      if (isPlaying) {
        SpeechService.stopSpeaking();
      }
    };
  }, [isPlaying]);

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      SpeechService.stopSpeaking();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      SpeechService.speakText(
        textToSpeak,
        langCode,
        () => setIsPlaying(true),
        () => setIsPlaying(false)
      );
    }
  };

  const sizeClasses = {
    sm: 'px-2.5 py-1 text-xs gap-1.5',
    md: 'px-3.5 py-1.5 text-sm gap-2',
    lg: 'px-5 py-2.5 text-base gap-2.5 font-medium',
  };

  return (
    <button
      type="button"
      onClick={handleTogglePlay}
      className={`inline-flex items-center justify-center rounded-xl transition-all duration-200 shadow-xs cursor-pointer ${
        isPlaying
          ? 'bg-emerald-600 text-white ring-2 ring-emerald-400 animate-pulse'
          : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300'
      } ${sizeClasses[size]} ${className}`}
      title={isPlaying ? 'Stop Audio' : 'Listen in your language'}
    >
      {isPlaying ? (
        <>
          <VolumeX className="w-4 h-4 text-white" />
          <span className="flex items-center gap-1 font-medium">
            Speaking...
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          </span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-emerald-700" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};
