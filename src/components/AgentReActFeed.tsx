import React, { useState } from 'react';
import {
  Brain,
  ChevronDown,
  ChevronRight,
  Clock,
  Code,
  CheckCircle2,
  AlertCircle,
  FileText,
  Search,
  Zap,
  Play,
  Pause,
  SkipForward
} from 'lucide-react';
import { ReActStep, StepType } from '../types';
import { useTheme } from '../context/ThemeContext';

interface AgentReActFeedProps {
  steps: ReActStep[];
  currentStepIndex: number;
  isRunning: boolean;
  onNextStep: () => void;
  onRunAll: () => void;
  onPause: () => void;
  onSelectStep?: (index: number) => void;
  triggerEventText: string;
}

export const AgentReActFeed: React.FC<AgentReActFeedProps> = ({
  steps,
  currentStepIndex,
  isRunning,
  onNextStep,
  onRunAll,
  onPause,
  triggerEventText,
}) => {
  const { theme } = useTheme();
  const [expandedPayloads, setExpandedPayloads] = useState<Record<string, boolean>>({});

  const togglePayload = (id: string) => {
    setExpandedPayloads((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getStepBadge = (type: StepType) => {
    switch (type) {
      case 'thought':
        return (
          <span
            className={`flex items-center gap-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
              theme === 'dark'
                ? 'text-purple-300 bg-purple-950/60 border-purple-800/60'
                : 'text-purple-800 bg-purple-50 border-purple-200'
            }`}
          >
            <Brain className="w-3 h-3 text-purple-500 shrink-0" />
            Thought
          </span>
        );
      case 'action':
        return (
          <span
            className={`flex items-center gap-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
              theme === 'dark'
                ? 'text-blue-300 bg-blue-950/60 border-blue-800/60'
                : 'text-blue-800 bg-blue-50 border-blue-200'
            }`}
          >
            <Zap className="w-3 h-3 text-blue-500 shrink-0" />
            Action
          </span>
        );
      case 'observation':
        return (
          <span
            className={`flex items-center gap-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
              theme === 'dark'
                ? 'text-cyan-300 bg-cyan-950/60 border-cyan-800/60'
                : 'text-cyan-800 bg-cyan-50 border-cyan-200'
            }`}
          >
            <Search className="w-3 h-3 text-cyan-500 shrink-0" />
            Observation
          </span>
        );
      case 'synthesis':
        return (
          <span
            className={`flex items-center gap-1 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
              theme === 'dark'
                ? 'text-emerald-300 bg-emerald-950/60 border-emerald-800/60'
                : 'text-emerald-800 bg-emerald-50 border-emerald-200'
            }`}
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
            Synthesis
          </span>
        );
    }
  };

  return (
    <div
      className={`rounded-xl overflow-hidden flex flex-col h-full border transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-slate-900 border-slate-800 shadow-xl'
          : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      {/* Header bar with controls */}
      <div
        className={`px-3.5 sm:px-5 py-3 sm:py-3.5 border-b flex flex-wrap items-center justify-between gap-3 transition-colors ${
          theme === 'dark'
            ? 'bg-slate-900/90 border-slate-800'
            : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${
              theme === 'dark'
                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
            }`}
          >
            <Brain className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2
                className={`text-xs sm:text-sm font-semibold truncate ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                ReAct Execution Engine
              </h2>
              <span className="text-[11px] font-mono text-slate-500 shrink-0">
                {Math.min(currentStepIndex + 1, steps.length)}/{steps.length}
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-500 truncate hidden xs:block">
              Autonomous reasoning cycle linking IoT to procurement
            </p>
          </div>
        </div>

        {/* Step controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {isRunning ? (
            <button
              onClick={onPause}
              className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                theme === 'dark'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                  : 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
              }`}
            >
              <Pause className="w-3.5 h-3.5" />
              <span>Pause</span>
            </button>
          ) : (
            <button
              onClick={onRunAll}
              disabled={currentStepIndex >= steps.length - 1}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-40 disabled:cursor-not-allowed rounded-lg shadow-xs transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Auto</span>
            </button>
          )}

          <button
            onClick={onNextStep}
            disabled={isRunning || currentStepIndex >= steps.length - 1}
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-medium disabled:opacity-40 disabled:cursor-not-allowed rounded-lg border transition-colors ${
              theme === 'dark'
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-300'
            }`}
          >
            <SkipForward className="w-3.5 h-3.5" />
            <span>Step</span>
          </button>
        </div>
      </div>

      {/* Trigger alert summary strip */}
      <div
        className={`px-3.5 sm:px-5 py-2 sm:py-2.5 border-b flex items-start gap-2 transition-colors ${
          theme === 'dark'
            ? 'bg-amber-950/20 border-amber-900/30'
            : 'bg-amber-50 border-amber-200'
        }`}
      >
        <AlertCircle
          className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 mt-0.5 ${
            theme === 'dark' ? 'text-amber-400' : 'text-amber-600'
          }`}
        />
        <div
          className={`text-[11px] sm:text-xs leading-snug ${
            theme === 'dark' ? 'text-amber-200' : 'text-amber-900'
          }`}
        >
          <span
            className={`font-semibold ${
              theme === 'dark' ? 'text-amber-300' : 'text-amber-950'
            }`}
          >
            Perception Trigger:{' '}
          </span>
          <span>{triggerEventText}</span>
        </div>
      </div>

      {/* Timeline Steps Feed */}
      <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-3 sm:space-y-4 max-h-[500px] sm:max-h-[640px]">
        {steps.map((step, index) => {
          const isVisible = index <= currentStepIndex;
          const isCurrent = index === currentStepIndex;
          const isExpanded = expandedPayloads[step.id] || isCurrent;

          if (!isVisible) return null;

          return (
            <div
              key={step.id}
              className={`p-3 sm:p-4 rounded-xl border transition-all ${
                isCurrent
                  ? theme === 'dark'
                    ? 'bg-slate-800/80 border-emerald-500/60 shadow-lg ring-1 ring-emerald-500/30'
                    : 'bg-emerald-50/40 border-emerald-400 shadow-sm ring-1 ring-emerald-300/40'
                  : theme === 'dark'
                  ? 'bg-slate-950/50 border-slate-800/80 hover:border-slate-700'
                  : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Step top line */}
              <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-2">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className="text-[10px] sm:text-xs font-mono text-slate-400 shrink-0">#{index + 1}</span>
                  {getStepBadge(step.type)}
                  <h3
                    className={`text-xs font-semibold ${
                      theme === 'dark' ? 'text-slate-100' : 'text-slate-900'
                    }`}
                  >
                    {step.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono text-slate-500 ml-auto shrink-0">
                  {step.executionTimeMs && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {step.executionTimeMs}ms
                    </span>
                  )}
                  {step.rawPayload && (
                    <button
                      onClick={() => togglePayload(step.id)}
                      className="flex items-center gap-1 text-slate-500 hover:text-emerald-600 transition-colors cursor-pointer"
                      title="Inspect Raw API Payload"
                    >
                      <Code className="w-3.5 h-3.5" />
                      <span className="hidden xs:inline text-[10px]">Payload</span>
                      {isExpanded ? (
                        <ChevronDown className="w-3 h-3" />
                      ) : (
                        <ChevronRight className="w-3 h-3" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Step content prose */}
              <p
                className={`text-xs leading-relaxed ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {step.content}
              </p>

              {/* Collapsible raw JSON payload */}
              {step.rawPayload && isExpanded && (
                <div className="mt-2.5 sm:mt-3 p-2.5 sm:p-3 bg-slate-950 rounded-lg border border-slate-800 font-mono text-[10px] sm:text-[11px] text-slate-300 overflow-x-auto shadow-inner">
                  <div className="flex items-center justify-between pb-1 mb-1.5 border-b border-slate-800/80 text-[10px] text-slate-500">
                    <span className="flex items-center gap-1 truncate pr-2">
                      <FileText className="w-3 h-3 text-cyan-400 shrink-0" />
                      <span className="truncate">Deterministic JSON Payload</span>
                    </span>
                    <span className="text-emerald-400 font-mono shrink-0">Status: Verified</span>
                  </div>
                  <pre className="text-emerald-300/90 whitespace-pre">
                    {JSON.stringify(step.rawPayload, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          );
        })}

        {currentStepIndex < steps.length - 1 && (
          <div
            className={`p-2.5 sm:p-3 border border-dashed rounded-lg flex flex-wrap items-center justify-between gap-2 text-xs ${
              theme === 'dark'
                ? 'bg-slate-950/40 border-slate-800 text-slate-400'
                : 'bg-slate-50 border-slate-300 text-slate-600'
            }`}
          >
            <span>Next Agent Decision: Step {currentStepIndex + 2} of {steps.length} pending...</span>
            <button
              onClick={onNextStep}
              className={`font-mono text-xs hover:underline cursor-pointer ${
                theme === 'dark' ? 'text-emerald-400' : 'text-emerald-700'
              }`}
            >
              Proceed ➔
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
