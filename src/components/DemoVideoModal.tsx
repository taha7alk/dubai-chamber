import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  RotateCcw,
  Share2,
  Check,
  Copy,
  Video,
  Globe,
  Cpu,
  Award,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Tv,
  Download,
  ExternalLink,
  FileVideo,
  Layers,
  Loader2,
  Presentation,
  Image as ImageIcon,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { downloadVideoFile } from '../utils/downloadVideo';

import dashImg from '../assets/images/acreflow_app_dashboard_1793470590733.jpg';
import satImg from '../assets/images/acreflow_satellite_telemetry_1793470605829.jpg';
import reactImg from '../assets/images/acreflow_react_reasoning_1793470619401.jpg';
import procImg from '../assets/images/acreflow_procurement_po_1793470632878.jpg';
import carbonImg from '../assets/images/acreflow_carbon_orchestrator_1793470646962.jpg';
import roiImg from '../assets/images/acreflow_enterprise_roi_1793470660060.jpg';

interface DemoVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab?: (tab: string) => void;
}

interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  duration: number; // in seconds
  voiceScript: string;
  badge: string;
  colorClass: string;
  hudMetrics: { label: string; value: string; color: string }[];
  visualType: 'satellite' | 'react' | 'market' | 'carbon' | 'roi';
}

const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'Executive Vision & Problem Briefing',
    subtitle: 'Climate Volatility, Water Risks & Agri-Supply Chain Fragmentation',
    duration: 18,
    badge: 'CHAPTER 01 · VISION',
    colorClass: 'from-amber-500/20 to-orange-600/20 text-amber-400 border-amber-500/30',
    voiceScript:
      'Welcome to AcreFlow AI. Global agribusiness faces unprecedented climate threats, rising water costs, and volatile fertilizer prices. AcreFlow AI acts as an autonomous AI supply chain agent that continuously monitors satellite moisture levels, mitigates risks in real time, and automates carbon credit monetisation.',
    hudMetrics: [
      { label: 'Global Acreage At Risk', value: '38.4%', color: 'text-amber-400' },
      { label: 'Water Waste Rate', value: '42.0%', color: 'text-rose-400' },
      { label: 'Unhedged Commodity Risk', value: '$1.4M / yr', color: 'text-orange-400' },
    ],
    visualType: 'satellite',
  },
  {
    id: 2,
    title: 'Real-time Copernicus Satellite Telemetry',
    subtitle: 'Sentinel-2 Multispectral Scanning & Open-Meteo Weather Streams',
    duration: 22,
    badge: 'CHAPTER 02 · SATELLITE TELEMETRY',
    colorClass: 'from-cyan-500/20 to-blue-600/20 text-cyan-400 border-cyan-500/30',
    voiceScript:
      'AcreFlow connects directly to Copernicus Sentinel-2 multispectral STAC satellites and Open-Meteo global weather streams. It calculates live NDVI vegetation health, thermal surface temperature, and evapotranspiration rates across farm zones without requiring manual field sensor deployment.',
    hudMetrics: [
      { label: 'Copernicus STAC ID', value: 'S2B_MSIL2A_20261031', color: 'text-cyan-400' },
      { label: 'Live Imperial Valley Temp', value: '38.4 °C', color: 'text-amber-400' },
      { label: 'NDVI Vegetation Index', value: '0.42 (Drought)', color: 'text-rose-400' },
    ],
    visualType: 'satellite',
  },
  {
    id: 3,
    title: 'Autonomous ReAct Reasoning Engine',
    subtitle: 'Observation -> Thought -> Action -> Purchase Order Optimization',
    duration: 24,
    badge: 'CHAPTER 03 · REACT AGENT',
    colorClass: 'from-emerald-500/20 to-teal-600/20 text-emerald-400 border-emerald-500/30',
    voiceScript:
      'When satellite sensors detect soil moisture dropping below optimal thresholds, the ReAct agent instantly executes an automated reasoning loop. It queries local suppliers, evaluates delivery timelines, verifies organic standards, and drafts a purchase order saved directly to the procurement ledger.',
    hudMetrics: [
      { label: 'ReAct Cycle Time', value: '1.2 seconds', color: 'text-emerald-400' },
      { label: 'Water Saved per Yield', value: '76,000 m³', color: 'text-teal-400' },
      { label: 'Cost Reduction', value: '18.5%', color: 'text-emerald-300' },
    ],
    visualType: 'react',
  },
  {
    id: 4,
    title: 'Verra VCS VM0042 Carbon Monetisation',
    subtitle: 'Verifiable Carbon Offsets & Automated Registry Auditing',
    duration: 20,
    badge: 'CHAPTER 04 · CARBON ORCHESTRATION',
    colorClass: 'from-purple-500/20 to-indigo-600/20 text-purple-400 border-purple-500/30',
    voiceScript:
      'Every gallon of water conserved and metric ton of fertilizer reduced is algorithmically converted into verified carbon credits under Verra VCS Methodology VM0042. AcreFlow verifies emission reductions on-chain and lists credit bundles directly onto green commodity exchanges.',
    hudMetrics: [
      { label: 'Verra Methodology', value: 'VM0042 Improved Agri', color: 'text-purple-400' },
      { label: 'CO2e Avoided', value: '32.2 Metric Tons', color: 'text-indigo-400' },
      { label: 'Est. Carbon Revenue', value: '$4,061.25', color: 'text-emerald-400' },
    ],
    visualType: 'carbon',
  },
  {
    id: 5,
    title: 'Enterprise ROI & Global Deployment Impact',
    subtitle: 'Proven ROI, Competitive Superiority & Enterprise Scalability',
    duration: 20,
    badge: 'CHAPTER 05 · ENTERPRISE IMPACT',
    colorClass: 'from-amber-500/20 to-emerald-600/20 text-emerald-400 border-emerald-500/30',
    voiceScript:
      'In summary, AcreFlow AI delivers immediate financial ROI by cutting procurement costs by 18 percent while opening new carbon revenue streams. It replaces legacy manual farm software with an autonomous agent that operates 24/7 across global supply chains. Thank you for evaluating AcreFlow AI.',
    hudMetrics: [
      { label: 'Net Financial Savings', value: '$4,315.00', color: 'text-emerald-400' },
      { label: 'Payback Horizon', value: '2.4 Months', color: 'text-cyan-400' },
      { label: 'Competitive Lead', value: 'First Autonomous Ag Agent', color: 'text-amber-400' },
    ],
    visualType: 'roi',
  },
];

