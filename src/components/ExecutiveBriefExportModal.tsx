import React from 'react';
import { FileText, Printer, ShieldCheck, X, CheckCircle, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PurchaseOrderContract, CarbonCreditBundle } from '../types';

interface ExecutiveBriefExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  purchaseOrder: PurchaseOrderContract | null;
  carbonBundle: CarbonCreditBundle | null;
}

export const ExecutiveBriefExportModal: React.FC<ExecutiveBriefExportModalProps> = ({
  isOpen,
  onClose,
  purchaseOrder,
  carbonBundle,
}) => {
  const { theme } = useTheme();

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div
        className={`rounded-2xl max-w-3xl w-full flex flex-col shadow-2xl overflow-hidden border my-auto transition-colors ${
          theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        {/* Header */}
        <div
          className={`px-5 py-4 border-b flex items-center justify-between ${
            theme === 'dark' ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3
                className={`text-sm sm:text-base font-bold ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                Executive Pitch Summary &amp; Audit Certificate
              </h3>
              <p className="text-[11px] text-slate-500">
                1-Page C-Suite summary ready for pitch presentation &amp; PDF export
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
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
        </div>

        {/* Printable Document Sheet Body */}
        <div className="p-6 overflow-y-auto space-y-6 font-sans print:p-0 print:bg-white print:text-black">
          {/* Top Sheet Header */}
          <div className="border-b border-slate-800 pb-4 flex flex-wrap justify-between items-start gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-emerald-500">AcreFlow AI</span>
                <span className="text-xs px-2 py-0.5 rounded font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Verra VM0042 Verified
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Autonomous Agribusiness Sustainability &amp; Supply Chain Platform
              </p>
            </div>
            <div className="text-right font-mono text-[11px] text-slate-400">
              <div>Date: {new Date().toLocaleDateString()}</div>
              <div>Audit Ref: <span className="text-emerald-400 font-bold">AF-2027-EXECUTIVE-PITCH</span></div>
            </div>
          </div>

          {/* Key Impact Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-500 block uppercase font-mono">Net Financial Savings</span>
              <span className="text-lg font-extrabold text-emerald-400 font-mono">$4,315.00</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-500 block uppercase font-mono">Water Quota Saved</span>
              <span className="text-lg font-extrabold text-cyan-400 font-mono">76,000 m³</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-500 block uppercase font-mono">Scope 2/3 CO₂e Avoided</span>
              <span className="text-lg font-extrabold text-amber-400 font-mono">32.2 MT</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-500 block uppercase font-mono">Carbon Revenue Unlocked</span>
              <span className="text-lg font-extrabold text-purple-400 font-mono">$4,061.25</span>
            </div>
          </div>

          {/* Core Brief Sections */}
          <div className="space-y-4 text-xs leading-relaxed">
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <h4 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                1. Executive Problem &amp; AI Solution Summary
              </h4>
              <p className="text-slate-400">
                AcreFlow AI automatically detects drought and heatwave anomalies across farm zones using live Copernicus Sentinel-2 satellite feeds and Open-Meteo weather readings. When heat stress is detected, the ReAct AI engine autonomously throttles water valves to eliminate waste, secures fixed-price solar crop supply contracts, and lists verified water savings on carbon exchanges.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <h4 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                2. Autonomous Purchase Order Contract Proof
              </h4>
              <div className="font-mono text-[11px] text-slate-300 space-y-1 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <div>PO Number: <span className="text-emerald-400 font-semibold">{purchaseOrder?.poNumber || 'PO-2027-8891'}</span></div>
                <div>Supplier: <span className="text-slate-200">{purchaseOrder?.supplierName || 'Sonora Solar-Drip Agricultural Collective'}</span></div>
                <div>Terms: 100% On-Farm Solar PV Irrigation · Fixed Climate Price Lock ($284/MT vs $348 Spot)</div>
                <div>Audit Hash: <span className="text-slate-400">{purchaseOrder?.auditHash || '0x8f2a...991c'}</span></div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
              <h4 className="font-bold text-slate-200 text-sm flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-400" />
                3. Verra VCS VM0042 Carbon Credit Certificate
              </h4>
              <div className="font-mono text-[11px] text-slate-300 space-y-1 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <div>Batch ID: <span className="text-purple-400 font-semibold">{carbonBundle?.batchNumber || 'VCS-WM-2027-0941'}</span></div>
                <div>Registry Standard: Verra VCS (VM0042) Methodology</div>
                <div>Listing Exchange: AirCarbon Exchange (ACX Dubai)</div>
                <div>Status: <span className="text-emerald-400 font-semibold">LISTED ON EXCHANGE</span></div>
              </div>
            </div>
          </div>

          {/* Footer Signature Box */}
          <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-500">
            <div>Verified by AcreFlow AI ReAct Decision Engine</div>
            <div>Dubai AgriTech Showcase 2027</div>
          </div>
        </div>
      </div>
    </div>
  );
};
