import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { ExecutiveKpiBar } from './components/ExecutiveKpiBar';
import { GuidedTourBanner } from './components/GuidedTourBanner';
import { GuidedTourModal } from './components/GuidedTourModal';
import { SimpleStoryView } from './components/SimpleStoryView';
import { AgentReActFeed } from './components/AgentReActFeed';
import { FarmTelemetryPanel } from './components/FarmTelemetryPanel';
import { ProcurementManager } from './components/ProcurementManager';
import { CarbonOrchestrator } from './components/CarbonOrchestrator';
import { MarketFeedPanel } from './components/MarketFeedPanel';
import { ContractModal } from './components/ContractModal';
import { SatelliteModal } from './components/SatelliteModal';
import { ScenarioLauncherModal } from './components/ScenarioLauncherModal';
import { GlossaryModal } from './components/GlossaryModal';
import { ApiGatewayModal } from './components/ApiGatewayModal';
import { InteractiveGeospatialMap } from './components/InteractiveGeospatialMap';
import { RoiCalculatorModal } from './components/RoiCalculatorModal';
import { ExecutiveBriefExportModal } from './components/ExecutiveBriefExportModal';
import { AiSatelliteCredentialsModal } from './components/AiSatelliteCredentialsModal';
import { DemoVideoModal } from './components/DemoVideoModal';
import { ThemeProvider, useTheme } from './context/ThemeContext';

import {
  FarmZone,
  SatelliteTelemetry,
  Supplier,
  MarketCommodityPrice,
  PurchaseOrderContract,
  CarbonCreditBundle,
  ReActStep,
  ReActStatus,
} from './types';

import {
  INITIAL_FARM_ZONES,
  INITIAL_SATELLITE_DATA,
  INITIAL_SUPPLIERS,
  COMMODITY_MARKETS,
  INITIAL_PURCHASE_ORDERS,
  INITIAL_CARBON_BUNDLES,
  SCENARIO_LIBRARY,
  ScenarioDefinition,
} from './lib/agribusinessData';

