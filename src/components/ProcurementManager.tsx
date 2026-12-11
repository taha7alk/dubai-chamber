import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Copy,
  FileCheck,
  FileText,
  Mail,
  Send,
  Sun
} from 'lucide-react';
import { PurchaseOrderContract, Supplier } from '../types';
import { useTheme } from '../context/ThemeContext';

interface ProcurementManagerProps {
  suppliers: Supplier[];
  purchaseOrder: PurchaseOrderContract | null;
  onOpenContractModal: (po: PurchaseOrderContract) => void;
  onTransmitPO: (poId: string) => void;
}

export const ProcurementManager: React.FC<ProcurementManagerProps> = ({
  suppliers,
  purchaseOrder,
  onOpenContractModal,
  onTransmitPO,
}) => {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'po' | 'suppliers' | 'dispatch'>('po');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [transmittedNotice, setTransmittedNotice] = useState(false);

  const copyEmailDraft = () => {
    if (!purchaseOrder) return;
    navigator.clipboard.writeText(
      `Subject: Autonomous Hedging Action: Contract drafted for 50 MT Alfalfa with Sonora Solar-Drip\n\n${purchaseOrder.executiveBrief}\n\nPO Number: ${purchaseOrder.poNumber}\nTotal Commitment: $${purchaseOrder.totalCostUSD.toLocaleString()}\nAvoided Carbon: ${purchaseOrder.co2eAvoidedTons} tCO2e`
    );
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleTransmit = () => {
    if (!purchaseOrder) return;
    onTransmitPO(purchaseOrder.id);
    setTransmittedNotice(true);
    setTimeout(() => setTransmittedNotice(false), 3000);
  };

  return (
    <div
      className={`rounded-xl overflow-hidden flex flex-col h-full border transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-slate-900 border-slate-800 shadow-xl'
          : 'bg-white border-slate-200 shadow-sm'
      }`}
    >
      {/* Top Header */}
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
            <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="min-w-0">
            <h2
              className={`text-xs sm:text-sm font-semibold truncate ${
                theme === 'dark' ? 'text-white' : 'text-slate-900'
              }`}
            >
              Procurement &amp; Compliance
            </h2>
            <p className="text-[10px] sm:text-[11px] text-slate-500 truncate hidden xs:block">
              Hedging, contract generation &amp; vendor routing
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
          {(['po', 'suppliers', 'dispatch'] as const).map((tabKey) => {
            const labels = {
              po: 'Active PO',
              suppliers: 'Suppliers',
              dispatch: 'Dispatch',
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

      {/* Main Content Area */}
      <div className="flex-1 p-3.5 sm:p-5 overflow-y-auto space-y-4">
        {activeTab === 'po' && purchaseOrder && (
          <div className="space-y-3.5 sm:space-y-4">
            {/* Purchase Order Hero Card */}
            <div
              className={`p-3.5 sm:p-4 rounded-xl border relative overflow-hidden transition-colors ${
                theme === 'dark'
                  ? 'bg-slate-950 border-emerald-500/40 shadow-sm'
                  : 'bg-slate-50 border-emerald-300 shadow-xs'
              }`}
            >
              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 sm:pb-3 mb-3 ${
                  theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`text-[11px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded border shrink-0 ${
                      theme === 'dark'
                        ? 'text-emerald-400 bg-emerald-950/80 border-emerald-800/80'
                        : 'text-emerald-800 bg-emerald-100 border-emerald-300'
                    }`}
                  >
                    {purchaseOrder.poNumber}
                  </span>
                  <span
                    className={`text-xs font-medium truncate ${
                      theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    Autonomous PO &amp; Climate Contract
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded border ${
                      purchaseOrder.status === 'executed'
                        ? theme === 'dark'
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : theme === 'dark'
                        ? 'bg-amber-950 text-amber-300 border-amber-800'
                        : 'bg-amber-100 text-amber-800 border-amber-300'
                    }`}
                  >
                    {purchaseOrder.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Core figures */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-3.5">
                <div
                  className={`p-2.5 rounded-lg border ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <span className="text-[10px] sm:text-[11px] text-slate-500 block">Supplier</span>
                  <span
                    className={`text-xs font-semibold truncate block mt-0.5 ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {purchaseOrder.supplierName}
                  </span>
                </div>
                <div
                  className={`p-2.5 rounded-lg border ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <span className="text-[10px] sm:text-[11px] text-slate-500 block">Volume</span>
                  <span
                    className={`text-xs font-bold font-mono block mt-0.5 ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {purchaseOrder.quantityTons} MT
                  </span>
                </div>
                <div
                  className={`p-2.5 rounded-lg border ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <span className="text-[10px] sm:text-[11px] text-slate-500 block">Unit Price</span>
                  <span className="text-xs font-bold font-mono text-emerald-600 block mt-0.5">
                    ${purchaseOrder.unitPriceUSD.toFixed(2)}/MT
                  </span>
                </div>
                <div
                  className={`p-2.5 rounded-lg border ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-800'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <span className="text-[10px] sm:text-[11px] text-slate-500 block">Risk Savings</span>
                  <span className="text-xs font-bold font-mono text-emerald-600 block mt-0.5">
                    -{purchaseOrder.costSavingsPct}% (-$4.3k)
                  </span>
                </div>
              </div>

              {/* Rationale Quote */}
              <div
                className={`p-2.5 sm:p-3 rounded-lg text-xs leading-relaxed mb-3.5 border ${
                  theme === 'dark'
                    ? 'bg-emerald-950/20 border-emerald-900/30 text-emerald-200/90'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                <span
                  className={`font-semibold ${
                    theme === 'dark' ? 'text-emerald-300' : 'text-emerald-950'
                  }`}
                >
                  Agent Rationale:{' '}
                </span>
                {purchaseOrder.executiveBrief}
              </div>

              {/* Embedded Clauses */}
              <div className="space-y-1.5 mb-3.5">
                <span
                  className={`text-xs font-semibold block ${
                    theme === 'dark' ? 'text-slate-300' : 'text-slate-800'
                  }`}
                >
                  Automated Legal &amp; ESG Clauses:
                </span>
                {purchaseOrder.contractClauses.map((clause, idx) => (
                  <div
                    key={idx}
                    className={`flex items-start gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-mono ${
                      theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    <FileCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{clause}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t ${
                  theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <div className="text-[10px] sm:text-[11px] font-mono text-slate-500 truncate max-w-[200px] sm:max-w-none">
                  Audit Hash: {purchaseOrder.auditHash.slice(0, 16)}...
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenContractModal(purchaseOrder)}
                    className={`px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 cursor-pointer ${
                      theme === 'dark'
                        ? 'text-slate-300 bg-slate-800 hover:bg-slate-700 border-slate-700'
                        : 'text-slate-700 bg-white hover:bg-slate-50 border-slate-300'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-slate-500" />
                    <span>Contract</span>
                  </button>

                  <button
                    onClick={handleTransmit}
                    className={`px-3 sm:px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer ${
                      theme === 'dark'
                        ? 'text-slate-950 bg-emerald-400 hover:bg-emerald-300'
                        : 'text-white bg-emerald-600 hover:bg-emerald-700'
                    }`}
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Transmit</span>
                  </button>
                </div>
              </div>
            </div>

            {transmittedNotice && (
              <div
                className={`p-2.5 sm:p-3 rounded-lg flex items-center gap-2 text-xs border ${
                  theme === 'dark'
                    ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-800'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>PO-2027-8891 transmitted via EDI / Supplier B2B API gateway.</span>
              </div>
            )}
          </div>
        )}

        {activeTab === 'suppliers' && (
          <div className="space-y-3">
            <div className="text-[11px] sm:text-xs text-slate-500 mb-1">
              Suppliers ranked by real-time water footprint, grid carbon intensity, and heatwave vulnerability.
            </div>

            {/* Scrollable table container */}
            <div
              className={`overflow-x-auto rounded-lg border -mx-1 sm:mx-0 ${
                theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
              }`}
            >
              <table className="w-full text-left text-xs min-w-[580px]">
                <thead
                  className={`border-b font-mono ${
                    theme === 'dark'
                      ? 'bg-slate-950 text-slate-400 border-slate-800'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  <tr>
                    <th className="py-2 px-3">Supplier Name</th>
                    <th className="py-2 px-3">Irrigation / Power</th>
                    <th className="py-2 px-3 text-right">Water</th>
                    <th className="py-2 px-3 text-right">Carbon</th>
                    <th className="py-2 px-3 text-right">Price</th>
                    <th className="py-2 px-3 text-center">ESG</th>
                    <th className="py-2 px-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody
                  className={`divide-y font-mono ${
                    theme === 'dark'
                      ? 'divide-slate-800/60'
                      : 'divide-slate-200'
                  }`}
                >
                  {suppliers.map((sup) => {
                    const isRecommended = sup.id === 'sup-solar-2';
                    return (
                      <tr
                        key={sup.id}
                        className={`transition-colors ${
                          isRecommended
                            ? theme === 'dark'
                              ? 'bg-emerald-950/20 text-white'
                              : 'bg-emerald-50/60 text-slate-900 font-medium'
                            : theme === 'dark'
                            ? 'hover:bg-slate-800/40 text-slate-300'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <td className="py-2.5 px-3">
                          <div
                            className={`font-semibold flex items-center gap-1.5 ${
                              theme === 'dark' ? 'text-slate-100' : 'text-slate-900'
                            }`}
                          >
                            {sup.name}
                            {isRecommended && (
                              <span
                                className={`text-[9px] font-normal px-1 py-0.2 rounded border ${
                                  theme === 'dark'
                                    ? 'text-emerald-400 bg-emerald-950 border-emerald-800'
                                    : 'text-emerald-800 bg-emerald-100 border-emerald-300'
                                }`}
                              >
                                Top Pick
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-500 font-sans block">{sup.region}</span>
                        </td>
                        <td className="py-2.5 px-3 font-sans">
                          <span
                            className={`block text-[11px] ${
                              theme === 'dark' ? 'text-slate-200' : 'text-slate-800'
                            }`}
                          >
                            {sup.irrigationMethod}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1 mt-0.5">
                            {sup.powerSource.includes('Solar') ? (
                              <Sun className="w-3 h-3 text-amber-500 shrink-0" />
                            ) : null}
                            <span className="truncate max-w-[120px]">{sup.powerSource}</span>
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right tabular-nums text-[11px]">
                          {sup.waterIntensityM3PerTon.toLocaleString()} m³/t
                        </td>
                        <td className="py-2.5 px-3 text-right tabular-nums text-[11px]">
                          {sup.carbonIntensityKgCO2ePerTon} kg
                        </td>
                        <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-emerald-600 text-[11px]">
                          ${sup.basePriceUSDPerTon.toFixed(2)}
                        </td>
                        <td className="py-2.5 px-3 text-center tabular-nums text-[11px]">
                          <span
                            className={`font-bold ${
                              sup.esgScore > 90
                                ? 'text-emerald-600'
                                : sup.esgScore > 75
                                ? 'text-amber-600'
                                : 'text-rose-600'
                            }`}
                          >
                            {sup.esgScore}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <span
                            className={`px-1.5 py-0.5 text-[9px] uppercase rounded border ${
                              sup.complianceStatus === 'vetted'
                                ? theme === 'dark'
                                  ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                                  : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                : sup.complianceStatus === 'conditional'
                                ? theme === 'dark'
                                  ? 'bg-amber-950 text-amber-300 border-amber-800'
                                  : 'bg-amber-100 text-amber-800 border-amber-300'
                                : theme === 'dark'
                                ? 'bg-red-950 text-red-300 border-red-800'
                                : 'bg-red-100 text-red-800 border-red-300'
                            }`}
                          >
                            {sup.complianceStatus}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'dispatch' && purchaseOrder && (
          <div className="space-y-3.5">
            <div
              className={`p-3.5 sm:p-4 rounded-xl border ${
                theme === 'dark'
                  ? 'bg-slate-950 border-slate-800'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div
                className={`flex items-center justify-between pb-2.5 mb-2.5 border-b ${
                  theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Mail className="w-4 h-4 text-cyan-600 shrink-0" />
                  <span
                    className={`text-xs font-semibold truncate ${
                      theme === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    Executive Dispatch: CPO
                  </span>
                </div>
                <button
                  onClick={copyEmailDraft}
                  className={`px-2.5 py-1 text-xs rounded border transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                    theme === 'dark'
                      ? 'text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border-slate-700'
                      : 'text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border-slate-300'
                  }`}
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div
                className={`space-y-2.5 text-xs leading-relaxed font-sans ${
                  theme === 'dark' ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                <div
                  className={`font-mono text-[10px] sm:text-[11px] pb-2 border-b space-y-0.5 ${
                    theme === 'dark'
                      ? 'text-slate-400 border-slate-800/60'
                      : 'text-slate-600 border-slate-200'
                  }`}
                >
                  <div className="truncate"><strong>To:</strong> Procurement Director</div>
                  <div className="truncate"><strong>From:</strong> AcreFlow AI Officer</div>
                  <div className="truncate"><strong>Subject:</strong> Autonomous Hedging: Drafted contract for 50 MT Alfalfa</div>
                </div>

                <p>
                  API sensor hub flagged 44.8°C heatwave event. Evaporation spiked +42% and incumbent supplier triggered +15% spot surcharge.
                </p>
                <p
                  className={`p-2.5 sm:p-3 rounded-lg border font-mono text-[10px] sm:text-[11px] ${
                    theme === 'dark'
                      ? 'bg-slate-900 border-slate-800 text-emerald-300'
                      : 'bg-white border-slate-200 text-emerald-800 shadow-xs'
                  }`}
                >
                  &quot;Drafted contract with Sonora Solar-Drip to secure 50 tons at $284/ton, saving 11.8% ($4,315) in climate-risk penalties while eliminating 13.8 metric tons of Scope 3 carbon.&quot;
                </p>
                <div className="pt-1 text-slate-500 font-mono text-[10px]">
                  AcreFlow AI Engine · Enterprise Agribusiness Sustainability Officer
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
