import React, { useState } from 'react';
import { Play, Sparkles, X, Zap } from 'lucide-react';
import { SCENARIO_LIBRARY, ScenarioDefinition } from '../lib/agribusinessData';
import { useTheme } from '../context/ThemeContext';

interface ScenarioLauncherModalProps {
  onClose: () => void;
  onLaunchScenario: (scenario: ScenarioDefinition, customPrompt?: string) => void;
  isLiveGemini: boolean;
}

export const ScenarioLauncherModal: React.FC<ScenarioLauncherModalProps> = ({
  onClose,
  onLaunchScenario,
  isLiveGemini,
}) => {
  const { theme } = useTheme();
  const [selectedScenario, setSelectedScenario] = useState<string>(SCENARIO_LIBRARY[0].id);
  const [customPrompt, setCustomPrompt] = useState<string>('');

  const handleLaunch = () => {
    const sc = SCENARIO_LIBRARY.find((s) => s.id === selectedScenario) || SCENARIO_LIBRARY[0];
    onLaunchScenario(sc, customPrompt.trim() || undefined);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto">
      <div
        className={`rounded-2xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border my-auto ${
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
                  ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400'
                  : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="min-w-0">
              <h3
                className={`text-xs sm:text-sm font-bold truncate ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                Launch Simulation Trigger
              </h3>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-mono truncate">
                Physical/market trigger for the ReAct agent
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
          <div className="space-y-2">
            <span
              className={`text-xs font-semibold block ${
                theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              Preset Scenarios (Dubai Summit Showcase):
            </span>
            {SCENARIO_LIBRARY.map((sc) => {
              const isSelected = sc.id === selectedScenario;
              return (
                <div
                  key={sc.id}
                  onClick={() => setSelectedScenario(sc.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? theme === 'dark'
                        ? 'bg-slate-800/90 border-emerald-500/60 ring-1 ring-emerald-500/40'
                        : 'bg-emerald-50/50 border-emerald-400 ring-1 ring-emerald-300 shadow-xs'
                      : theme === 'dark'
                      ? 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <span
                      className={`text-xs font-bold ${
                        theme === 'dark' ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {sc.name}
                    </span>
                    <span
                      className={`text-[9px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded border shrink-0 ${
                        theme === 'dark'
                          ? 'text-emerald-400 bg-emerald-950 border-emerald-800'
                          : 'text-emerald-800 bg-emerald-100 border-emerald-300'
                      }`}
                    >
                      {sc.badge}
                    </span>
                  </div>
                  <p
                    className={`text-[10px] sm:text-[11px] leading-relaxed font-sans ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {sc.subtitle}
                  </p>
                  <div className="mt-1.5 text-[9px] sm:text-[10px] font-mono text-slate-500 truncate">
                    Trigger: {sc.triggerEvent}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Custom Trigger Input */}
          <div
            className={`pt-2 border-t space-y-1.5 ${
              theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <label
                className={`text-xs font-semibold ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                Custom Trigger Injection:
              </label>
              {isLiveGemini && (
                <span
                  className={`text-[10px] font-mono flex items-center gap-1 shrink-0 ${
                    theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'
                  }`}
                >
                  <Zap className="w-3 h-3" /> Live Gemini
                </span>
              )}
            </div>
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g. 46°C heatwave in Imperial Valley, ET₀ spiked to 10.5 mm/day, alternative suppliers required..."
              rows={3}
              className={`w-full rounded-lg p-2.5 text-xs focus:outline-none focus:border-emerald-500 font-mono border ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-600'
                  : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>
        </div>

        {/* Footer */}
        <div
          className={`px-4 sm:px-6 py-3 sm:py-3.5 border-t flex items-center justify-between gap-2 ${
            theme === 'dark'
              ? 'border-slate-800 bg-slate-950/60'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <button
            onClick={onClose}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs cursor-pointer ${
              theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleLaunch}
            className={`px-4 sm:px-5 py-1.5 sm:py-2 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer ${
              theme === 'dark'
                ? 'text-slate-950 bg-emerald-400 hover:bg-emerald-300'
                : 'text-white bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>Launch Simulation</span>
          </button>
        </div>
      </div>
    </div>
  );
};