interface CanvaSlideAsset {
  slideNumber: number;
  title: string;
  timing: string;
  image: string;
  fileName: string;
  slideBullets: string[];
  liveSpeakerScript: string;
}

const CANVA_SLIDES: CanvaSlideAsset[] = [
  {
    slideNumber: 1,
    title: 'Cover & Executive Overview: AcreFlow AI',
    timing: '0:00 – 0:45',
    image: dashImg,
    fileName: '01_AcreFlow_Dashboard_Overview.jpg',
    slideBullets: [
      '24/7 Autonomous Agribusiness Sustainability & Supply Chain Agent',
      '$4,315 Net Cycle Savings · 76,000 m³ Water Saved · 32.2 tCO₂e Offset',
    ],
    liveSpeakerScript:
      'AcreFlow AI is an autonomous AI sustainability and procurement officer for commercial agriculture. Instead of reacting late to climate shocks with manual spreadsheets, AcreFlow monitors live farm assets 24/7 and converts conservation directly into verified financial savings and carbon revenue.',
  },
  {
    slideNumber: 2,
    title: 'Live Copernicus Satellite & Weather Telemetry',
    timing: '0:45 – 1:30',
    image: satImg,
    fileName: '02_AcreFlow_Satellite_Telemetry.jpg',
    slideBullets: [
      'Direct Copernicus Sentinel-2 STAC & Open-Meteo Integration',
      'Detects 38.4°C Heatwave & 18.2% Critical Soil Moisture Deficit',
    ],
    liveSpeakerScript:
      'Let us look at how AcreFlow perceives risk before crops fail. Without needing expensive hardware rollouts, it connects directly to Copernicus Sentinel-2 satellites and Open-Meteo weather feeds. Here in Imperial Valley, it catches NDVI stress and critical soil moisture drops to 18.2% in real time.',
  },
  {
    slideNumber: 3,
    title: 'Autonomous ReAct Reasoning Engine',
    timing: '1:30 – 2:15',
    image: reactImg,
    fileName: '03_AcreFlow_ReAct_Reasoning.jpg',
    slideBullets: [
      'Observation → Thought → Action Loop in 1.2 Seconds',
      'Evaluates Regional Certified Vendors & Rejects +15% Gouging',
    ],
    liveSpeakerScript:
      'The moment the drought risk hits, AcreFlow triggers its autonomous ReAct reasoning loop. In 1.2 seconds, the agent audits incumbent Supplier A—who added a 15% scarcity penalty—evaluates solar-powered alternatives, and optimizes for cost, speed, and ESG compliance.',
  },
  {
    slideNumber: 4,
    title: 'Autonomous Procurement & Purchase Order Ledger',
    timing: '2:15 – 3:00',
    image: procImg,
    fileName: '04_AcreFlow_Procurement_PO.jpg',
    slideBullets: [
      'Instant Purchase Order PO-2027-8891 (150 MT Certified Alfalfa)',
      '100% Solar PV Supplier B Selected · $4,315.00 Immediate Savings',
    ],
    liveSpeakerScript:
      'Here is the execution output: Purchase Order 2027-8891 is automatically drafted, digitally signed, and logged. By routing 150 metric tons to Solar PV Supplier B instead of the gouging incumbent, the farm locks in $4,315 in immediate direct procurement savings.',
  },
  {
    slideNumber: 5,
    title: 'Verra VCS VM0042 Carbon Monetisation',
    timing: '3:00 – 3:45',
    image: carbonImg,
    fileName: '05_AcreFlow_Carbon_Orchestrator.jpg',
    slideBullets: [
      '76,000 m³ Water Saved → 32.2 Metric Tons CO₂e Avoided',
      'Verra VM0042 Audited & Listed at $126.12/Credit ($4,061.25 Revenue)',
    ],
    liveSpeakerScript:
      'Sustainability is not just compliance—it is revenue. Every cubic meter of water saved and chemical run-off avoided is algorithmically verified under Verra VCS Methodology VM0042, minted on-chain, and listed at $126 per credit to unlock over $4,061 in new carbon income.',
  },
  {
    slideNumber: 6,
    title: 'Enterprise ROI, ESG Scorecard & Closing',
    timing: '3:45 – 4:30',
    image: roiImg,
    fileName: '06_AcreFlow_Enterprise_ROI.jpg',
    slideBullets: [
      '18.5% Procurement Cost Reduction · 2.4-Month Payback Period',
      '90/100 ESG Score vs. 74/100 Industry Average',
    ],
    liveSpeakerScript:
      'To close, AcreFlow AI delivers an 18.5% reduction in procurement spend and pays for itself in 2.4 months while pushing ESG performance to 90 out of 100. Next, I can play our 2-minute live walkthrough or take your live questions via Canva Q&A. Thank you!',
  },
];

