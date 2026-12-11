import React, { useState } from 'react';
import { Cpu, Menu, Moon, Play, RefreshCw, Sun, X, Zap, BookOpen, Globe, Calculator, FileText, Video, Download, Loader2, Check } from 'lucide-react';
import { ReActStatus } from '../types';
import { useTheme } from '../context/ThemeContext';
import { AudioBriefingButton } from './AudioBriefingButton';
import { downloadVideoFile } from '../utils/downloadVideo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  agentStatus: ReActStatus;
  onTriggerScenario: () => void;
  onReset: () => void;
  isLiveGemini: boolean;
  onOpenGlossary: () => void;
  onOpenApiGateway: () => void;
  onOpenRoiCalculator: () => void;
  onOpenExecutiveBrief: () => void;
  onOpenSatelliteInspector: () => void;
  onOpenDemoVideo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  agentStatus,
  onTriggerScenario,
  onReset,
  isLiveGemini,
  onOpenGlossary,
  onOpenApiGateway,
  onOpenRoiCalculator,
  onOpenExecutiveBrief,
  onOpenSatelliteInspector,
  onOpenDemoVideo,
}) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDownloadingVideo, setIsDownloadingVideo] = useState(false);
  const [videoDownloaded, setVideoDownloaded] = useState(false);

  const handleDownloadVideo = async () => {
    setIsDownloadingVideo(true);
    setVideoDownloaded(false);
    await downloadVideoFile();
    setIsDownloadingVideo(false);
    setVideoDownloaded(true);
    setTimeout(() => setVideoDownloaded(false), 3000);
  };

  const navItems = [
    { id: 'dashboard', label: 'Agent Workspace' },
    { id: 'farm-iot', label: 'Farm Telemetry' },
    { id: 'procurement', label: 'Procurement & POs' },
    { id: 'carbon-credits', label: 'Carbon Orchestrator' },
    { id: 'market-data', label: 'Commodity Markets' },
  ];

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 backdrop-blur-md border-b ${
        theme === 'dark'
          ? 'bg-slate-950/90 border-slate-800'
          : 'bg-white/95 border-slate-200 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Wordmark & Brand */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
              theme === 'dark'
                ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-400'
                : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
            }`}
          >
            <Cpu className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="flex flex-col min-w-0">
            <span
              className={`text-sm sm:text-base font-bold tracking-tight truncate transition-colors ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              AcreFlow AI
            </span>
            <span
              className={`text-[10px] sm:text-[11px] font-mono tracking-wide hidden xs:block truncate ${
                theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Agri-Procurement &amp; Carbon Agent
            </span>
          </div>
        </div>

        {/* Zone 2: Desktop Nav Links (Hidden on mobile/tablet) */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`whitespace-nowrap transition-colors py-1 text-xs lg:text-sm ${
                  isActive
                    ? theme === 'dark'
                      ? 'text-emerald-400 font-semibold border-b-2 border-emerald-400'
                      : 'text-emerald-700 font-semibold border-b-2 border-emerald-600'
                    : theme === 'dark'
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Actions + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* AI Voice Briefing Button */}
          <AudioBriefingButton />

          {/* AI Satellite Inspector Button */}
          <button
            onClick={onOpenSatelliteInspector}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
              theme === 'dark'
                ? 'bg-cyan-950/40 border-cyan-800/80 text-cyan-300 hover:bg-cyan-900/60'
                : 'bg-cyan-50 border-cyan-300 text-cyan-800 hover:bg-cyan-100'
            }`}
            title="AI Satellite & Location Inspector"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
            <span>Satellite AI</span>
          </button>

          {/* ROI Simulator Button */}
          <button
            onClick={onOpenRoiCalculator}
            className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
              theme === 'dark'
                ? 'bg-purple-950/40 border-purple-800/80 text-purple-300 hover:bg-purple-900/60'
                : 'bg-purple-50 border-purple-300 text-purple-800 hover:bg-purple-100'
            }`}
            title="Open Enterprise ROI & Sustainability Simulator"
          >
            <Calculator className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>ROI Simulator</span>
          </button>

          {/* Interactive Demo Video Button */}
          <button
            onClick={onOpenDemoVideo}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-xs ${
              theme === 'dark'
                ? 'bg-rose-950/60 border-rose-500/60 text-rose-300 hover:bg-rose-900/80 shadow-rose-900/20'
                : 'bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100'
            }`}
            title="Watch 1080p Pitch & Walkthrough Demo Video"
          >
            <Video className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" />
            <span>Watch Demo</span>
          </button>

          {/* Direct 1-Click MP4 Download Button (No Redirects) */}
          <button
            onClick={handleDownloadVideo}
            disabled={isDownloadingVideo}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border shadow-xs cursor-pointer disabled:opacity-75 ${
              theme === 'dark'
                ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-300 hover:bg-emerald-900/80 shadow-emerald-950/40'
                : 'bg-emerald-50 border-emerald-400 text-emerald-800 hover:bg-emerald-100'
            }`}
            title="Save standalone 1080p MP4 walkthrough with spoken voiceover (1m 41s · 3.1 MB) to your device"
          >
            {isDownloadingVideo ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                <span className="hidden sm:inline">Saving...</span>
              </>
            ) : videoDownloaded ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                <span className="hidden sm:inline">Saved!</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 stroke-[2.5]" />
                <span className="hidden sm:inline">Download MP4</span>
              </>
            )}
          </button>

          {/* Executive Brief PDF Export Button */}
          <button
            onClick={onOpenExecutiveBrief}
            className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
              theme === 'dark'
                ? 'bg-emerald-950/40 border-emerald-800/80 text-emerald-300 hover:bg-emerald-900/60'
                : 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
            }`}
            title="Generate Printable Executive Pitch Brief"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Pitch Summary</span>
          </button>

          {/* Connect Real Data API Gateway Button */}
          <button
            onClick={onOpenApiGateway}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
              theme === 'dark'
                ? 'bg-blue-950/40 border-blue-800/80 text-blue-300 hover:bg-blue-900/60'
                : 'bg-blue-50 border-blue-300 text-blue-800 hover:bg-blue-100'
            }`}
            title="Connect Real Data: IoT Webhooks, Satellite APIs, and Market Feeds"
          >
            <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>Real Data</span>
          </button>

          {/* Simple Terms Glossary Button */}
          <button
            onClick={onOpenGlossary}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
              theme === 'dark'
                ? 'bg-amber-950/40 border-amber-800/80 text-amber-300 hover:bg-amber-900/60'
                : 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
            }`}
            title="Open Simple Terms & Plain English Glossary"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Terms</span>
          </button>

          {isLiveGemini && (
            <span
              className={`hidden lg:inline-flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 rounded ${
                theme === 'dark'
                  ? 'text-emerald-400 bg-emerald-950/60 border border-emerald-800'
                  : 'text-emerald-700 bg-emerald-50 border border-emerald-200'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              Gemini 3.8
            </span>
          )}

          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={`Switch to ${theme === 'dark' ? 'Executive Light' : 'Carbon Dark'} theme`}
            className={`p-2 min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] rounded-lg transition-colors flex items-center justify-center ${
              theme === 'dark'
                ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Reset Simulation State */}
          <button
            onClick={onReset}
            aria-label="Reset simulation"
            title="Reset Simulation State"
            className={`p-2 min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] rounded-lg transition-colors flex items-center justify-center ${
              theme === 'dark'
                ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Primary Action CTA */}
          <button
            onClick={onTriggerScenario}
            disabled={agentStatus === 'running'}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[36px] sm:min-h-[40px] text-xs font-semibold rounded-lg shadow-sm transition-all whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed ${
              theme === 'dark'
                ? 'text-slate-950 bg-emerald-400 hover:bg-emerald-300'
                : 'text-white bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            <Play className={`w-3.5 h-3.5 ${agentStatus === 'running' ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">
              {agentStatus === 'running' ? 'Agent Reasoning...' : 'Run Autonomous Loop'}
            </span>
            <span className="sm:hidden">
              {agentStatus === 'running' ? 'Running' : 'Run'}
            </span>
          </button>

          {/* Mobile Menu Hamburger (Visible on mobile/tablet) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open navigation menu"
            className={`md:hidden p-2 min-w-[36px] min-h-[36px] rounded-lg transition-colors flex items-center justify-center ${
              theme === 'dark'
                ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Horizontal Quick-Tab Bar (Allows 1-tap navigation on small devices) */}
      <div
        className={`md:hidden px-3 py-2 border-t overflow-x-auto no-scrollbar flex items-center gap-1.5 transition-colors ${
          theme === 'dark'
            ? 'bg-slate-950/95 border-slate-800/80'
            : 'bg-slate-50 border-slate-200'
        }`}
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleSelectTab(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? theme === 'dark'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-white text-emerald-800 border border-emerald-300 shadow-xs'
                  : theme === 'dark'
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Mobile Slide-down Drawer (Expanded Menu) */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden border-b px-4 py-4 space-y-2 transition-colors ${
            theme === 'dark'
              ? 'bg-slate-900 border-slate-800 text-white'
              : 'bg-white border-slate-200 text-slate-900 shadow-lg'
          }`}
        >
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">
            Navigation Sections
          </div>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectTab(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                  isActive
                    ? theme === 'dark'
                      ? 'bg-slate-800 text-emerald-400 font-semibold'
                      : 'bg-emerald-50 text-emerald-800 font-semibold'
                    : theme === 'dark'
                    ? 'text-slate-300 hover:bg-slate-800/50'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                )}
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-700/50 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenDemoVideo();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-bold bg-rose-500/10 border border-rose-500/40 text-rose-600 dark:text-rose-400"
            >
              <Video className="w-4 h-4" />
              <span>Watch App Demo Video</span>
            </button>
            <button
              onClick={async () => {
                await handleDownloadVideo();
                setMobileMenuOpen(false);
              }}
              disabled={isDownloadingVideo}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-bold bg-emerald-500/15 border border-emerald-500/50 text-emerald-600 dark:text-emerald-400"
            >
              {isDownloadingVideo ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving MP4 File...</span>
                </>
              ) : videoDownloaded ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Downloaded Successfully!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Walkthrough Video (1m 41s · 3.1 MB)</span>
                </>
              )}
            </button>
            <button
              onClick={() => {
                onOpenGlossary();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400"
            >
              <BookOpen className="w-4 h-4" />
              <span>Simple Terms &amp; Glossary</span>
            </button>
            <button
              onClick={toggleTheme}
              className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white flex items-center justify-between"
            >
              <span>Switch Theme ({theme === 'dark' ? 'Executive Light' : 'Carbon Dark'})</span>
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
