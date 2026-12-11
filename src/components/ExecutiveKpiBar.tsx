import React from 'react';
import { DollarSign, Droplets, Leaf, ShieldCheck, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ExecutiveKpiBarProps {
  netSavingsUSD: number;
  waterSavedM3: number;
  co2eAvoidedMT: number;
  carbonRevenueUSD: number;
  isScenarioComplete: boolean;
}

export const ExecutiveKpiBar: React.FC<ExecutiveKpiBarProps> = ({
  netSavingsUSD,
  waterSavedM3,
  co2eAvoidedMT,
  carbonRevenueUSD,
  isScenarioComplete,
}) => {
  const { theme } = useTheme();

  return (
    <div
      className={`w-full py-2.5 sm:py-3 px-3 sm:px-6 lg:px-8 border-y transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-slate-900 border-slate-800'
          : 'bg-white border-slate-200 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Metric 1: Money Saved */}
        <div className="flex flex-col min-w-0" title="Money saved by buying from a cheaper, greener supplier ($86/ton discount)">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500 truncate">
            <DollarSign className={`w-3.5 h-3.5 shrink-0 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <span className="truncate font-medium">Money Saved (Hedging)</span>
          </div>
          <div
            className={`text-base sm:text-lg lg:text-xl font-bold font-mono tabular-nums mt-0.5 truncate ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            ${isScenarioComplete ? netSavingsUSD.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '0.00'}
          </div>
          <span
            className={`text-[10px] sm:text-[11px] font-mono truncate ${
              theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'
            }`}
          >
            {isScenarioComplete ? 'Saved 14.8% on contract' : 'Baseline'}
          </span>
        </div>

        {/* Metric 2: Water Conserved */}
        <div className="flex flex-col min-w-0" title="Total water saved across farms using solar drip irrigation instead of flood valves">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500 truncate">
            <Droplets className={`w-3.5 h-3.5 shrink-0 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`} />
            <span className="truncate font-medium">Water Saved</span>
          </div>
          <div
            className={`text-base sm:text-lg lg:text-xl font-bold font-mono tabular-nums mt-0.5 truncate ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            {isScenarioComplete ? waterSavedM3.toLocaleString('en-US') : '0'}{' '}
            <span className="text-xs font-normal text-slate-400 font-sans">m³</span>
          </div>
          <span
            className={`text-[10px] sm:text-[11px] font-mono truncate ${
              theme === 'dark' ? 'text-cyan-400' : 'text-cyan-700'
            }`}
          >
            {isScenarioComplete ? '76 M Liters (IoT Checked)' : 'Awaiting trigger'}
          </span>
        </div>

        {/* Metric 3: Emissions Avoided */}
        <div className="flex flex-col min-w-0" title="Greenhouse gas pollution prevented by avoiding diesel pumps and dirty grid power">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500 truncate">
            <Leaf className={`w-3.5 h-3.5 shrink-0 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <span className="truncate font-medium">Pollution Avoided</span>
          </div>
          <div
            className={`text-base sm:text-lg lg:text-xl font-bold font-mono tabular-nums mt-0.5 truncate ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            {isScenarioComplete ? co2eAvoidedMT.toFixed(1) : '0.0'}{' '}
            <span className="text-xs font-normal text-slate-400 font-sans">Tons CO₂</span>
          </div>
          <span
            className={`text-[10px] sm:text-[11px] font-mono truncate ${
              theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'
            }`}
          >
            {isScenarioComplete ? '32.2 Tons Carbon Saved' : 'Zero variance'}
          </span>
        </div>

        {/* Metric 4: Carbon Credit Revenue Drafted */}
        <div className="flex flex-col min-w-0" title="Cash income earned by selling saved carbon credits on digital energy exchanges">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500 truncate">
            <TrendingUp className={`w-3.5 h-3.5 shrink-0 ${theme === 'dark' ? 'text-amber-400' : 'text-amber-600'}`} />
            <span className="truncate font-medium">Carbon Credit Revenue</span>
          </div>
          <div
            className={`text-base sm:text-lg lg:text-xl font-bold font-mono tabular-nums mt-0.5 truncate ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            ${isScenarioComplete ? carbonRevenueUSD.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '0.00'}
          </div>
          <span
            className={`text-[10px] sm:text-[11px] font-mono truncate ${
              theme === 'dark' ? 'text-amber-400' : 'text-amber-700'
            }`}
          >
            {isScenarioComplete ? 'Ready to sell on ACX Exchange' : 'Unallocated'}
          </span>
        </div>

        {/* Metric 5: Agent Governance */}
        <div
          className={`col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col justify-center border-t sm:border-t-0 lg:border-l lg:pl-4 pt-2 sm:pt-0 ${
            theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
          }`}
          title="AI operates automatically based on safety rules set by farm management"
        >
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500">
            <ShieldCheck className={`w-3.5 h-3.5 shrink-0 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <span className="font-medium">AI Safety Guardrails</span>
          </div>
          <div
            className={`text-xs sm:text-sm font-medium mt-0.5 flex items-center gap-2 ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                theme === 'dark' ? 'bg-emerald-400' : 'bg-emerald-600'
              }`}
            />
            <span className="truncate">Autonomous Agent</span>
          </div>
          <span className="text-[10px] sm:text-[11px] text-slate-500 font-mono truncate">
            100% Automated Decision
          </span>
        </div>
      </div>
    </div>
  );
};