export const DemoVideoModal: React.FC<DemoVideoModalProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();

  // Mode: 'mp4_video' (native 1080p standalone MP4 player), 'interactive', or 'canva_kit'
  const [viewFormat, setViewFormat] = useState<'mp4_video' | 'interactive' | 'canva_kit'>('mp4_video');
  const [currentChapterIdx, setCurrentChapterIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [copiedDirectMp4, setCopiedDirectMp4] = useState<boolean>(false);
  const [copiedSlideIdx, setCopiedSlideIdx] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoPlayerRef = useRef<HTMLVideoElement | null>(null);
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const handleDownload = async () => {
    setIsDownloading(true);
    setDownloadSuccess(false);
    await downloadVideoFile();
    setIsDownloading(false);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3500);
  };

  const handleCopySlideScript = (slide: CanvaSlideAsset, idx: number) => {
    const formatted = `SLIDE ${slide.slideNumber}: ${slide.title}\n\nBULLETS:\n• ${slide.slideBullets.join('\n• ')}\n\nLIVE SPEAKER SCRIPT:\n"${slide.liveSpeakerScript}"`;
    navigator.clipboard.writeText(formatted);
    setCopiedSlideIdx(idx);
    setTimeout(() => setCopiedSlideIdx(null), 2500);
  };

  const activeChapter = CHAPTERS[currentChapterIdx];
  const totalDuration = CHAPTERS.reduce((acc, c) => acc + c.duration, 0);

  const chapterStartTime = CHAPTERS.slice(0, currentChapterIdx).reduce(
    (acc, c) => acc + c.duration,
    0
  );
  const currentTotalElapsed = chapterStartTime + elapsedSeconds;

  const rawMp4Url = `${typeof window !== 'undefined' ? window.location.origin : ''}/acreflow_demo_video.mp4`;

  // Speech Synthesis Narrator for interactive mode
  const speakCurrentChapter = () => {
    if (viewFormat !== 'interactive') return;
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    if (isMuted) return;

    const utterance = new SpeechSynthesisUtterance(activeChapter.voiceScript);
    utterance.rate = playbackSpeed * 1.02;
    utterance.pitch = 1.0;
    utterance.lang = 'en-US';

    speechUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!isOpen || viewFormat !== 'interactive') {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      return;
    }

    if (isPlaying) {
      speakCurrentChapter();
    } else {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    }

    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [isOpen, currentChapterIdx, isPlaying, isMuted, playbackSpeed, viewFormat]);

  useEffect(() => {
    if (!isOpen || !isPlaying || viewFormat !== 'interactive') return;

    const interval = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= activeChapter.duration) {
          if (currentChapterIdx < CHAPTERS.length - 1) {
            setCurrentChapterIdx((idx) => idx + 1);
            return 0;
          } else {
            setIsPlaying(false);
            return activeChapter.duration;
          }
        }
        return prev + 1;
      });
    }, 1000 / playbackSpeed);

    return () => clearInterval(interval);
  }, [isOpen, isPlaying, currentChapterIdx, activeChapter.duration, playbackSpeed, viewFormat]);

  const handleSeekChapter = (idx: number) => {
    setCurrentChapterIdx(idx);
    setElapsedSeconds(0);
    setIsPlaying(true);
  };

  const handleRestart = () => {
    setCurrentChapterIdx(0);
    setElapsedSeconds(0);
    setIsPlaying(true);
  };

  const handleCopyDirectMp4Link = () => {
    navigator.clipboard.writeText(rawMp4Url);
    setCopiedDirectMp4(true);
    setTimeout(() => setCopiedDirectMp4(false), 2500);
  };

  const handleCopyAppShareLink = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?mode=demo-video`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => console.log(err));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => console.log(err));
      setIsFullscreen(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-2 sm:p-4 md:p-6 overflow-y-auto">
      <div
        ref={containerRef}
        className={`w-full max-w-5xl rounded-2xl border shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          theme === 'dark'
            ? 'bg-slate-950 border-slate-800 text-slate-100'
            : 'bg-slate-900 border-slate-800 text-slate-100 shadow-slate-900/50'
        }`}
      >
        {/* Top Header Bar */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Tv className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  AcreFlow AI · Walkthrough Demo Video
                </h3>
                <span className="px-2 py-0.5 text-[10px] font-mono font-semibold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> 1080p with Spoken Voice & Captions
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Master Walkthrough Video with Real Spoken Voiceover &amp; Live App UI Screen Captures (1m 41s · 3.1 MB · Under 2m Cap)
              </p>
            </div>
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            {/* View Mode Toggle: MP4 vs Interactive */}
            <div className="flex items-center p-0.5 bg-slate-800 rounded-lg border border-slate-700 text-xs">
              <button
                onClick={() => setViewFormat('mp4_video')}
                className={`px-2.5 py-1 rounded font-semibold transition-colors flex items-center gap-1 ${
                  viewFormat === 'mp4_video'
                    ? 'bg-emerald-500 text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Play Standalone Master 1080p MP4 Video File"
              >
                <FileVideo className="w-3.5 h-3.5" />
                <span>Master MP4</span>
              </button>
              <button
                onClick={() => setViewFormat('interactive')}
                className={`px-2.5 py-1 rounded font-semibold transition-colors flex items-center gap-1 ${
                  viewFormat === 'interactive'
                    ? 'bg-emerald-500 text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Interactive Step-by-Step AI Narrator"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Chapter Slides</span>
              </button>
              <button
                onClick={() => setViewFormat('canva_kit')}
                className={`px-2.5 py-1 rounded font-semibold transition-colors flex items-center gap-1 ${
                  viewFormat === 'canva_kit'
                    ? 'bg-cyan-400 text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Download 16:9 slide graphics & copy live speaking script for Canva"
              >
                <Presentation className="w-3.5 h-3.5" />
                <span>Canva Kit</span>
              </button>
            </div>

            {/* Direct Download MP4 File Button (Client-side Blob save - no redirects) */}
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shadow-xs disabled:opacity-75 cursor-pointer"
              title="Download raw .mp4 video directly to your computer/phone (2.9 MB)"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving MP4...</span>
                </>
              ) : downloadSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-950 stroke-[3]" />
                  <span>Saved to Device!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Download MP4</span>
                </>
              )}
            </button>

            {/* Close Modal Button */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Standalone Share Notice Banner */}
        <div className="px-4 sm:px-6 py-2 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-cyan-950/40 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              <strong>Direct Video Link:</strong> Share directly with judges or partners without opening the app:
            </span>
            <code className="hidden md:inline-block px-2 py-0.5 rounded bg-slate-950 border border-slate-800 font-mono text-emerald-400 text-[11px] select-all">
              {rawMp4Url}
            </code>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyDirectMp4Link}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors font-semibold"
              title="Copy direct link to MP4 file. When opened, it plays as a video without loading the app!"
            >
              {copiedDirectMp4 ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Direct Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy Direct Video Link</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors disabled:opacity-75 cursor-pointer"
              title="Save master 1080p MP4 directly to your device without leaving the page"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : downloadSuccess ? (
                <Check className="w-3.5 h-3.5 text-emerald-200" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isDownloading ? 'Saving...' : downloadSuccess ? 'Saved!' : 'Save MP4'}</span>
            </button>
          </div>
        </div>

        {/* Video / Presentation Content Area */}
        {viewFormat === 'mp4_video' ? (
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
            <video
              ref={videoPlayerRef}
              controls
              autoPlay
              playsInline
              src="/acreflow_demo_video.mp4"
              className="w-full h-full object-contain"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        ) : viewFormat === 'canva_kit' ? (
          <div className="w-full max-h-[540px] overflow-y-auto bg-slate-950 p-4 sm:p-6 space-y-4">
            <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <Presentation className="w-4 h-4" />
                  <span>Canva Live Video Streaming Presenter Kit (16:9 Widescreen)</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Save each 16:9 UI visual below to upload into Canva (<strong>Uploads → Images</strong>), and upload the Master MP4 into a Canva Demo Slide (<strong>Uploads → Videos</strong>). Brand Hex: <code className="text-emerald-400">#030712</code> · <code className="text-emerald-400">#10B981</code> · <code className="text-cyan-400">#38BDF8</code>
                </p>
              </div>
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isDownloading ? 'Saving MP4...' : 'Download Demo Video (.mp4)'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CANVA_SLIDES.map((slide, idx) => (
                <div
                  key={slide.slideNumber}
                  className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-video bg-black overflow-hidden">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/85 border border-slate-700 text-[10px] font-mono font-bold text-emerald-400">
                      SLIDE 0{slide.slideNumber} · {slide.timing}
                    </div>
                  </div>
                  <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h4 className="text-xs sm:text-sm font-bold text-white">
                        {slide.title}
                      </h4>
                      <ul className="text-[11px] text-slate-300 space-y-0.5 list-disc list-inside">
                        {slide.slideBullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                      <div className="p-2 rounded-lg bg-slate-950 border border-slate-800/90 text-[11px] text-slate-300 italic leading-relaxed">
                        <span className="not-italic font-mono text-[10px] text-cyan-400 font-bold block mb-0.5">
                          LIVE STREAM SCRIPT:
                        </span>
                        "{slide.liveSpeakerScript}"
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={slide.image}
                        download={slide.fileName}
                        className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-colors"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Save Slide Image</span>
                      </a>
                      <button
                        onClick={() => handleCopySlideScript(slide, idx)}
                        className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {copiedSlideIdx === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>Copy Script &amp; Text</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Interactive Simulated Chapters Mode */
          <div className="relative aspect-video w-full bg-slate-950 overflow-hidden flex flex-col justify-between p-4 sm:p-6 lg:p-8 select-none">
            {/* Visual Canvas Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/40 pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

            {/* Top Video HUD Status Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 px-2.5 py-1 bg-red-950/80 border border-red-500/40 text-red-400 rounded-md font-bold tracking-wider animate-pulse">
                  <span className="w-2 h-2 rounded-full bg-red-500" /> REC · CHAPTER PLAYBACK
                </span>
                <span className="hidden sm:inline-block px-2.5 py-1 bg-slate-900/80 border border-slate-700 text-slate-300 rounded-md">
                  FPS: 60.0 · 1080p
                </span>
              </div>

              <div className="px-3 py-1 bg-slate-900/80 border border-slate-700 text-slate-200 rounded-md font-semibold tracking-wide">
                {activeChapter.badge}
              </div>
            </div>

            {/* Center Dynamic Visual Graphic */}
            <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center max-w-3xl mx-auto space-y-4 py-4 sm:py-6">
              {activeChapter.visualType === 'satellite' && (
                <div className="relative flex items-center justify-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-cyan-500/40 bg-cyan-950/30 flex items-center justify-center relative animate-pulse">
                    <div className="absolute inset-0 rounded-full border border-cyan-400/20 animate-ping" />
                    <Globe className="w-12 h-12 text-cyan-400" />
                  </div>
                  <div className="absolute w-28 h-28 border-t-2 border-cyan-400 rounded-full animate-spin duration-1000 opacity-60" />
                </div>
              )}

              {activeChapter.visualType === 'react' && (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-emerald-500/40 bg-emerald-950/30 flex items-center justify-center relative shadow-lg shadow-emerald-500/10">
                  <Cpu className="w-12 h-12 text-emerald-400 animate-pulse" />
                </div>
              )}

              {activeChapter.visualType === 'carbon' && (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-purple-500/40 bg-purple-950/30 flex items-center justify-center relative shadow-lg shadow-purple-500/10">
                  <ShieldCheck className="w-12 h-12 text-purple-400" />
                </div>
              )}

              {activeChapter.visualType === 'roi' && (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-amber-500/40 bg-amber-950/30 flex items-center justify-center relative shadow-lg shadow-amber-500/10">
                  <Award className="w-12 h-12 text-amber-400" />
                </div>
              )}

              <div className="space-y-1.5 px-2">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight drop-shadow-md">
                  {activeChapter.title}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-300 max-w-xl mx-auto">
                  {activeChapter.subtitle}
                </p>
              </div>

              <div className="w-full max-w-2xl px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-md text-xs sm:text-sm font-sans text-slate-200 leading-relaxed shadow-lg">
                <div className="flex items-center gap-2 mb-1 text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" /> Voiceover Speech Subtitles
                </div>
                <p className="italic text-slate-100">"{activeChapter.voiceScript}"</p>
              </div>
            </div>

            {/* Bottom HUD Metrics Overlay */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
              {activeChapter.hudMetrics.map((m, i) => (
                <div
                  key={i}
                  className="px-3 py-2 bg-slate-900/80 border border-slate-800 rounded-lg backdrop-blur-xs flex flex-col"
                >
                  <span className="text-[10px] font-mono uppercase text-slate-400 truncate">
                    {m.label}
                  </span>
                  <span className={`text-xs sm:text-sm font-bold font-mono ${m.color}`}>
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Interactive / Chapter Controls */}
        <div className="p-4 sm:p-5 bg-slate-900 border-t border-slate-800 space-y-4">
          {viewFormat === 'interactive' && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-semibold">
                    Chapter {currentChapterIdx + 1} / {CHAPTERS.length}
                  </span>
                  <span>·</span>
                  <span className="text-slate-200 font-bold truncate max-w-[200px] sm:max-w-none">
                    {activeChapter.title}
                  </span>
                </div>
                <div>
                  {formatSeconds(currentTotalElapsed)} / {formatSeconds(totalDuration)}
                </div>
              </div>

              <div className="flex items-center gap-1.5 h-2 w-full">
                {CHAPTERS.map((ch, idx) => {
                  const isPast = idx < currentChapterIdx;
                  const isCurrent = idx === currentChapterIdx;
                  const progressPct = isCurrent
                    ? (elapsedSeconds / ch.duration) * 100
                    : isPast
                    ? 100
                    : 0;

                  return (
                    <button
                      key={ch.id}
                      onClick={() => handleSeekChapter(idx)}
                      className="flex-1 h-full bg-slate-800 rounded-full overflow-hidden hover:bg-slate-700 transition-all cursor-pointer relative group"
                      title={`Jump to Chapter ${ch.id}: ${ch.title}`}
                    >
                      <div
                        className={`h-full transition-all duration-300 ${
                          isCurrent
                            ? 'bg-emerald-400 shadow-sm shadow-emerald-400/50'
                            : isPast
                            ? 'bg-emerald-600/80'
                            : 'bg-transparent'
                        }`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {viewFormat === 'interactive' ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-10 h-10 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center justify-center transition-all shadow-md shadow-emerald-500/20"
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </button>

                <button
                  onClick={handleRestart}
                  className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Restart Video from Beginning"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    if (currentChapterIdx > 0) handleSeekChapter(currentChapterIdx - 1);
                  }}
                  disabled={currentChapterIdx === 0}
                  className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition-colors"
                  title="Previous Chapter"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    if (currentChapterIdx < CHAPTERS.length - 1)
                      handleSeekChapter(currentChapterIdx + 1);
                  }}
                  disabled={currentChapterIdx === CHAPTERS.length - 1}
                  className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 transition-colors"
                  title="Next Chapter"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-2.5 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-semibold ${
                    isMuted
                      ? 'bg-rose-950/60 border border-rose-800 text-rose-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                  title="Toggle Speech Synthesis Voiceover"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      <span className="hidden sm:inline">Muted</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-emerald-400" />
                      <span className="hidden sm:inline">AI Voice On</span>
                    </>
                  )}
                </button>
              </div>
            ) : viewFormat === 'canva_kit' ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
                  <Presentation className="w-4 h-4" /> 6 High-Res 16:9 Canva Slide Assets + Live Stream Scripts Ready
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-4 h-4" /> 1080p Master Walkthrough with Spoken Voice Narration Active
                </span>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  · Size: 3.1 MB · Duration: 1m 41s (Under 2m Cap) · Codec: H.264 / AAC
                </span>
              </div>
            )}

            {/* Right Side Direct Share & Download Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shadow-xs disabled:opacity-75 cursor-pointer"
                title="Download master video file to your computer"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving to computer...</span>
                  </>
                ) : downloadSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-950 stroke-[3]" />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    <span>Download Video File (.mp4)</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopyDirectMp4Link}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                title="Copy direct standalone video file link"
              >
                {copiedDirectMp4 ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Direct Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>Copy Direct Video Link</span>
                  </>
                )}
              </button>

              <button
                onClick={toggleFullscreen}
                className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                title="Toggle Fullscreen Video"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Chapter Selector Tabs (Interactive Mode) */}
          {viewFormat === 'interactive' && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1 border-t border-slate-800/80">
              {CHAPTERS.map((ch, idx) => {
                const isActive = idx === currentChapterIdx;
                return (
                  <button
                    key={ch.id}
                    onClick={() => handleSeekChapter(idx)}
                    className={`px-3 py-2 rounded-xl text-left transition-all border flex flex-col justify-between ${
                      isActive
                        ? 'bg-emerald-950/40 border-emerald-500/60 text-white shadow-sm'
                        : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-[10px] font-mono uppercase tracking-wide text-emerald-400 font-bold">
                      0{ch.id} · {ch.badge.split('·')[1]?.trim() || 'STEP'}
                    </div>
                    <div className="text-xs font-semibold truncate leading-snug mt-0.5">
                      {ch.title}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}
