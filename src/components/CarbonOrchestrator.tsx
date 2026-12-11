import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  DollarSign,
  Download,
  Droplets,
  FileCheck,
  Globe,
  Leaf
} from 'lucide-react';
import { CarbonCreditBundle } from '../types';
import { useTheme } from '../context/ThemeContext';

interface CarbonOrchestratorProps {
  bundle: CarbonCreditBundle | null;
  onConfirmListing: (bundleId: string) => void;
}

export const CarbonOrchestrator: React.FC<CarbonOrchestratorProps> = ({
  bundle,
  onConfirmListing,
}) => {
  const { theme } = useTheme();
  const [listingSubmitted, setListingSubmitted] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState(false);

  const handleSubmit = () => {
    if (!bundle) return;
    onConfirmListing(bundle.id);
    setListingSubmitted(true);
  };

  const handleDownloadMrv = () => {
    if (!bundle) return;
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(
        JSON.stringify(
          {
            registry: bundle.registryStandard,
            methodology: bundle.methodology,
            batchNumber: bundle.batchNumber,
            zone: bundle.zoneName,
            waterSavedM3: bundle.waterSavedM3,
            avoidedScope2EmissionsKgCO2e: bundle.scope2AvoidedKgCO2e,
            creditsGeneratedMT: bundle.creditsGeneratedMT,
            cryptographicVerificationHash: bundle.verificationHash,
            auditStatus: bundle.auditStatus,
            mrvSensors: bundle.mrvSensorPacket,
            generatedAt: new Date().toISOString(),
          },
          null,
          2
        )
      );
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `MRV_Audit_Packet_${bundle.batchNumber}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setDownloadNotice(true);
    setTimeout(() => setDownloadNotice(false), 2500);
  };

  if (!bundle) {
    return (
      <div
        className={`rounded-xl p-6 sm:p-8 text-center border ${
          theme === 'dark'
            ? 'bg-slate-900 border-slate-800'
            : 'bg-white border-slate-200'
        }`}
      >
        <Leaf className="w-8 h-8 text-slate-400 mx-auto mb-2" />
        <h3
          className={`text-sm font-semibold ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}
        >
          No Carbon Bundle Formatted
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Run the autonomous ReAct cycle to aggregate verified water savings from efficient farm zones.
        </p>
      </div>
    );
  }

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
                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
            }`}
          >
            <Leaf className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="min-w-0">
            <h2
              className={`text-xs sm:text-sm font-semibold truncate ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Carbon &amp; Water Orchestrator
            </h2>
            <p className="text-[10px] sm:text-[11px] text-slate-500 truncate hidden xs:block">
              MRV telemetry compliance &amp; exchange monetization
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleDownloadMrv}
            className={`px-2.5 sm:px-3 py-1.5 text-xs rounded-lg border transition-colors flex items-center gap-1.5 cursor-pointer ${
              theme === 'dark'
                ? 'text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border-slate-700'
                : 'text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border-slate-300'
            }`}
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden xs:inline">Download</span> MRV
          </button>
        </div>
      </div>

      {/* Main Body */}
      <div className="flex-1 p-3.5 sm:p-5 overflow-y-auto space-y-4">
        {/* Top Banner with generated MRV imagery */}
        <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
          <img
            src="/src/assets/images/carbon_registry_mrv_1793047889436.jpg"
            alt="Agricultural Environmental MRV Soil & Water Inspection"
            className="w-full h-36 sm:h-44 object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />

          <div className="absolute bottom-2.5 left-3 right-3 flex flex-wrap items-center justify-between gap-1.5">
            <div className="min-w-0">
              <span className="text-[10px] sm:text-xs font-bold text-white uppercase tracking-wider font-mono block">
                {bundle.registryStandard}
              </span>
              <h3 className="text-xs sm:text-sm font-bold text-emerald-300 truncate">
                {bundle.batchNumber} · {bundle.zoneName}
              </h3>
            </div>
            <span className="px-2 py-0.5 text-[10px] sm:text-xs font-mono font-semibold rounded bg-emerald-950/90 text-emerald-300 border border-emerald-700 shrink-0">
              AUDITED TELEMETRY
            </span>
          </div>
        </div>

        {/* Financial and Environmental metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          <div
            className={`p-3 rounded-lg border ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="flex items-center gap-1.5 text-[11px] sm:text-xs">
                <Droplets className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`} />
                Water Saved
              </span>
            </div>
            <div
              className={`text-lg sm:text-xl font-bold font-mono ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              {bundle.waterSavedM3.toLocaleString()}{' '}
              <span className="text-xs font-normal text-slate-400">m³</span>
            </div>
            <span className="text-[10px] text-cyan-600 font-mono mt-0.5 block truncate">
              55.7% below baseline
            </span>
          </div>

          <div
            className={`p-3 rounded-lg border ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="flex items-center gap-1.5 text-[11px] sm:text-xs">
                <Leaf className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
                Grid Carbon
              </span>
            </div>
            <div className="text-lg sm:text-xl font-bold font-mono text-emerald-600">
              {(bundle.scope2AvoidedKgCO2e / 1000).toFixed(1)}{' '}
              <span className="text-xs font-normal text-slate-400">tCO₂e</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono mt-0.5 block truncate">
              100% on-farm solar PV
            </span>
          </div>

          <div
            className={`p-3 rounded-lg border ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="flex items-center gap-1.5 text-[11px] sm:text-xs">
                <Award className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-amber-400' : 'text-amber-600'}`} />
                Credits Formatted
              </span>
            </div>
            <div
              className={`text-lg sm:text-xl font-bold font-mono ${
                theme === 'dark' ? 'text-amber-300' : 'text-amber-700'
              }`}
            >
              {bundle.creditsGeneratedMT}{' '}
              <span className="text-xs font-normal text-slate-400">Units</span>
            </div>
            <span className="text-[10px] text-amber-600 font-mono mt-0.5 block truncate">
              VCS VM0042 Verified
            </span>
          </div>

          <div
            className={`p-3 rounded-lg border ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span className="flex items-center gap-1.5 text-[11px] sm:text-xs">
                <DollarSign className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'}`} />
                Market Value
              </span>
            </div>
            <div className="text-lg sm:text-xl font-bold font-mono text-emerald-600">
              ${bundle.estimatedMarketValueUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <span className="text-[10px] text-slate-500 font-mono mt-0.5 block truncate">
              Spot @ ${bundle.pricePerCreditUSD.toFixed(2)}/t
            </span>
          </div>
        </div>

        {/* Exchange Listing Draft Card */}
        <div
          className={`p-3.5 sm:p-4 rounded-xl border space-y-3 ${
            theme === 'dark'
              ? 'bg-slate-950 border-slate-800'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-1.5 border-b pb-2 ${
              theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Globe className="w-4 h-4 text-cyan-600 shrink-0" />
              <h4
                className={`text-xs font-semibold truncate ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                Carbon Registry Listing Draft
              </h4>
            </div>
            <span className="text-[11px] font-mono text-cyan-600 shrink-0">
              {bundle.listingExchange}
            </span>
          </div>

          <div
            className={`text-xs leading-relaxed font-sans space-y-2 ${
              theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            <p>
              Under Step 3 of the autonomous workflow, the agent bundles verifiable water savings from our high-efficiency solar drip zone (Al-Dhafra Alpha) into a verified environmental impact report.
            </p>
            <div
              className={`p-2.5 sm:p-3 rounded-lg border font-mono text-[10px] sm:text-[11px] space-y-1 overflow-x-auto ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-slate-300'
                  : 'bg-white border-slate-200 text-slate-800 shadow-xs'
              }`}
            >
              <div><strong>Methodology:</strong> {bundle.methodology}</div>
              <div><strong>Auditor:</strong> {bundle.mrvSensorPacket.thirdPartyAuditor}</div>
              <div><strong>Telemetry Cycle:</strong> {bundle.mrvSensorPacket.telemetryPeriod} (16 Flow Meters)</div>
              <div><strong>Satellite NDVI Correlation:</strong> {bundle.mrvSensorPacket.satelliteCorrelationScore} (R² &gt; 0.95)</div>
              <div className="truncate"><strong>Audit Hash:</strong> {bundle.verificationHash}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
            <span className="text-[11px] sm:text-xs text-slate-500">
              Status: {listingSubmitted ? 'TRANSMITTED TO ACX' : 'DRAFT OPENED'}
            </span>

            <button
              onClick={handleSubmit}
              disabled={listingSubmitted}
              className={`px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-xs disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                theme === 'dark'
                  ? 'text-slate-950 bg-emerald-400 hover:bg-emerald-300'
                  : 'text-white bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{listingSubmitted ? 'Listing Approved' : 'Publish to Exchange'}</span>
            </button>
          </div>
        </div>

        {downloadNotice && (
          <div
            className={`p-2.5 sm:p-3 rounded-lg flex items-center gap-2 text-xs border ${
              theme === 'dark'
                ? 'bg-cyan-950/40 border-cyan-800/60 text-cyan-300'
                : 'bg-cyan-50 border-cyan-200 text-cyan-800'
            }`}
          >
            <FileCheck className="w-4 h-4 text-cyan-600 shrink-0" />
            <span>MRV Cryptographic Audit Packet exported successfully. Ready for Verra registry upload.</span>
          </div>
        )}
      </div>
    </div>
  );
};
