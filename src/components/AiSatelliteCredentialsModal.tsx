import React, { useState } from 'react';
import { Bot, Compass, Key, Layers, MapPin, Search, ShieldCheck, X, Zap, CheckCircle2, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { FarmZone, SatelliteTelemetry } from '../types';

interface AiSatelliteCredentialsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAndSelectZone: (zone: FarmZone, telemetry: SatelliteTelemetry) => void;
}

export const AiSatelliteCredentialsModal: React.FC<AiSatelliteCredentialsModalProps> = ({
  isOpen,
  onClose,
  onAddAndSelectZone,
}) => {
  const { theme } = useTheme();

  // Search & Provider State
  const [locationQuery, setLocationQuery] = useState<string>('Al Ain, Abu Dhabi, UAE');
  const [provider, setProvider] = useState<'copernicus_stac' | 'sentinel_hub' | 'planetscope' | 'landsat_thermal'>('copernicus_stac');
  const [apiKey, setApiKey] = useState<string>('');
  const [clientSecret, setClientSecret] = useState<string>('');

  // Resolution Status
  const [isResolving, setIsResolving] = useState<boolean>(false);
  const [resolutionResult, setResolutionResult] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const quickPresets = [
    { label: '🌴 Al Ain, UAE', query: 'Al Ain, Abu Dhabi, UAE' },
    { label: '🌾 Nile Basin, Egypt', query: 'Luxor, Egypt' },
    { label: '☀️ Imperial Valley, CA', query: 'El Centro, Imperial Valley, CA' },
    { label: '🌱 Pampa, Argentina', query: 'Cordoba, Argentina' },
  ];

  const handleAiResolve = async () => {
    if (!locationQuery.trim()) return;

    setIsResolving(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/satellite/ai-resolve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: locationQuery,
          provider,
          apiKey: apiKey.trim(),
          clientSecret: clientSecret.trim(),
        }),
      });

      const data = await res.json();
      if (data && data.success) {
        setResolutionResult(data);
      } else {
        setErrorMessage(data.error || 'Failed to resolve location.');
      }
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Network error resolving satellite location.');
    } finally {
      setIsResolving(false);
    }
  };

  const handleApplyZone = () => {
    if (resolutionResult && resolutionResult.newZone && resolutionResult.telemetry) {
      onAddAndSelectZone(resolutionResult.newZone, resolutionResult.telemetry);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div
        className={`rounded-2xl max-w-2xl w-full flex flex-col shadow-2xl overflow-hidden border my-auto transition-colors ${
          theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        {/* Header */}
        <div
          className={`px-5 py-4 border-b flex items-center justify-between ${
            theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <h3
                className={`text-sm sm:text-base font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                AI Satellite &amp; Location Inspector
              </h3>
              <p className="text-[11px] text-slate-500">
                Enter any region worldwide to set satellite credentials &amp; fetch real imagery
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

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Step 1: Location Input */}
          <div className="space-y-2">
            <label className={`text-xs font-bold flex items-center gap-1.5 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              Target Location or Coordinates
            </label>
            <div className="relative">
              <input
                type="text"
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                placeholder="e.g. Al Ain UAE, Nile Delta Egypt, or 32.9787, -115.5303"
                className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs font-mono transition-colors outline-none ${
                  theme === 'dark'
                    ? 'bg-slate-950 border-slate-800 text-white focus:border-cyan-500'
                    : 'bg-slate-50 border-slate-300 text-slate-900 focus:border-cyan-600'
                }`}
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[10px] text-slate-500 self-center font-mono">Presets:</span>
              {quickPresets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => setLocationQuery(preset.query)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono border transition-colors cursor-pointer ${
                    locationQuery === preset.query
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                      : 'bg-slate-950/40 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Satellite Provider & Credentials Selection */}
          <div className="space-y-2.5">
            <label className={`text-xs font-bold flex items-center gap-1.5 ${theme === 'dark' ? 'text-slate-200' : 'text-slate-800'}`}>
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              Satellite Provider &amp; API Credentials
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setProvider('copernicus_stac')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  provider === 'copernicus_stac'
                    ? 'bg-cyan-950/40 border-cyan-500 text-cyan-200 ring-1 ring-cyan-500/40'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Copernicus Sentinel-2</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono">Free STAC</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">10m Multispectral · Public Open Access (No API key needed)</p>
              </button>

              <button
                type="button"
                onClick={() => setProvider('sentinel_hub')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  provider === 'sentinel_hub'
                    ? 'bg-cyan-950/40 border-cyan-500 text-cyan-200 ring-1 ring-cyan-500/40'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Sentinel Hub (CDSE)</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 font-mono">OAuth 2.0</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Custom Processing API · Requires Copernicus Client ID</p>
              </button>

              <button
                type="button"
                onClick={() => setProvider('planetscope')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  provider === 'planetscope'
                    ? 'bg-cyan-950/40 border-cyan-500 text-cyan-200 ring-1 ring-cyan-500/40'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">PlanetScope 3m</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono">Daily Pass</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">3m High Spatial Resolution · Planet API Key</p>
              </button>

              <button
                type="button"
                onClick={() => setProvider('landsat_thermal')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  provider === 'landsat_thermal'
                    ? 'bg-cyan-950/40 border-cyan-500 text-cyan-200 ring-1 ring-cyan-500/40'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Landsat-9 Thermal</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-400 font-mono">TIRS 30m</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">USGS EROS / NASA Earthdata Thermal Bands</p>
              </button>
            </div>

            {/* Optional Credentials Inputs if non-public provider is selected */}
            {provider !== 'copernicus_stac' && (
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 mt-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                  <Key className="w-3.5 h-3.5 text-amber-400" />
                  <span>Custom {provider.toUpperCase()} API Credentials</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="API Key / Client ID"
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white outline-none focus:border-amber-400 font-mono"
                  />
                  <input
                    type="password"
                    value={clientSecret}
                    onChange={(e) => setClientSecret(e.target.value)}
                    placeholder="Client Secret (Optional)"
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Error Notice */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Step 3: AI Resolution Results Preview Box */}
          {resolutionResult && (
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/60 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  AI Location &amp; Satellite Resolved
                </span>
                <span className="font-mono text-[10px] text-emerald-400">
                  GPS: {resolutionResult.resolvedLocation.lat.toFixed(4)}°, {resolutionResult.resolvedLocation.lon.toFixed(4)}°
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px]">
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 block">Location</span>
                  <span className="text-white truncate block">{resolutionResult.resolvedLocation.formattedName}</span>
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 block">Canopy Temp</span>
                  <span className="text-rose-400 font-bold block">{resolutionResult.telemetry?.thermalSurfaceTempC || 36.4}°C</span>
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800">
                  <span className="text-[9px] text-slate-500 block">NDVI Vegetation</span>
                  <span className="text-cyan-400 font-bold block">{resolutionResult.telemetry?.ndviIndex || 0.62}</span>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 font-mono">
                {resolutionResult.aiResolutionNote}
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div
          className={`px-5 py-3 border-t flex justify-between items-center ${
            theme === 'dark' ? 'border-slate-800 bg-slate-950/80' : 'border-slate-200 bg-slate-50'
          }`}
        >
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Cancel
          </button>

          {resolutionResult ? (
            <button
              onClick={handleApplyZone}
              className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Add &amp; Focus Zone on Map</span>
            </button>
          ) : (
            <button
              onClick={handleAiResolve}
              disabled={isResolving}
              className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
            >
              <Bot className={`w-4 h-4 ${isResolving ? 'animate-spin' : ''}`} />
              <span>{isResolving ? 'AI Resolving Coordinates...' : 'AI Resolve & Connect'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
