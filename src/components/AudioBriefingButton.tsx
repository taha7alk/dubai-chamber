import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const AudioBriefingButton: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const scriptText = `Welcome to AcreFlow AI. AcreFlow AI is an autonomous agribusiness sustainability and supply chain officer. It combines live satellite imagery from Copernicus Sentinel-2, Open-Meteo weather APIs, and Gemini AI reasoning to eliminate farm water waste, lock in solar crop prices during heatwaves, and generate verified Verra carbon credit revenue automatically.`;

  const handleToggleAudio = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported in this browser.');
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      window.speechSynthesis.cancel(); // Stop previous
      const utterance = new SpeechSynthesisUtterance(scriptText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;

      utterance.onend = () => {
        setIsPlaying(false);
      };

      utterance.onerror = () => {
        setIsPlaying(false);
      };

      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  return (
    <button
      onClick={handleToggleAudio}
      className={`px-2.5 py-1 sm:py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm border ${
        isPlaying
          ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 animate-pulse'
          : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
      }`}
      title="Play 30-Second Executive Audio Briefing"
    >
      {isPlaying ? (
        <>
          <VolumeX className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Pause Audio</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">AI Audio Briefing</span>
        </>
      )}
    </button>
  );
};
