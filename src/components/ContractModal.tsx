import React from 'react';
import { CheckCircle2, FileText, Shield, X } from 'lucide-react';
import { PurchaseOrderContract } from '../types';
import { useTheme } from '../context/ThemeContext';

interface ContractModalProps {
  contract: PurchaseOrderContract | null;
  onClose: () => void;
  onTransmit: (poId: string) => void;
}

export const ContractModal: React.FC<ContractModalProps> = ({
  contract,
  onClose,
  onTransmit,
}) => {
  const { theme } = useTheme();
  if (!contract) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto">
      <div
        className={`rounded-2xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border my-auto ${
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
              <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="min-w-0">
              <h3
                className={`text-xs sm:text-sm font-bold truncate ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                PO Contract: {contract.poNumber}
              </h3>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-mono truncate">
                B2B Climate-Protected Procurement Agreement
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

        {/* Contract Sheet Body */}
        <div
          className={`p-4 sm:p-6 overflow-y-auto space-y-3.5 sm:space-y-4 text-xs leading-relaxed font-sans ${
            theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          {/* Parties block */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl border font-mono text-[11px] ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div>
              <span className="text-slate-500 block">BUYER / ENTERPRISE:</span>
              <span
                className={`font-semibold block truncate ${
                  theme === 'dark' ? 'text-white' : 'text-slate-900'
                }`}
              >
                AcreFlow Global Agribusiness Corp
              </span>
              <span className="text-slate-500 block text-[10px]">Tax ID: US-AG-8829104</span>
            </div>
            <div>
              <span className="text-slate-500 block">SELLER / SUPPLIER B:</span>
              <span className="text-emerald-600 font-semibold block truncate">{contract.supplierName}</span>
              <span className="text-slate-500 block text-[10px]">Certification: Verra VCS / ISO 14046</span>
            </div>
          </div>

          {/* Schedule of Delivery & Pricing */}
          <div
            className={`border rounded-xl overflow-hidden font-mono ${
              theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            <div
              className={`px-3 py-2 font-bold border-b text-[10px] sm:text-[11px] ${
                theme === 'dark'
                  ? 'bg-slate-950 text-slate-400 border-slate-800'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              SCHEDULE A: COMMODITY SPECIFICATION &amp; FINANCIAL TERMS
            </div>
            <div
              className={`p-3 space-y-1.5 text-[10px] sm:text-[11px] ${
                theme === 'dark' ? 'bg-slate-900/60' : 'bg-white'
              }`}
            >
              <div className="flex justify-between">
                <span className="text-slate-500">Commodity:</span>
                <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>{contract.cropType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Quantity:</span>
                <span className={theme === 'dark' ? 'text-white font-semibold' : 'text-slate-900 font-semibold'}>
                  {contract.quantityTons} Metric Tons
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Unit Price:</span>
                <span className="text-emerald-600 font-bold">${contract.unitPriceUSD.toFixed(2)} / MT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Value:</span>
                <span className="text-emerald-600 font-bold">
                  ${contract.totalCostUSD.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Delivery:</span>
                <span className={theme === 'dark' ? 'text-white' : 'text-slate-900'}>{contract.deliveryWindow}</span>
              </div>
            </div>
          </div>

          {/* Environmental and Risk Clauses */}
          <div className="space-y-1.5 sm:space-y-2">
            <span
              className={`font-semibold block ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Special Environmental Clauses:
            </span>
            {contract.contractClauses.map((clause, i) => (
              <div
                key={i}
                className={`p-2 sm:p-2.5 rounded-lg border font-mono text-[10px] sm:text-[11px] ${
                  theme === 'dark'
                    ? 'bg-slate-950 border-slate-800/80 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                <strong>{clause.split(':')[0]}:</strong> {clause.split(':')[1]}
              </div>
            ))}
          </div>

          {/* Cryptographic verification */}
          <div
            className={`p-2.5 sm:p-3 rounded-xl border text-[10px] sm:text-[11px] font-mono flex flex-wrap items-center justify-between gap-1.5 ${
              theme === 'dark'
                ? 'bg-slate-950 border-slate-800 text-slate-400'
                : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>State Hash:</span>
            </div>
            <span className="text-emerald-600 truncate max-w-[200px] sm:max-w-none">{contract.auditHash}</span>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`px-4 sm:px-6 py-3 sm:py-3.5 border-t flex flex-wrap items-center justify-between gap-2 ${
            theme === 'dark'
              ? 'border-slate-800 bg-slate-950/60'
              : 'border-slate-200 bg-slate-50'
          }`}
        >
          <span className="text-[10px] sm:text-[11px] text-slate-500 font-mono">
            Status: {contract.status.toUpperCase()}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs rounded-lg transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700'
                  : 'text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-300'
              }`}
            >
              Close
            </button>
            <button
              onClick={() => {
                onTransmit(contract.id);
                onClose();
              }}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer ${
                theme === 'dark'
                  ? 'text-slate-950 bg-emerald-400 hover:bg-emerald-300'
                  : 'text-white bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Sign &amp; Transmit</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
