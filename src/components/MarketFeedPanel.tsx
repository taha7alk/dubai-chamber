import React from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle,
  Database,
  TrendingUp,
  Wifi
} from 'lucide-react';
import { MarketCommodityPrice } from '../types';
import { useTheme } from '../context/ThemeContext';

interface MarketFeedPanelProps {
  commodities: MarketCommodityPrice[];
}

export const MarketFeedPanel: React.FC<MarketFeedPanelProps> = ({ commodities }) => {
  const { theme } = useTheme();

  return (
    <div
      className={`rounded-xl overflow-hidden flex flex-col h-full border transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-slate-900 border-slate-800 shadow-xl'
          : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      {/* Header */}
      <div
        className={`px-3.5 sm:px-5 py-3 sm:py-3.5 border-b flex flex-wrap items-center justify-between gap-2.5 transition-colors ${
          theme === 'dark'
            ? 'bg-slate-900/90 border-slate-800'
            : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <div
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${
              theme === 'dark'
                ? 'bg-blue-500/10 border border-blue-500/30 text-blue-400'
                : 'bg-blue-50 border border-blue-200 text-blue-700'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="min-w-0">
            <h2
              className={`text-xs sm:text-sm font-semibold truncate ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Commodity &amp; Carbon Financial Feeds
            </h2>
            <p className="text-[10px] sm:text-[11px] text-slate-500 truncate hidden xs:block">
              Agricultural spot prices, climate risk derivatives, and carbon benchmarks
            </p>
          </div>
        </div>
        <span
          className={`flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono px-2 sm:px-2.5 py-1 rounded-md border shrink-0 ${
            theme === 'dark'
              ? 'text-emerald-400 bg-emerald-950/60 border-emerald-800/80'
              : 'text-emerald-800 bg-emerald-50 border-emerald-200'
          }`}
        >
          <Wifi className="w-3 h-3 animate-pulse" />
          <span>Live Stream</span>
        </span>
      </div>

      <div className="flex-1 p-3.5 sm:p-5 overflow-y-auto space-y-4">
        {/* Commodity Prices Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {commodities.map((item, idx) => (
            <div
              key={idx}
              className={`p-3 sm:p-4 rounded-xl border transition-all ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5 sm:mb-2">
                <span className="truncate pr-1 font-medium text-[11px] sm:text-xs">{item.crop}</span>
                <span
                  className={`flex items-center text-[10px] sm:text-[11px] font-mono font-semibold shrink-0 ${
                    item.dayChangePct > 0
                      ? 'text-rose-600'
                      : item.dayChangePct < 0
                      ? 'text-emerald-600'
                      : 'text-slate-500'
                  }`}
                >
                  {item.dayChangePct > 0 ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : item.dayChangePct < 0 ? (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  ) : null}
                  {item.dayChangePct > 0 ? '+' : ''}{item.dayChangePct}%
                </span>
              </div>

              <div
                className={`text-xl sm:text-2xl font-bold font-mono tabular-nums ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                ${item.spotPriceUSDPerTon.toFixed(2)}
                <span className="text-xs font-normal text-slate-400 font-sans ml-1">/MT</span>
              </div>

              <div
                className={`mt-2.5 pt-2 border-t text-[10px] font-mono flex items-center justify-between ${
                  theme === 'dark'
                    ? 'border-slate-800/60 text-slate-500'
                    : 'border-slate-200 text-slate-500'
                }`}
              >
                <span className="truncate max-w-[130px]">{item.primaryExchange}</span>
                <span className="text-slate-600 shrink-0">Ref: ${item.carbonOffsetSpotUSD}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Real-time Heatwave Impact Visualizer */}
        <div
          className={`p-3.5 sm:p-4 rounded-xl border space-y-3 ${
            theme === 'dark'
              ? 'bg-slate-950 border-slate-800'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <h3
              className={`text-xs font-semibold flex items-center gap-1.5 ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Alfalfa Hay Spot &amp; Climate Surcharge Delta</span>
            </h3>
            <span className="text-[10px] sm:text-[11px] font-mono text-slate-500">
              Western Cash Hay Feed
            </span>
          </div>

          <div className="h-28 sm:h-32 w-full pt-3 flex items-end gap-2 sm:gap-3 text-center">
            <div className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[9px] sm:text-[10px] font-mono text-slate-500">$305</span>
              <div
                className={`w-full h-14 sm:h-16 rounded-t ${
                  theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'
                }`}
              />
              <span className="text-[8px] sm:text-[9px] font-mono text-slate-400">D-4</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[9px] sm:text-[10px] font-mono text-slate-500">$308</span>
              <div
                className={`w-full h-16 sm:h-18 rounded-t ${
                  theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'
                }`}
              />
              <span className="text-[8px] sm:text-[9px] font-mono text-slate-400">D-3</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[9px] sm:text-[10px] font-mono text-slate-500">$312</span>
              <div
                className={`w-full h-18 sm:h-20 rounded-t ${
                  theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'
                }`}
              />
              <span className="text-[8px] sm:text-[9px] font-mono text-slate-400">D-2</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[9px] sm:text-[10px] font-mono text-rose-600 font-bold">$370.30</span>
              <div
                className="w-full bg-rose-500/80 h-24 sm:h-28 rounded-t"
                title="Heatwave Surcharge on Traditional Supplier A"
              />
              <span className="text-[8px] sm:text-[9px] font-mono text-rose-600 font-bold truncate">Spot Surcharge</span>
            </div>
            <div className="flex-1 flex flex-col items-center gap-1">
              <span className="text-[9px] sm:text-[10px] font-mono text-emerald-600 font-bold">$284.00</span>
              <div
                className="w-full bg-emerald-500/80 h-12 sm:h-14 rounded-t"
                title="Autonomous Solar-Drip Contract Price Locked"
              />
              <span className="text-[8px] sm:text-[9px] font-mono text-emerald-600 font-bold truncate">AcreFlow PO</span>
            </div>
          </div>

          <p
            className={`text-xs leading-relaxed font-sans pt-1 ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            <strong>Autonomous Arbitrage:</strong> By circumventing the spot market heatwave spike ($370.30/MT with drought surcharges) and executing directly with pre-vetted Solar-Drip Supplier B at $284.00/MT, AcreFlow AI saves $86.30/MT ($4,315 on 50 MT) while avoiding Scope 3 carbon penalties.
          </p>
        </div>

        {/* Integration API Registry */}
        <div
          className={`p-3.5 sm:p-4 rounded-xl border ${
            theme === 'dark'
              ? 'bg-slate-950 border-slate-800'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <h3
            className={`text-xs font-semibold mb-2.5 sm:mb-3 flex items-center gap-2 ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            <Database className="w-4 h-4 text-cyan-600 shrink-0" />
            <span>Connected External APIs &amp; Gateways</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3 text-xs">
            <div
              className={`p-2.5 sm:p-3 rounded-lg border flex items-start gap-2.5 ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800/80'
                  : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span
                  className={`font-semibold block truncate ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Copernicus STAC
                </span>
                <span className="text-slate-500 font-mono text-[10px] block truncate">Sentinel-2 Multispectral</span>
                <span className="text-emerald-600 font-mono text-[10px] block mt-0.5">Status: 200 OK</span>
              </div>
            </div>

            <div
              className={`p-2.5 sm:p-3 rounded-lg border flex items-start gap-2.5 ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800/80'
                  : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span
                  className={`font-semibold block truncate ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  CBOT &amp; AgMarket
                </span>
                <span className="text-slate-500 font-mono text-[10px] block truncate">Feed &amp; Forage Index</span>
                <span className="text-emerald-600 font-mono text-[10px] block mt-0.5">Status: Connected</span>
              </div>
            </div>

            <div
              className={`p-2.5 sm:p-3 rounded-lg border flex items-start gap-2.5 sm:col-span-2 md:col-span-1 ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800/80'
                  : 'bg-white border-slate-200 shadow-xs'
              }`}
            >
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <span
                  className={`font-semibold block truncate ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  AirCarbon Exchange (ACX)
                </span>
                <span className="text-slate-500 font-mono text-[10px] block truncate">Dubai Carbon Desk</span>
                <span className="text-emerald-600 font-mono text-[10px] block mt-0.5">Status: Ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