function AppContent() {
  const { theme } = useTheme();

  // Navigation & Active View
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [viewMode, setViewMode] = useState<'simple' | 'advanced'>('simple');
  const [isTourModalOpen, setIsTourModalOpen] = useState<boolean>(false);

  // Core Data States
  const [zones, setZones] = useState<FarmZone[]>(INITIAL_FARM_ZONES);
  const [selectedZoneId, setSelectedZoneId] = useState<string>('zone-imp-4');
  const [satelliteData, setSatelliteData] = useState<Record<string, SatelliteTelemetry>>(INITIAL_SATELLITE_DATA);
  const [suppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [commodities] = useState<MarketCommodityPrice[]>(COMMODITY_MARKETS);

  // Workflow & ReAct State
  const [activeScenario, setActiveScenario] = useState<ScenarioDefinition>(SCENARIO_LIBRARY[0]);
  const [steps, setSteps] = useState<ReActStep[]>(() =>
    SCENARIO_LIBRARY[0].steps.map((st, i) => ({
      ...st,
      id: `step-${i}`,
      stepNumber: i + 1,
      timestamp: new Date(Date.now() - (SCENARIO_LIBRARY[0].steps.length - i) * 60000).toISOString(),
      status: 'complete' as const,
    }))
  );
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(steps.length - 1);
  const [agentStatus, setAgentStatus] = useState<ReActStatus>('completed');

  // Output Artifacts
  const [purchaseOrder, setPurchaseOrder] = useState<PurchaseOrderContract | null>(INITIAL_PURCHASE_ORDERS[0]);
  const [carbonBundle, setCarbonBundle] = useState<CarbonCreditBundle | null>(INITIAL_CARBON_BUNDLES[0]);

  // Server & Gemini Connection Status
  const [isLiveGemini, setIsLiveGemini] = useState<boolean>(false);

  // Modals
  const [isContractModalOpen, setIsContractModalOpen] = useState<boolean>(false);
  const [isSatelliteModalOpen, setIsSatelliteModalOpen] = useState<boolean>(false);
  const [selectedTelemetry, setSelectedTelemetry] = useState<SatelliteTelemetry | null>(INITIAL_SATELLITE_DATA['zone-imp-4']);
  const [isScenarioModalOpen, setIsScenarioModalOpen] = useState<boolean>(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [isApiGatewayOpen, setIsApiGatewayOpen] = useState<boolean>(false);
  const [isRoiCalculatorOpen, setIsRoiCalculatorOpen] = useState<boolean>(false);
  const [isExecutiveBriefOpen, setIsExecutiveBriefOpen] = useState<boolean>(false);
  const [isSatelliteInspectorOpen, setIsSatelliteInspectorOpen] = useState<boolean>(false);
  const [isDemoVideoOpen, setIsDemoVideoOpen] = useState<boolean>(() => {
    return window.location.search.includes('demo') || window.location.search.includes('video');
  });

  const handleAddAndSelectZone = (newZone: FarmZone, newTelemetry: SatelliteTelemetry) => {
    setZones((prev) => {
      if (prev.some((z) => z.id === newZone.id)) return prev;
      return [newZone, ...prev];
    });
    setSatelliteData((prev) => ({
      ...prev,
      [newZone.id]: newTelemetry,
    }));
    setSelectedZoneId(newZone.id);
    setSelectedTelemetry(newTelemetry);
    setActiveTab('farm-iot');
  };

  // Auto-play timer ref
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Check backend health and Gemini availability on mount
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.geminiEnabled) {
          setIsLiveGemini(true);
        }
      })
      .catch(() => {
        // Dev server or proxy offline, fallback active
      });
  }, []);

  // Fetch live satellite (Sentinel-2 STAC) & weather (Open-Meteo) whenever zone changes
  const fetchLiveTelemetryForZone = (zoneId: string) => {
    const coordsMap: Record<string, { lat: number; lon: number }> = {
      'zone-imp-4': { lat: 32.9787, lon: -115.5303 },
      'zone-mex-2': { lat: 32.6245, lon: -115.4523 },
      'zone-son-1': { lat: 31.3260, lon: -110.9472 },
    };
    const coords = coordsMap[zoneId] || { lat: 32.9787, lon: -115.5303 };

    fetch(`/api/satellite/live?lat=${coords.lat}&lon=${coords.lon}&zoneId=${zoneId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.success && data.telemetry) {
          const liveTelem: SatelliteTelemetry = data.telemetry;
          setSatelliteData((prev) => ({
            ...prev,
            [zoneId]: liveTelem,
          }));
          setSelectedTelemetry(liveTelem);

          // Sync zone temperature & ET0 with live Open-Meteo weather
          setZones((prevZones) =>
            prevZones.map((z) =>
              z.id === zoneId
                ? {
                    ...z,
                    avgTempC: liveTelem.thermalSurfaceTempC,
                    et0MmDay: liveTelem.et0MmDay ?? z.et0MmDay,
                  }
                : z
            )
          );
        }
      })
      .catch((err) => {
        console.warn('Live telemetry fetch fallback active:', err);
      });
  };

  useEffect(() => {
    fetchLiveTelemetryForZone(selectedZoneId);
  }, [selectedZoneId]);

  // Cleanup autoplay timer on unmount
  useEffect(() => {
    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, []);

  // Step advancement logic
  const handleNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setAgentStatus('completed');
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
        autoPlayTimerRef.current = null;
      }
    }
  };

  const handleRunAll = () => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
    }

    setAgentStatus('running');

    let nextIdx = currentStepIndex >= steps.length - 1 ? 0 : currentStepIndex + 1;
    setCurrentStepIndex(nextIdx);

    autoPlayTimerRef.current = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          if (autoPlayTimerRef.current) {
            clearInterval(autoPlayTimerRef.current);
            autoPlayTimerRef.current = null;
          }
          setAgentStatus('completed');
          return prev;
        }
        return prev + 1;
      });
    }, 1200);
  };

  const handlePause = () => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
    setAgentStatus('paused');
  };

  const handleReset = () => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }
    setCurrentStepIndex(0);
    setAgentStatus('idle');
  };

  // Launch scenario handler
  const handleLaunchScenario = (sc: ScenarioDefinition, customTrigger?: string) => {
    if (autoPlayTimerRef.current) {
      clearInterval(autoPlayTimerRef.current);
      autoPlayTimerRef.current = null;
    }

    setActiveScenario(sc);
    setSelectedZoneId(sc.zoneId);

    const formattedSteps: ReActStep[] = sc.steps.map((st, i) => ({
      ...st,
      id: `step-${sc.id}-${i}-${Date.now()}`,
      stepNumber: i + 1,
      timestamp: new Date().toISOString(),
      status: 'complete',
    }));

    setSteps(formattedSteps);
    setCurrentStepIndex(0);
    setAgentStatus('running');

    if (customTrigger) {
      fetch('/api/agent/react', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          triggerText: customTrigger,
          zoneData: zones.find((z) => z.id === sc.zoneId),
          supplierData: suppliers,
        }),
      }).catch((e) => console.log('API call notification:', e));
    }

    autoPlayTimerRef.current = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= formattedSteps.length - 1) {
          if (autoPlayTimerRef.current) {
            clearInterval(autoPlayTimerRef.current);
            autoPlayTimerRef.current = null;
          }
          setAgentStatus('completed');
          return prev;
        }
        return prev + 1;
      });
    }, 1300);
  };

  // PO & Carbon actions
  const handleTransmitPO = (poId: string) => {
    if (purchaseOrder && purchaseOrder.id === poId) {
      setPurchaseOrder({
        ...purchaseOrder,
        status: 'executed',
      });
    }
  };

  const handleConfirmListing = (bundleId: string) => {
    if (carbonBundle && carbonBundle.id === bundleId) {
      setCarbonBundle({
        ...carbonBundle,
        auditStatus: 'listed_on_exchange',
      });
    }
  };

  const handleOpenSatellite = (telemetry?: SatelliteTelemetry | null) => {
    if (telemetry) {
      setSelectedTelemetry(telemetry);
    } else {
      setSelectedTelemetry(satelliteData[selectedZoneId] || satelliteData['zone-imp-4']);
    }
    setIsSatelliteModalOpen(true);
  };

  const isScenarioComplete = currentStepIndex >= 4;

  return (
    <div
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-slate-950 text-slate-100'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* 3-Zone Top Bar Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        agentStatus={agentStatus}
        onTriggerScenario={() => setIsScenarioModalOpen(true)}
        onReset={handleReset}
        isLiveGemini={isLiveGemini}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenApiGateway={() => setIsApiGatewayOpen(true)}
        onOpenRoiCalculator={() => setIsRoiCalculatorOpen(true)}
        onOpenExecutiveBrief={() => setIsExecutiveBriefOpen(true)}
        onOpenSatelliteInspector={() => setIsSatelliteInspectorOpen(true)}
        onOpenDemoVideo={() => setIsDemoVideoOpen(true)}
      />

      {/* KPI Metric Strip */}
      <ExecutiveKpiBar
        netSavingsUSD={4315.0}
        waterSavedM3={76000}
        co2eAvoidedMT={32.2}
        carbonRevenueUSD={4061.25}
        isScenarioComplete={isScenarioComplete}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 lg:p-8 flex flex-col">
        {activeTab === 'dashboard' && (
          <div className="space-y-6 flex-1">
            {/* Guided Tour Banner */}
            <GuidedTourBanner
              onStartTour={() => setIsTourModalOpen(true)}
              onOpenDemoVideo={() => setIsDemoVideoOpen(true)}
              viewMode={viewMode}
              onToggleViewMode={setViewMode}
              onOpenContract={() => setIsContractModalOpen(true)}
              onOpenCarbon={() => setActiveTab('carbon-credits')}
              onOpenSatellite={() => handleOpenSatellite(null)}
              isScenarioComplete={isScenarioComplete}
            />

            {/* Simple Story Mode vs Advanced Technical Console */}
            {viewMode === 'simple' ? (
              <SimpleStoryView
                purchaseOrder={purchaseOrder}
                carbonBundle={carbonBundle}
                selectedTelemetry={selectedTelemetry}
                onOpenContract={() => setIsContractModalOpen(true)}
                onOpenCarbon={() => setActiveTab('carbon-credits')}
                onOpenSatellite={() => handleOpenSatellite(null)}
                onTransmitPO={handleTransmitPO}
                onConfirmListing={handleConfirmListing}
              />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 flex-1">
                {/* Left Column: ReAct Agent Activity Timeline (7 Cols) */}
                <div className="lg:col-span-7 flex flex-col min-h-[420px] lg:min-h-[580px]">
                  <AgentReActFeed
                    steps={steps}
                    currentStepIndex={currentStepIndex}
                    isRunning={agentStatus === 'running'}
                    onNextStep={handleNextStep}
                    onRunAll={handleRunAll}
                    onPause={handlePause}
                    triggerEventText={activeScenario.triggerEvent}
                  />
                </div>

                {/* Right Column: Physical & External World Panels (5 Cols) */}
                <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-6 min-h-[420px] lg:min-h-[580px]">
                  <div className="flex-1 min-h-[280px]">
                    <FarmTelemetryPanel
                      zones={zones}
                      selectedZoneId={selectedZoneId}
                      onSelectZone={setSelectedZoneId}
                      satelliteData={satelliteData}
                      onOpenSatelliteModal={handleOpenSatellite}
                    />
                  </div>

                  <div className="flex-1 min-h-[280px]">
                    <ProcurementManager
                      suppliers={suppliers}
                      purchaseOrder={purchaseOrder}
                      onOpenContractModal={() => setIsContractModalOpen(true)}
                      onTransmitPO={handleTransmitPO}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'farm-iot' && (
          <div className="flex-1 space-y-6">
            <InteractiveGeospatialMap
              zones={zones}
              selectedZoneId={selectedZoneId}
              onSelectZone={setSelectedZoneId}
              satelliteData={satelliteData}
              onOpenSatelliteModal={handleOpenSatellite}
            />
            <FarmTelemetryPanel
              zones={zones}
              selectedZoneId={selectedZoneId}
              onSelectZone={setSelectedZoneId}
              satelliteData={satelliteData}
              onOpenSatelliteModal={handleOpenSatellite}
            />
          </div>
        )}

        {activeTab === 'procurement' && (
          <div className="flex-1">
            <ProcurementManager
              suppliers={suppliers}
              purchaseOrder={purchaseOrder}
              onOpenContractModal={() => setIsContractModalOpen(true)}
              onTransmitPO={handleTransmitPO}
            />
          </div>
        )}

        {activeTab === 'carbon-credits' && (
          <div className="flex-1">
            <CarbonOrchestrator
              bundle={carbonBundle}
              onConfirmListing={handleConfirmListing}
            />
          </div>
        )}

        {activeTab === 'market-data' && (
          <div className="flex-1">
            <MarketFeedPanel commodities={commodities} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        className={`border-t py-3 sm:py-4 px-4 sm:px-6 lg:px-8 text-xs flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-2 sm:gap-4 max-w-7xl mx-auto w-full transition-colors duration-200 ${
          theme === 'dark'
            ? 'border-slate-900 bg-slate-950/80 text-slate-500'
            : 'border-slate-200 bg-white/80 text-slate-500'
        }`}
      >
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
          <span className="font-medium">AcreFlow AI Agribusiness Platform</span>
          <span>·</span>
          <span>Dubai AgriTech Prototype</span>
        </div>
        <div className="font-mono text-[10px] sm:text-[11px] text-slate-500">
          ReAct Loop · Verra VCS VM0042 · Sentinel-2
        </div>
      </footer>

      {/* Modals */}
      {isTourModalOpen && (
        <GuidedTourModal
          onClose={() => setIsTourModalOpen(false)}
          onOpenContract={() => setIsContractModalOpen(true)}
          onOpenCarbon={() => setActiveTab('carbon-credits')}
          onOpenSatellite={() => handleOpenSatellite(null)}
        />
      )}

      {isContractModalOpen && purchaseOrder && (
        <ContractModal
          contract={purchaseOrder}
          onClose={() => setIsContractModalOpen(false)}
          onTransmit={handleTransmitPO}
        />
      )}

      {isSatelliteModalOpen && (
        <SatelliteModal
          telemetry={selectedTelemetry}
          onClose={() => setIsSatelliteModalOpen(false)}
        />
      )}

      {isScenarioModalOpen && (
        <ScenarioLauncherModal
          onClose={() => setIsScenarioModalOpen(false)}
          onLaunchScenario={handleLaunchScenario}
          isLiveGemini={isLiveGemini}
        />
      )}

      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />

      <ApiGatewayModal
        isOpen={isApiGatewayOpen}
        onClose={() => setIsApiGatewayOpen(false)}
      />

      <RoiCalculatorModal
        isOpen={isRoiCalculatorOpen}
        onClose={() => setIsRoiCalculatorOpen(false)}
      />

      <ExecutiveBriefExportModal
        isOpen={isExecutiveBriefOpen}
        onClose={() => setIsExecutiveBriefOpen(false)}
        purchaseOrder={purchaseOrder}
        carbonBundle={carbonBundle}
      />

      <AiSatelliteCredentialsModal
        isOpen={isSatelliteInspectorOpen}
        onClose={() => setIsSatelliteInspectorOpen(false)}
        onAddAndSelectZone={handleAddAndSelectZone}
      />

      <DemoVideoModal
        isOpen={isDemoVideoOpen}
        onClose={() => setIsDemoVideoOpen(false)}
        onNavigateTab={(tab) => setActiveTab(tab)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
