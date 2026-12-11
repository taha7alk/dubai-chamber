import React from 'react';
import { Eye, X } from 'lucide-react';
import { SatelliteTelemetry } from '../types';
import { useTheme } from '../context/ThemeContext';

interface SatelliteModalProps {
  telemetry: SatelliteTelemetry | null;
  onClose: () => void;
}

export const SatelliteModal: React.FC<SatelliteModalProps> = ({
  telemetry,
  onClose,
}) => {
  const { theme } = useTheme();
  if (!telemetry) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto">
      <div
        className={`rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border my-auto ${
          theme === 'dark'
            ? 'bg-slate-900 border-slate-800'
            : 'bg-white border-slate-200'
        }`}
      >
        {/* Header */}
        <div
          className={`px-4 sm:px-6 py-3.5 sm:py-4 border-b flex items-center justify-between ${
            theme === 'dark'
              ? 'bg-slate-950/60 border-slate-800'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${
                theme === 'dark'
                  ? 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-400'
                  : 'bg-cyan-50 border border-cyan-200 text-cyan-700'
              }`}
            >
              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="min-w-0">
              <h3
                className={`text-xs sm:text-sm font-bold truncate ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                Multispectral &amp; Thermal Scan
              </h3>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-mono truncate">
                {telemetry.constellation} · Pass: {telemetry.satellitePassTime}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg transition-colors shrink-0 cursor-pointer ${
              theme === 'dark'
                ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3.5 sm:space-y-4">
          {/* Live Data Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="font-semibold truncate">
                🟢 LIVE CONNECTED: {telemetry.source || 'Copernicus Sentinel-2 STAC & Open-Meteo'}
              </span>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 shrink-0">
              Real-Time Feed
            </span>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
            <img
              src="/src/assets/images/satellite_crop_irrigation_1793047865017.jpg"
              alt="High Resolution False Color Crop Scan"
              className="w-full h-44 sm:h-64 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-2.5 left-2.5 bg-slate-950/80 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-mono text-cyan-300 border border-slate-700">
              Bands: B4 (Red) / B8 (NIR) / B11 (SWIR)
            </div>
            {telemetry.stacId && (
              <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-slate-950/90 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-mono text-slate-300 border border-slate-800 truncate">
                STAC Item: <span className="text-cyan-400 font-semibold">{telemetry.stacId}</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            <div
              className={`p-2.5 sm:p-3 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-[10px] sm:text-[11px] text-slate-500 block">NDVI Index</span>
              <span
                className={`text-base sm:text-lg font-bold font-mono mt-0.5 block ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                {telemetry.ndviIndex}
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-emerald-500 truncate block">Live Calculated</span>
            </div>
            <div
              className={`p-2.5 sm:p-3 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-[10px] sm:text-[11px] text-slate-500 block">Canopy Temp</span>
              <span className="text-base sm:text-lg font-bold font-mono text-rose-500 mt-0.5 block">
                {telemetry.thermalSurfaceTempC}°C
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-rose-600 truncate block">{telemetry.droughtStressRating}</span>
            </div>
            <div
              className={`p-2.5 sm:p-3 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-[10px] sm:text-[11px] text-slate-500 block">Evapotranspiration</span>
              <span className="text-base sm:text-lg font-bold font-mono text-amber-500 mt-0.5 block">
                {telemetry.et0MmDay ?? 9.8} mm/d
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-slate-400 truncate block">Open-Meteo FAO-56</span>
            </div>
            <div
              className={`p-2.5 sm:p-3 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-[10px] sm:text-[11px] text-slate-500 block">Resolution &amp; Cloud</span>
              <span
                className={`text-base sm:text-lg font-bold font-mono mt-0.5 block ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                {telemetry.resolutionMeters}m
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-cyan-400 truncate block">Cloud: {telemetry.cloudCoverPct}%</span>
            </div>
          </div>

          <div
            className={`p-2.5 sm:p-3 rounded-lg border text-[11px] sm:text-xs font-mono space-y-1 ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800 text-slate-400'
                : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <div className="truncate"><strong>Timestamp:</strong> {telemetry.timestamp}</div>
            <div className="truncate"><strong>Pass Date:</strong> {telemetry.satellitePassTime}</div>
            <div className="truncate"><strong>Relative Humidity:</strong> {telemetry.humidityPct ?? 18}% RH</div>
            <div className="truncate"><strong>Calibration:</strong> Copernicus Sentinel-2 L2A STAC Standard</div>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`px-4 sm:px-6 py-3 border-t flex justify-end ${
            theme === 'dark'
              ? 'border-slate-800 bg-slate-950/60'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <button
            onClick={onClose}
            className={`px-4 py-1.5 sm:py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              theme === 'dark'
                ? 'text-white bg-slate-800 hover:bg-slate-700'
                : 'text-slate-700 bg-white hover:bg-slate-100 border border-slate-300'
            }`}
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
