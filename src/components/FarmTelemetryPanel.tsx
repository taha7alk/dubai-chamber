import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Compass,
  Droplets,
  Eye,
  Radio,
  Sun,
  Thermometer,
  Zap
} from 'lucide-react';
import { FarmZone, SatelliteTelemetry } from '../types';
import { useTheme } from '../context/ThemeContext';

interface FarmTelemetryPanelProps {
  zones: FarmZone[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
  satelliteData: Record<string, SatelliteTelemetry>;
  onOpenSatelliteModal: (telemetry: SatelliteTelemetry) => void;
}

export const FarmTelemetryPanel: React.FC<FarmTelemetryPanelProps> = ({
  zones,
  selectedZoneId,
  onSelectZone,
  satelliteData,
  onOpenSatelliteModal,
}) => {
  const { theme } = useTheme();
  const currentZone = zones.find((z) => z.id === selectedZoneId) || zones[0];
  const currentSatellite = satelliteData[currentZone.id];
  const [activeTab, setActiveTab] = useState<'sensors' | 'satellite' | 'infrastructure'>('sensors');

  const quotaPercent = Math.min(100, Math.round((currentZone.waterUsedCurrentM3 / currentZone.waterQuotaM3) * 100));

  return (
    <div
      className={`rounded-xl overflow-hidden flex flex-col h-full border transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-slate-900 border-slate-800 shadow-xl'
          : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      {/* Top Bar */}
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
                ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400'
                : 'bg-cyan-50 border border-cyan-200 text-cyan-700'
            }`}
          >
            <Radio className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="min-w-0">
            <h2
              className={`text-xs sm:text-sm font-semibold truncate ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Farm Input &amp; IoT Network
            </h2>
            <p className="text-[10px] sm:text-[11px] text-slate-500 truncate hidden xs:block">
              Hydrological telemetry &amp; Earth observation stream
            </p>
          </div>
        </div>

        {/* Tab switcher */}
        <div
          className={`flex items-center gap-0.5 sm:gap-1 p-0.5 sm:p-1 rounded-lg border text-xs shrink-0 ${
            theme === 'dark'
              ? 'bg-slate-950 border-slate-800'
              : 'bg-slate-100 border-slate-200'
          }`}
        >
          {(['sensors', 'satellite', 'infrastructure'] as const).map((tabKey) => {
            const labels = {
              sensors: 'Telemetry',
              satellite: 'Satellite',
              infrastructure: 'Hardware',
            };
            const isSelected = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`px-2 sm:px-3 py-1 rounded-md text-[11px] sm:text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? theme === 'dark'
                      ? 'bg-slate-800 text-white font-medium'
                      : 'bg-white text-slate-900 font-semibold shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {labels[tabKey]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Zone Selector Strip (Touch-scrollable) */}
      <div
        className={`px-3 sm:px-5 py-2 border-b flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar ${
          theme === 'dark'
            ? 'bg-slate-950/60 border-slate-800'
            : 'bg-slate-100/50 border-slate-200'
        }`}
      >
        <span className="text-[11px] sm:text-xs text-slate-500 shrink-0">Zone:</span>
        {zones.map((zone) => {
          const isSelected = zone.id === currentZone.id;
          return (
            <button
              key={zone.id}
              onClick={() => onSelectZone(zone.id)}
              className={`px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-medium rounded-lg transition-all shrink-0 flex items-center gap-1.5 border cursor-pointer ${
                isSelected
                  ? theme === 'dark'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                    : 'bg-white text-emerald-800 border-emerald-400 font-semibold shadow-xs'
                  : theme === 'dark'
                  ? 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border-transparent'
                  : 'bg-transparent text-slate-600 hover:bg-white hover:text-slate-900 border-transparent'
              }`}
            >
              <span className="truncate max-w-[130px] sm:max-w-none">{zone.name}</span>
              {zone.stressLevel === 'critical' && (
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" title="Critical Heatwave" />
              )}
              {zone.stressLevel === 'nominal' && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" title="Nominal / Surplus Savings" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-3.5 sm:p-5 overflow-y-auto space-y-4">
        {activeTab === 'sensors' && (
          <div className="space-y-3.5">
            {/* Zone Metadata header */}
            <div
              className={`flex flex-wrap items-center justify-between gap-2 p-2.5 sm:p-3 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="min-w-0">
                <h3
                  className={`text-xs sm:text-sm font-semibold truncate ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {currentZone.name}
                </h3>
                <p className="text-[11px] text-slate-500 font-mono mt-0.5 truncate">
                  {currentZone.location} · {currentZone.cropType} · {currentZone.acreage} Acres
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[11px] text-slate-500">Valve:</span>
                <span
                  className={`text-[10px] sm:text-xs font-mono font-semibold px-2 py-0.5 rounded border ${
                    theme === 'dark'
                      ? 'text-emerald-400 bg-emerald-950/50 border-emerald-800'
                      : 'text-emerald-800 bg-emerald-50 border-emerald-200'
                  }`}
                >
                  {currentZone.valveStatus.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Critical Alert Warning if applicable */}
            {currentZone.activeAlerts.length > 0 && (
              <div
                className={`p-2.5 sm:p-3 rounded-lg space-y-1 border ${
                  theme === 'dark'
                    ? 'bg-amber-950/30 border-amber-800/40'
                    : 'bg-amber-50 border-amber-200'
                }`}
              >
                {currentZone.activeAlerts.map((alert, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-1.5 sm:gap-2 text-[11px] sm:text-xs ${
                      theme === 'dark' ? 'text-amber-300' : 'text-amber-900'
                    }`}
                  >
                    <AlertTriangle
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        theme === 'dark' ? 'text-amber-400' : 'text-amber-600'
                      }`}
                    />
                    <span>{alert}</span>
                  </div>
                ))}
              </div>
            )}

            {/* 4 Sensor Grid Cards */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3">
              {/* Card 1: Soil Moisture */}
              <div
                className={`p-3 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-slate-950/70 border-slate-800'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Droplets className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`} />
                    Soil Moisture
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">Root Zone</span>
                </div>
                <div
                  className={`text-xl sm:text-2xl font-bold font-mono tabular-nums ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {currentZone.soilMoisturePct}%
                </div>
                <div
                  className={`w-full h-1.5 rounded-full mt-2 overflow-hidden ${
                    theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'
                  }`}
                >
                  <div
                    className={`h-full ${
                      currentZone.soilMoisturePct < 16
                        ? 'bg-red-500'
                        : currentZone.soilMoisturePct < 24
                        ? 'bg-amber-500'
                        : 'bg-cyan-500'
                    }`}
                    style={{ width: `${Math.min(100, currentZone.soilMoisturePct * 2.5)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-500 font-mono mt-1 block">
                  Target: 22% - 30% Volumetric
                </span>
              </div>

              {/* Card 2: Ambient Temp & ET0 */}
              <div
                className={`p-3 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-slate-950/70 border-slate-800'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Thermometer className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-rose-400' : 'text-rose-600'}`} />
                    Evaporation
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">ET₀ Rate</span>
                </div>
                <div
                  className={`text-xl sm:text-2xl font-bold font-mono tabular-nums ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {currentZone.et0MmDay}{' '}
                  <span className="text-xs font-normal text-slate-400">mm/d</span>
                </div>
                <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-slate-500 mt-2">
                  <span>{currentZone.avgTempC}°C</span>
                  <span className={currentZone.et0MmDay > 8 ? 'text-rose-600 font-semibold' : 'text-slate-500'}>
                    {currentZone.et0MmDay > 8 ? 'Heat Stress' : 'Nominal'}
                  </span>
                </div>
              </div>

              {/* Card 3: Water Quota Burn */}
              <div
                className={`p-3 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-slate-950/70 border-slate-800'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Activity className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
                    Water Quota
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">{quotaPercent}%</span>
                </div>
                <div
                  className={`text-lg sm:text-xl font-bold font-mono tabular-nums ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {(currentZone.waterUsedCurrentM3 / 1000).toFixed(0)}k /{' '}
                  {(currentZone.waterQuotaM3 / 1000).toFixed(0)}k m³
                </div>
                <div
                  className={`w-full h-1.5 rounded-full mt-2 overflow-hidden ${
                    theme === 'dark' ? 'bg-slate-800' : 'bg-slate-200'
                  }`}
                >
                  <div
                    className={`h-full ${
                      quotaPercent > 90
                        ? 'bg-red-500'
                        : quotaPercent > 70
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${quotaPercent}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-500 font-mono mt-1 block truncate">
                  Residual: {(currentZone.waterQuotaM3 - currentZone.waterUsedCurrentM3).toLocaleString()} m³
                </span>
              </div>

              {/* Card 4: Energy Mix (Solar vs Grid) */}
              <div
                className={`p-3 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-slate-950/70 border-slate-800'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Sun className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-amber-400' : 'text-amber-600'}`} />
                    Power Mix
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">Scope 2</span>
                </div>
                <div
                  className={`text-lg sm:text-xl font-bold font-mono tabular-nums ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {currentZone.solarPowerKwh > 0 ? (
                    <span className={theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'}>
                      {Math.round(
                        (currentZone.solarPowerKwh / (currentZone.solarPowerKwh + currentZone.gridPowerKwh)) * 100
                      )}% Solar
                    </span>
                  ) : (
                    <span className="text-red-500">100% Grid</span>
                  )}
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono text-slate-500 mt-2 flex justify-between">
                  <span>PV: {(currentZone.solarPowerKwh / 1000).toFixed(0)}k</span>
                  <span>Grid: {(currentZone.gridPowerKwh / 1000).toFixed(0)}k</span>
                </div>
              </div>
            </div>

            {/* 7-Day Water Ingestion Trend */}
            <div
              className={`p-3 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-500 mb-2">
                <span>7-Day Water Consumption (m³)</span>
                <span className="font-mono text-[10px] text-slate-400">IoT Flow Cluster</span>
              </div>
              <div className="flex items-end gap-1.5 sm:gap-2 h-14 sm:h-16 pt-2">
                {currentZone.historicalWeeklyWaterUsage.map((val, i) => {
                  const maxVal = Math.max(...currentZone.historicalWeeklyWaterUsage);
                  const heightPct = Math.round((val / maxVal) * 100);
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className={`w-full rounded-t transition-all ${
                          val > 70000
                            ? 'bg-red-500'
                            : theme === 'dark'
                            ? 'bg-cyan-500/60'
                            : 'bg-cyan-600'
                        }`}
                        style={{ height: `${heightPct}%` }}
                        title={`Day ${i + 1}: ${val.toLocaleString()} m³`}
                      />
                      <span className="text-[9px] font-mono text-slate-400">D{i + 1}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'satellite' && currentSatellite && (
          <div className="space-y-3.5">
            {/* Live Connection Banner */}
            <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-emerald-950/40 border border-emerald-800/50 text-[11px] font-mono text-emerald-300">
              <span className="flex items-center gap-1.5 truncate">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span>LIVE: {currentSatellite.source || 'Open-Meteo & Sentinel-2'}</span>
              </span>
              <span className="text-emerald-400 font-semibold shrink-0">10m Res</span>
            </div>

            {/* Multispectral Imagery container */}
            <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-slate-950 group">
              <img
                src="/src/assets/images/satellite_crop_irrigation_1793047865017.jpg"
                alt="Satellite Multispectral NDVI & Thermal Infrared Crop Scan"
                className="w-full h-40 sm:h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent pointer-events-none" />

              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-white block truncate">
                    {currentSatellite.constellation}
                  </span>
                  <p className="text-[10px] text-slate-300 font-mono truncate">
                    Pass: {currentSatellite.satellitePassTime} · {currentSatellite.resolutionMeters}m
                  </p>
                </div>
                <button
                  onClick={() => onOpenSatelliteModal(currentSatellite)}
                  className="px-2 sm:px-2.5 py-1 text-[11px] font-medium bg-slate-900/90 hover:bg-slate-800 text-white rounded border border-slate-700 backdrop-blur-sm flex items-center gap-1 transition-colors shrink-0 cursor-pointer"
                >
                  <Eye className="w-3 h-3 text-cyan-400" />
                  <span>Telemetry</span>
                </button>
              </div>
            </div>

            {/* Satellite metrics grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <div
                className={`p-2.5 sm:p-3 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-slate-950 border-slate-800'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className="text-[11px] text-slate-500">NDVI Vegetation</span>
                <div
                  className={`text-lg sm:text-xl font-bold font-mono mt-0.5 ${
                    theme === 'dark' ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {currentSatellite.ndviIndex}
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  Anomaly: {currentSatellite.anomalyScore > 0 ? '+' : ''}{currentSatellite.anomalyScore}%
                </span>
              </div>

              <div
                className={`p-2.5 sm:p-3 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-slate-950 border-slate-800'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className="text-[11px] text-slate-500">Surface Thermal</span>
                <div className="text-lg sm:text-xl font-bold font-mono text-rose-500 mt-0.5">
                  {currentSatellite.thermalSurfaceTempC}°C
                </div>
                <span className="text-[10px] font-mono text-rose-600">
                  Stress: {currentSatellite.droughtStressRating}
                </span>
              </div>
            </div>

            <div
              className={`p-2.5 sm:p-3 rounded-lg border text-xs leading-relaxed ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800 text-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <div
                className={`flex items-center gap-1.5 font-semibold mb-1 ${
                  theme === 'dark' ? 'text-slate-200' : 'text-slate-900'
                }`}
              >
                <Compass className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Remote Sensing Analysis</span>
              </div>
              Multispectral imagery confirms surface thermal stress anomalies on Block 4. High canopy temperature indicates accelerated stomatal closure and severe soil moisture deficit.
            </div>
          </div>
        )}

        {activeTab === 'infrastructure' && (
          <div className="space-y-3.5">
            <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
              <img
                src="/src/assets/images/smart_drip_irrigation_1793047877095.jpg"
                alt="Solar Powered Smart Drip Irrigation & IoT Telemetry Actuators"
                className="w-full h-40 sm:h-48 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-2.5 left-2.5">
                <span className="text-xs font-semibold text-white">
                  Solar Drip Infrastructure
                </span>
                <p className="text-[10px] text-slate-300 font-mono">
                  Autonomous variable frequency solar pump + manifold
                </p>
              </div>
            </div>

            <div
              className={`p-3 rounded-lg border space-y-2 text-xs ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div
                className={`flex items-center justify-between ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Zap className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-amber-400' : 'text-amber-600'}`} />
                  Pump Power Automation
                </span>
                <span className="font-mono text-emerald-600 font-semibold">100% Solar Self-Sufficiency</span>
              </div>
              <div
                className={`flex items-center justify-between ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Droplets className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`} />
                  Drip Delivery Efficiency
                </span>
                <span className="font-mono text-cyan-600 font-semibold">94.2% (vs 58% Flood)</span>
              </div>
              <div
                className={`flex items-center justify-between ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Radio className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
                  LoRaWAN Mesh Status
                </span>
                <span className="font-mono text-emerald-600 font-semibold">16 / 16 Nodes Synchronized</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
