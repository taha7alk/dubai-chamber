import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Brain,
  CheckCircle2,
  DollarSign,
  HelpCircle,
  Leaf,
  Play,
  Sparkles,
  Sun,
  Download,
  Loader2,
  Check,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { downloadVideoFile } from '../utils/downloadVideo';

interface GuidedTourBannerProps {
  onStartTour: () => void;
  onOpenDemoVideo?: () => void;
  viewMode: 'simple' | 'advanced';
  onToggleViewMode: (mode: 'simple' | 'advanced') => void;
  onOpenContract: () => void;
  onOpenCarbon: () => void;
  onOpenSatellite: () => void;
  isScenarioComplete: boolean;
}

export const GuidedTourBanner: React.FC<GuidedTourBannerProps> = ({
  onStartTour,
  onOpenDemoVideo,
  viewMode,
  onToggleViewMode,
  onOpenContract,
  onOpenCarbon,
  onOpenSatellite,
  isScenarioComplete,
}) => {
  const { theme } = useTheme();
  const [isDownloadingVideo, setIsDownloadingVideo] = useState(false);
  const [videoDownloaded, setVideoDownloaded] = useState(false);

  const handleDownload = async () => {
    setIsDownloadingVideo(true);
    setVideoDownloaded(false);
    await downloadVideoFile();
    setIsDownloadingVideo(false);
    setVideoDownloaded(true);
    setTimeout(() => setVideoDownloaded(false), 3000);
  };

  return (
    <div
      className={`rounded-2xl p-4 sm:p-6 mb-6 border transition-all shadow-md relative overflow-hidden ${
        theme === 'dark'
          ? 'bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border-slate-800'
          : 'bg-gradient-to-r from-slate-50 via-white to-emerald-50/30 border-slate-200'
      }`}
    >
      {/* Decorative subtle background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              theme === 'dark'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
            }`}
          >
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2
                className={`text-base sm:text-lg font-bold tracking-tight ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                How AcreFlow AI Works
              </h2>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                30-Sec Executive Walkthrough
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              An autonomous AI agent connecting satellite farm alerts with instant procurement &amp; carbon monetization.
            </p>
          </div>
        </div>

        {/* View Mode Toggle & Start Tour / Demo Video Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            className={`flex items-center p-1 rounded-lg border text-xs ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-100 border-slate-200'
            }`}
          >
            <button
              onClick={() => onToggleViewMode('simple')}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                viewMode === 'simple'
                  ? theme === 'dark'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Simple Story
            </button>
            <button
              onClick={() => onToggleViewMode('advanced')}
              className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                viewMode === 'advanced'
                  ? theme === 'dark'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Developer Console
            </button>
          </div>

          {onOpenDemoVideo && (
            <>
              <button
                onClick={onOpenDemoVideo}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-950 bg-rose-400 hover:bg-rose-300 rounded-lg border border-rose-300 transition-colors shadow-xs"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>Watch Demo Video</span>
              </button>

              <button
                onClick={handleDownload}
                disabled={isDownloadingVideo}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border transition-colors shadow-xs cursor-pointer disabled:opacity-75 ${
                  theme === 'dark'
                    ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300 hover:bg-emerald-900'
                    : 'bg-emerald-100 border-emerald-300 text-emerald-900 hover:bg-emerald-200'
                }`}
                title="Download 1080p MP4 walkthrough with spoken voiceover (1m 41s · 3.1 MB) directly to your device"
              >
                {isDownloadingVideo ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                    <span>Saving MP4...</span>
                  </>
                ) : videoDownloaded ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                    <span>Download MP4</span>
                  </>
                )}
              </button>
            </>
          )}

          <button
            onClick={onStartTour}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors shadow-xs"
          >
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <span>Start Interactive Tour</span>
          </button>
        </div>
      </div>

      {/* 3 Step Visual Story Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Step 1 Card */}
        <div
          onClick={onOpenSatellite}
          className={`p-4 rounded-xl border transition-all cursor-pointer group hover:scale-[1.01] ${
            theme === 'dark'
              ? 'bg-slate-950/80 border-slate-800 hover:border-amber-500/50'
              : 'bg-white border-slate-200 hover:border-amber-400 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
              Step 1 · Perceive Threat
            </span>
            <AlertCircle className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
          </div>
          <h3
            className={`text-sm font-bold mb-1 ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            Satellite Ingests 44.8°C Heatwave
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">
            Sentinel-2 satellite catches drought stress before financial reports. Incumbent Supplier A triggers a <strong>+15% price penalty</strong>.
          </p>
          <div className="text-xs font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1 group-hover:underline">
            <span>Inspect Satellite NDVI Scan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Step 2 Card */}
        <div
          onClick={onOpenContract}
          className={`p-4 rounded-xl border transition-all cursor-pointer group hover:scale-[1.01] ${
            theme === 'dark'
              ? 'bg-slate-950/80 border-slate-800 hover:border-emerald-500/50'
              : 'bg-white border-slate-200 hover:border-emerald-400 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
              Step 2 · AI Action
            </span>
            <Brain className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
          </div>
          <h3
            className={`text-sm font-bold mb-1 ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            AI Agent Drafts $284/MT Contract
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">
            AI re-routes to 100% Solar Supplier B, drafting <strong>PO-2027-8891</strong> to save <strong>$4,315</strong> (11.8%) and eliminate 13.8t carbon.
          </p>
          <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 group-hover:underline">
            <span>Review Drafted PO Contract</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Step 3 Card */}
        <div
          onClick={onOpenCarbon}
          className={`p-4 rounded-xl border transition-all cursor-pointer group hover:scale-[1.01] ${
            theme === 'dark'
              ? 'bg-slate-950/80 border-slate-800 hover:border-cyan-500/50'
              : 'bg-white border-slate-200 hover:border-cyan-400 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950 px-2 py-0.5 rounded border border-cyan-200 dark:border-cyan-800">
              Step 3 · Monetize Savings
            </span>
            <Leaf className="w-4 h-4 text-cyan-500 group-hover:scale-110 transition-transform" />
          </div>
          <h3
            className={`text-sm font-bold mb-1 ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            Earns $4,061 in Carbon Revenue
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed mb-3">
            Packages 42,500 m³ of farm water savings into certified Verra credits for Dubai Carbon Exchange.
          </p>
          <div className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 flex items-center gap-1 group-hover:underline">
            <span>Publish Exchange Listing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
};
