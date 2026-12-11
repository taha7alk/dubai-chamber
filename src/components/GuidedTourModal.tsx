import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
  DollarSign,
  Droplets,
  Leaf,
  Send,
  ShieldCheck,
  X
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface GuidedTourModalProps {
  onClose: () => void;
  onOpenContract: () => void;
  onOpenCarbon: () => void;
  onOpenSatellite: () => void;
}

export const GuidedTourModal: React.FC<GuidedTourModalProps> = ({
  onClose,
  onOpenContract,
  onOpenCarbon,
  onOpenSatellite,
}) => {
  const { theme } = useTheme();
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  const slides = [
    {
      stepLabel: 'STEP 1 OF 3 · THE PERCEPTION TRIGGER',
      title: 'Satellite Catches Heatwave Before Accounting Does',
      badge: 'Satellite & IoT Automation',
      badgeColor: 'amber',
      image: '/src/assets/images/satellite_crop_irrigation_1793047865017.jpg',
      description:
        'A severe 44.8°C heatwave hits Imperial Valley. Evaporation surges +42% and incumbent Supplier A demands a +15% spot price penalty due to diesel groundwater pumping costs.',
      callout: 'Without AI, the business absorbs $2,415 in price penalties and 18.4 tons of unnecessary carbon emissions.',
      stat: '+$2,415 Spot Risk',
      actionLabel: 'View Satellite Telemetry Modal',
      onAction: onOpenSatellite,
    },
    {
      stepLabel: 'STEP 2 OF 3 · AUTONOMOUS AGENT DECISION',
      title: 'AI Agent Drafts $284/MT Contract With Solar Supplier',
      badge: 'B2B Procurement Automation',
      badgeColor: 'emerald',
      image: '/src/assets/images/smart_drip_irrigation_1793047877095.jpg',
      description:
        'The AI agent calculates margin loss, queries pre-vetted growers, finds Sonora Solar-Drip Collective (100% solar PV drip), and generates B2B Purchase Order PO-2027-8891.',
      callout: 'Locks price at $284/ton (saving $4,315 versus heatwave spot) and eliminates 13.8 metric tons of Scope 3 supply chain carbon.',
      stat: 'Saved $4,315 USD (11.8%)',
      actionLabel: 'Review Draft PO Contract',
      onAction: onOpenContract,
    },
    {
      stepLabel: 'STEP 3 OF 3 · CARBON MONETIZATION',
      title: 'Water Savings Converted Into $4,061 Carbon Credits',
      badge: 'Verra VCS VM0042 Registry',
      badgeColor: 'cyan',
      image: '/src/assets/images/carbon_registry_mrv_1793047889436.jpg',
      description:
        'The agent aggregates 42,500 m³ of verifiable water savings from Al-Dhafra Solar Drip Zone Alpha, certifies it under Verra VCS VM0042, and drafts a digital listing for ACX Dubai.',
      callout: 'Unlocks $4,061.25 in green revenue. Total Business Advantage: $8,376.25 saved + earned.',
      stat: '$8,376.25 Total ROI',
      actionLabel: 'View Carbon Registry Listing',
      onAction: onOpenCarbon,
    },
  ];

  const slide = slides[currentSlide];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div
        className={`rounded-2xl max-w-2xl w-full flex flex-col shadow-2xl overflow-hidden border my-auto ${
          theme === 'dark'
            ? 'bg-slate-900 border-slate-800'
            : 'bg-white border-slate-200'
        }`}
      >
        {/* Header */}
        <div
          className={`px-5 py-3.5 border-b flex items-center justify-between ${
            theme === 'dark'
              ? 'bg-slate-950/60 border-slate-800'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              {slide.stepLabel}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Slide Dots */}
            <div className="flex items-center gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    i === currentSlide
                      ? 'bg-emerald-500 w-6'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={onClose}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slide Body */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Image Banner */}
          <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-48 sm:h-56 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
              <span className="text-xs font-bold font-mono text-emerald-300 bg-slate-950/80 px-2.5 py-1 rounded border border-slate-700">
                {slide.badge}
              </span>
              <span className="text-sm font-bold font-mono text-white bg-emerald-600 px-3 py-1 rounded shadow-sm">
                {slide.stat}
              </span>
            </div>
          </div>

          <div>
            <h3
              className={`text-base sm:text-lg font-bold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              {slide.title}
            </h3>
            <p
              className={`text-xs sm:text-sm leading-relaxed mb-3 ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {slide.description}
            </p>

            <div
              className={`p-3 rounded-lg border text-xs leading-relaxed font-mono ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800 text-emerald-300'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900'
              }`}
            >
              <strong>Impact: </strong> {slide.callout}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`px-5 py-3.5 border-t flex items-center justify-between gap-3 ${
            theme === 'dark'
              ? 'border-slate-800 bg-slate-950/60'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <button
            onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ${
              theme === 'dark'
                ? 'text-slate-300 bg-slate-800 border-slate-700 hover:bg-slate-700'
                : 'text-slate-700 bg-white border-slate-300 hover:bg-slate-100'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Previous
          </button>

          <button
            onClick={() => {
              slide.onAction();
              onClose();
            }}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors shadow-xs cursor-pointer"
          >
            {slide.actionLabel} ➔
          </button>

          {currentSlide < slides.length - 1 ? (
            <button
              onClick={() => setCurrentSlide((prev) => Math.min(slides.length - 1, prev + 1))}
              className="px-4 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
            >
              Next Step
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-1.5 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Finish Tour
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
