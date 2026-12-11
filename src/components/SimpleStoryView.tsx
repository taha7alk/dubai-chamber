import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Brain,
  CheckCircle2,
  DollarSign,
  Droplets,
  FileCheck,
  FileText,
  Globe,
  Leaf,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap
} from 'lucide-react';
import { PurchaseOrderContract, CarbonCreditBundle, SatelliteTelemetry } from '../types';
import { useTheme } from '../context/ThemeContext';

interface SimpleStoryViewProps {
  purchaseOrder: PurchaseOrderContract | null;
  carbonBundle: CarbonCreditBundle | null;
  selectedTelemetry: SatelliteTelemetry | null;
  onOpenContract: () => void;
  onOpenCarbon: () => void;
  onOpenSatellite: () => void;
  onTransmitPO: (poId: string) => void;
  onConfirmListing: (bundleId: string) => void;
}

export const SimpleStoryView: React.FC<SimpleStoryViewProps> = ({
  purchaseOrder,
  carbonBundle,
  selectedTelemetry,
  onOpenContract,
  onOpenCarbon,
  onOpenSatellite,
  onTransmitPO,
  onConfirmListing,
}) => {
  const { theme } = useTheme();

  return (
    <div className="space-y-6">
      {/* Big Business Impact Executive Summary Card */}
      <div
        className={`p-6 sm:p-8 rounded-2xl border transition-all shadow-md relative overflow-hidden ${
          theme === 'dark'
            ? 'bg-slate-900 border-emerald-500/40'
            : 'bg-white border-emerald-300 shadow-sm'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                AI Agent Closed-Loop Result
              </span>
              <span className="text-xs text-slate-500 font-mono">Zero Human Delay</span>
            </div>
            <h2
              className={`text-xl sm:text-2xl font-bold mt-2 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              $8,376.25 Total Net Business Advantage Unlocked
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              By re-routing alfalfa feed procurement during a California heatwave and certifying farm water savings into carbon credits.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right font-mono">
              <span className="text-xs text-slate-500 block">Total Advantage</span>
              <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">$8,376.25</span>
            </div>
          </div>
        </div>

        {/* 3 Metric Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            className={`p-4 rounded-xl border ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Procurement Savings</span>
            </div>
            <div
              className={`text-xl font-bold font-mono ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              $4,315.00
            </div>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
              11.8% locked vs spot surcharge
            </span>
          </div>

          <div
            className={`p-4 rounded-xl border ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <TrendingUp className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>New Carbon Revenue</span>
            </div>
            <div
              className={`text-xl font-bold font-mono ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              $4,061.25
            </div>
            <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
              142.5 Verra VCS credits @ $28.50
            </span>
          </div>

          <div
            className={`p-4 rounded-xl border ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <Leaf className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Carbon &amp; Water Saved</span>
            </div>
            <div
              className={`text-xl font-bold font-mono ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              32.2 tCO₂e / 76k m³
            </div>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
              Audited Scope 2/3 reduction
            </span>
          </div>
        </div>
      </div>

      {/* 3 Interactive Stage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stage 1 Card */}
        <div
          className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
            theme === 'dark'
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider bg-amber-50 dark:bg-amber-950 px-2.5 py-1 rounded border border-amber-200 dark:border-amber-800">
                1. Satellite Threat Detected
              </span>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
            </div>

            <div className="relative rounded-xl overflow-hidden mb-3 border border-slate-200 dark:border-slate-800">
              <img
                src="/src/assets/images/satellite_crop_irrigation_1793047865017.jpg"
                alt="Satellite NDVI Thermal Crop Scan"
                className="w-full h-32 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-mono text-cyan-300">
                Sentinel-2 · 44.8°C Heatwave
              </div>
            </div>

            <h3
              className={`text-sm font-bold mb-1 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Imperial Valley Alfalfa Deficit
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Incumbent Supplier A demands a <strong>+15% price surcharge ($370.30/MT)</strong> due to heavy diesel water pumping.
            </p>
          </div>

          <button
            onClick={onOpenSatellite}
            className="w-full py-2 px-3 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-amber-500" />
            <span>Inspect Satellite Telemetry</span>
          </button>
        </div>

        {/* Stage 2 Card */}
        <div
          className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
            theme === 'dark'
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded border border-emerald-200 dark:border-emerald-800">
                2. AI Contract Drafted
              </span>
              <Brain className="w-4 h-4 text-emerald-500" />
            </div>

            <div className="relative rounded-xl overflow-hidden mb-3 border border-slate-200 dark:border-slate-800">
              <img
                src="/src/assets/images/smart_drip_irrigation_1793047877095.jpg"
                alt="Solar Powered Smart Drip System"
                className="w-full h-32 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-mono text-emerald-300">
                Sonora Solar-Drip Collective
              </div>
            </div>

            <h3
              className={`text-sm font-bold mb-1 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              $284/MT Price Lock Secured
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              AI generates <strong>PO-2027-8891</strong> with 100% solar drip supplier, saving <strong>$4,315</strong> and avoiding 13.8t carbon.
            </p>
          </div>

          <div className="space-y-2">
            <button
              onClick={onOpenContract}
              className="w-full py-2 px-3 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>Review &amp; Approve Contract</span>
            </button>
          </div>
        </div>

        {/* Stage 3 Card */}
        <div
          className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
            theme === 'dark'
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200 shadow-sm'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-cyan-700 dark:text-cyan-400 uppercase tracking-wider bg-cyan-50 dark:bg-cyan-950 px-2.5 py-1 rounded border border-cyan-200 dark:border-cyan-800">
                3. Carbon Credit Earnings
              </span>
              <Leaf className="w-4 h-4 text-cyan-500" />
            </div>

            <div className="relative rounded-xl overflow-hidden mb-3 border border-slate-200 dark:border-slate-800">
              <img
                src="/src/assets/images/carbon_registry_mrv_1793047889436.jpg"
                alt="Environmental Carbon Inspection"
                className="w-full h-32 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-mono text-amber-300">
                Verra VCS VM0042 Certified
              </div>
            </div>

            <h3
              className={`text-sm font-bold mb-1 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              $4,061.25 Carbon Revenue Draft
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Bundles 42,500 m³ of farm water savings into 142.5 credits listed on AirCarbon Exchange (ACX Dubai).
            </p>
          </div>

          <button
            onClick={onOpenCarbon}
            className="w-full py-2 px-3 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg border border-slate-300 dark:border-slate-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-500" />
            <span>Publish Carbon Exchange Listing</span>
          </button>
        </div>
      </div>

      {/* Graphical Price Arbitrage Comparison Card */}
      <div
        className={`p-6 rounded-2xl border ${
          theme === 'dark'
            ? 'bg-slate-900 border-slate-800'
            : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3
              className={`text-sm font-bold ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Procurement Price Arbitrage Comparison
            </h3>
            <p className="text-xs text-slate-500">
              Vulnerable spot supplier rate vs AcreFlow AI locked solar-drip contract rate.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded border border-emerald-200 dark:border-emerald-800">
            Saved $86.30 / MT ($4,315 Total)
          </span>
        </div>

        <div className="space-y-4 font-mono text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-slate-500">Traditional Supplier A (Heatwave Spot Surcharge)</span>
              <span className="font-bold text-rose-600 dark:text-rose-400">$370.30 / MT</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-4 rounded-full overflow-hidden">
              <div className="bg-rose-500 h-full rounded-full" style={{ width: '100%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="text-slate-500">AcreFlow AI Locked Contract (Solar-Drip Supplier B)</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">$284.00 / MT</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-4 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '76.6%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
