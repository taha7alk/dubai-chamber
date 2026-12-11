import React, { useState } from 'react';
import { Layers, MapPin, Eye, Compass, Sun, Droplets, ShieldCheck, Thermometer } from 'lucide-react';
import { FarmZone, SatelliteTelemetry } from '../types';
import { useTheme } from '../context/ThemeContext';

interface InteractiveGeospatialMapProps {
  zones: FarmZone[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
  satelliteData: Record<string, SatelliteTelemetry>;
  onOpenSatelliteModal: (telemetry: SatelliteTelemetry) => void;
}

export const InteractiveGeospatialMap: React.FC<InteractiveGeospatialMapProps> = ({
  zones,
  selectedZoneId,
  onSelectZone,
  satelliteData,
  onOpenSatelliteModal,
}) => {
  const { theme } = useTheme();
  const [mapLayer, setMapLayer] = useState<'rgb' | 'ndvi' | 'thermal'>('rgb');

  const currentZone = zones.find((z) => z.id === selectedZoneId) || zones[0];
  const currentSatellite = satelliteData[currentZone.id];

  // Coordinates mapping for visualization positions on canvas map
  const zoneMapPositions: Record<string, { top: string; left: string; label: string; coords: string }> = {
    'zone-imp-4': { top: '38%', left: '32%', label: 'Imperial Valley (CA)', coords: '32.9787° N, 115.5303° W' },
    'zone-mex-2': { top: '56%', left: '44%', label: 'Mexicali Valley', coords: '32.6245° N, 115.4523° W' },
    'zone-son-1': { top: '72%', left: '68%', label: 'Sonora Collective', coords: '31.3260° N, 110.9472° W' },
  };

  return (
    <div
      className={`rounded-2xl overflow-hidden border transition-colors shadow-lg flex flex-col ${
        theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}
    >
      {/* Map Control Bar */}
      <div
        className={`px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2 ${
          theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-emerald-500 shrink-0" />
          <span
            className={`text-xs sm:text-sm font-bold truncate ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            Interactive GIS Satellite &amp; Thermal Map
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Copernicus Sentinel-2 L2A
          </span>
        </div>

        {/* Map Layer Switcher */}
        <div
          className={`flex items-center gap-1 p-1 rounded-lg border text-xs ${
            theme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            onClick={() => setMapLayer('rgb')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-all cursor-pointer ${
              mapLayer === 'rgb'
                ? theme === 'dark'
                  ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40'
                  : 'bg-white text-emerald-800 font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            True Color
          </button>
          <button
            onClick={() => setMapLayer('ndvi')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-all cursor-pointer ${
              mapLayer === 'ndvi'
                ? theme === 'dark'
                  ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                  : 'bg-white text-cyan-800 font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            NDVI Vegetation
          </button>
          <button
            onClick={() => setMapLayer('thermal')}
            className={`px-2.5 py-1 rounded text-[11px] font-medium transition-all cursor-pointer ${
              mapLayer === 'thermal'
                ? theme === 'dark'
                  ? 'bg-rose-500/20 text-rose-300 font-bold border border-rose-500/40'
                  : 'bg-white text-rose-800 font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Surface Temp Heatmap
          </button>
        </div>
      </div>

      {/* Map Canvas Frame */}
      <div className="relative w-full h-72 sm:h-96 bg-slate-950 overflow-hidden select-none">
        {/* Base Map Satellite Image with filter based on mapLayer */}
        <img
          src="/src/assets/images/satellite_crop_irrigation_1793047865017.jpg"
          alt="GIS Map Canvas"
          className={`w-full h-full object-cover transition-all duration-500 ${
            mapLayer === 'ndvi'
              ? 'hue-rotate-90 saturate-200 contrast-125'
              : mapLayer === 'thermal'
              ? 'hue-rotate-180 saturate-200 brightness-110'
              : 'brightness-95 contrast-105'
          }`}
          referrerPolicy="no-referrer"
        />

        {/* Tactical Grid & Vignette Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(2,6,23,0.75)_100%)] pointer-events-none" />
        <div className="absolute inset-0 bg-grid-white/[0.03] pointer-events-none" />

        {/* Legend Box */}
        <div className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md border border-slate-800 p-2.5 rounded-xl text-[10px] font-mono text-slate-300 space-y-1 z-10 shadow-lg">
          <div className="flex items-center gap-1.5 font-bold text-slate-100 border-b border-slate-800 pb-1 mb-1">
            <Layers className="w-3 h-3 text-cyan-400" />
            <span>Layer: {mapLayer.toUpperCase()}</span>
          </div>
          {mapLayer === 'rgb' && <div className="text-emerald-400">● B4 Red / B3 Green / B2 Blue</div>}
          {mapLayer === 'ndvi' && <div className="text-cyan-300">● B8 Near-IR (High Biomass Vegetation)</div>}
          {mapLayer === 'thermal' && <div className="text-rose-400">● B11 Thermal SWIR Canopy Heat Deficit</div>}
          <div className="text-slate-400">Resolution: 10m Ground Pixel</div>
        </div>

        {/* Interactive Zone Hotspots / Markers */}
        {zones.map((zone) => {
          const isSelected = zone.id === selectedZoneId;
          const pos = zoneMapPositions[zone.id] || { top: '50%', left: '50%', label: zone.name, coords: '32° N, 115° W' };

          return (
            <div
              key={zone.id}
              onClick={() => onSelectZone(zone.id)}
              style={{ top: pos.top, left: pos.left }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group transition-all duration-300 ${
                isSelected ? 'scale-110' : 'opacity-85 hover:opacity-100 hover:scale-105'
              }`}
            >
              {/* Radar pulse ring for critical heatwave zone */}
              {zone.stressLevel === 'critical' && (
                <span className="absolute -inset-3 rounded-full bg-rose-500/40 animate-ping pointer-events-none" />
              )}

              {/* Pin marker button */}
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full shadow-2xl border backdrop-blur-md transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-slate-950 font-bold border-white ring-4 ring-emerald-500/30'
                    : zone.stressLevel === 'critical'
                    ? 'bg-rose-950/90 text-rose-300 border-rose-500/80 hover:border-rose-400'
                    : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-emerald-500'
                }`}
              >
                <MapPin
                  className={`w-3.5 h-3.5 ${
                    isSelected
                      ? 'text-slate-950 fill-slate-950'
                      : zone.stressLevel === 'critical'
                      ? 'text-rose-400 animate-bounce'
                      : 'text-emerald-400'
                  }`}
                />
                <span className="text-[11px] font-mono whitespace-nowrap">{zone.name}</span>
                {zone.stressLevel === 'critical' && (
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                )}
              </div>

              {/* Hover Tooltip Popup */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:flex flex-col bg-slate-950/95 border border-slate-700 p-2.5 rounded-xl shadow-2xl text-[10px] font-mono text-slate-200 min-w-[180px] pointer-events-none z-30 backdrop-blur-md">
                <span className="font-bold text-emerald-400">{zone.name}</span>
                <span className="text-slate-400 text-[9px]">{pos.coords}</span>
                <div className="mt-1 pt-1 border-t border-slate-800 space-y-0.5">
                  <div className="flex justify-between">
                    <span>Temp:</span>
                    <span className="text-rose-400 font-semibold">{zone.avgTempC}°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Moisture:</span>
                    <span className="text-cyan-400 font-semibold">{zone.soilMoisturePct}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Evaporation:</span>
                    <span className="text-amber-400 font-semibold">{zone.et0MmDay} mm/d</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Selected Zone Bottom Summary Drawer */}
        <div className="absolute bottom-3 left-3 right-3 bg-slate-950/90 backdrop-blur-md border border-slate-800 p-3 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs z-10 shadow-2xl">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
              <Sun className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-white truncate">{currentZone.name}</h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                  {currentZone.cropType}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono truncate">
                {currentZone.location} · {currentZone.acreage} Acres · {currentZone.irrigationType.replace('_', ' ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-slate-400 block font-mono">Thermal Surface</span>
              <span className="text-sm font-bold text-rose-400 font-mono">
                {currentSatellite?.thermalSurfaceTempC || currentZone.avgTempC}°C
              </span>
            </div>
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-slate-400 block font-mono">NDVI Vegetation</span>
              <span className="text-sm font-bold text-cyan-400 font-mono">
                {currentSatellite?.ndviIndex || 0.64}
              </span>
            </div>
            <button
              onClick={() => currentSatellite && onOpenSatelliteModal(currentSatellite)}
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Inspect Pass</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
