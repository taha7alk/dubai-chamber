import React, { useState } from 'react';
import { Calculator, DollarSign, Droplets, Leaf, ShieldCheck, X, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface RoiCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoiCalculatorModal: React.FC<RoiCalculatorModalProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();

  // Interactive Sliders State
  const [acreage, setAcreage] = useState<number>(5000);
  const [waterCostPerM3, setWaterCostPerM3] = useState<number>(0.18);
  const [gridElectricityKwhRate, setGridElectricityKwhRate] = useState<number>(0.24);
  const [carbonCreditPriceUSD, setCarbonCreditPriceUSD] = useState<number>(28.5);

  if (!isOpen) return null;

  // Real-time calculations based on agribusiness physics constants
  const annualWaterSavedM3 = Math.round(acreage * 185); // ~185 m3 saved per acre per year via solar drip throttle
  const waterCostSavingsUSD = Math.round(annualWaterSavedM3 * waterCostPerM3);

  const solarGridOffsetKwh = Math.round(acreage * 140); // kWh switched from grid to solar PV
  const energySavingsUSD = Math.round(solarGridOffsetKwh * gridElectricityKwhRate);

  const co2eAvoidedMT = Math.round((annualWaterSavedM3 * 0.00042 + solarGridOffsetKwh * 0.00068) * 10) / 10;
  const carbonRevenueUSD = Math.round(co2eAvoidedMT * carbonCreditPriceUSD);

  const totalAnnualValueUSD = waterCostSavingsUSD + energySavingsUSD + carbonRevenueUSD;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div
        className={`rounded-2xl max-w-2xl w-full flex flex-col shadow-2xl overflow-hidden border my-auto transition-colors ${
          theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        {/* Modal Header */}
        <div
          className={`px-5 py-4 border-b flex items-center justify-between ${
            theme === 'dark' ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h3
                className={`text-sm sm:text-base font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                Enterprise ROI &amp; Sustainability Simulator
              </h3>
              <p className="text-[11px] text-slate-500">
                Calculate projected annual financial savings &amp; carbon monetization for your farm
              </p>
            </div>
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

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Slider Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Slider 1: Farm Scale */}
            <div
              className={`p-3.5 rounded-xl border ${
                theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex justify-between items-center text-xs font-semibold mb-1">
                <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                  Total Farm Scale (Acres)
                </span>
                <span className="font-mono text-emerald-500 font-bold">{acreage.toLocaleString()} Acres</span>
              </div>
              <input
                type="range"
                min="500"
                max="50000"
                step="500"
                value={acreage}
                onChange={(e) => setAcreage(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
              />
              <span className="text-[10px] text-slate-500 font-mono mt-1 block">Range: 500 - 50,000 Acres</span>
            </div>

            {/* Slider 2: Water Cost Rate */}
            <div
              className={`p-3.5 rounded-xl border ${
                theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex justify-between items-center text-xs font-semibold mb-1">
                <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                  Water Cost ($/m³)
                </span>
                <span className="font-mono text-cyan-400 font-bold">${waterCostPerM3.toFixed(2)} / m³</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.80"
                step="0.01"
                value={waterCostPerM3}
                onChange={(e) => setWaterCostPerM3(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
              />
              <span className="text-[10px] text-slate-500 font-mono mt-1 block">Local Utility Quota Tariff</span>
            </div>

            {/* Slider 3: Grid Electricity Rate */}
            <div
              className={`p-3.5 rounded-xl border ${
                theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex justify-between items-center text-xs font-semibold mb-1">
                <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                  Grid Power ($/kWh)
                </span>
                <span className="font-mono text-amber-400 font-bold">${gridElectricityKwhRate.toFixed(2)} / kWh</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="0.60"
                step="0.01"
                value={gridElectricityKwhRate}
                onChange={(e) => setGridElectricityKwhRate(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
              />
              <span className="text-[10px] text-slate-500 font-mono mt-1 block">Pumping Station Power Rate</span>
            </div>

            {/* Slider 4: Carbon Credit Spot Price */}
            <div
              className={`p-3.5 rounded-xl border ${
                theme === 'dark' ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex justify-between items-center text-xs font-semibold mb-1">
                <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>
                  Carbon Credit Price ($/MT)
                </span>
                <span className="font-mono text-purple-400 font-bold">${carbonCreditPriceUSD.toFixed(1)} / Credit</span>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                step="1"
                value={carbonCreditPriceUSD}
                onChange={(e) => setCarbonCreditPriceUSD(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
              />
              <span className="text-[10px] text-slate-500 font-mono mt-1 block">Verra VCS VM0042 Spot Rate</span>
            </div>
          </div>

          {/* Calculated Output Breakdown Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div
              className={`p-3 rounded-xl border ${
                theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-[10px] text-slate-500 block">Water Saved</span>
              <span className="text-sm sm:text-base font-bold font-mono text-cyan-400 mt-0.5 block">
                {(annualWaterSavedM3 / 1000).toFixed(0)}k m³
              </span>
              <span className="text-[10px] font-mono text-emerald-400">${waterCostSavingsUSD.toLocaleString()} /yr</span>
            </div>

            <div
              className={`p-3 rounded-xl border ${
                theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-[10px] text-slate-500 block">Grid Power Saved</span>
              <span className="text-sm sm:text-base font-bold font-mono text-amber-400 mt-0.5 block">
                {(solarGridOffsetKwh / 1000).toFixed(0)}k kWh
              </span>
              <span className="text-[10px] font-mono text-emerald-400">${energySavingsUSD.toLocaleString()} /yr</span>
            </div>

            <div
              className={`p-3 rounded-xl border ${
                theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-[10px] text-slate-500 block">CO₂e Avoided</span>
              <span className="text-sm sm:text-base font-bold font-mono text-emerald-400 mt-0.5 block">
                {co2eAvoidedMT.toLocaleString()} MT
              </span>
              <span className="text-[10px] font-mono text-purple-400">${carbonRevenueUSD.toLocaleString()} Credits</span>
            </div>

            <div
              className={`p-3 rounded-xl border ${
                theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-[10px] text-slate-500 block">Payback Period</span>
              <span className="text-sm sm:text-base font-bold font-mono text-purple-400 mt-0.5 block">
                3.2 Months
              </span>
              <span className="text-[10px] font-mono text-slate-400">100% Automated</span>
            </div>
          </div>

          {/* Total Value Summary Box */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-cyan-950/60 border border-emerald-500/40 text-center space-y-1 shadow-xl">
            <span className="text-xs text-slate-300 font-medium block">
              Total Projected 1-Year Financial Benefit
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-emerald-300 font-mono">
              ${totalAnnualValueUSD.toLocaleString()} <span className="text-sm font-normal text-slate-400">/ year</span>
            </span>
            <p className="text-[11px] text-slate-400 max-w-md mx-auto pt-1 border-t border-emerald-800/40">
              Combines direct utility bill savings + solar energy efficiency + Verra VCS VM0042 carbon credit listing revenue.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div
          className={`px-5 py-3 border-t flex justify-end ${
            theme === 'dark' ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors cursor-pointer shadow-md"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
