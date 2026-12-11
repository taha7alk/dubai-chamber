export type IrrigationType = 'solar_drip' | 'center_pivot' | 'flood' | 'smart_micro_sprinkler';
export type StressLevel = 'nominal' | 'elevated' | 'critical';
export type RegistryStandard = 'Verra VCS (VM0042)' | 'Gold Standard Agriculture' | 'UAE MoCCaE Climate Registry';
export type StepType = 'thought' | 'action' | 'observation' | 'synthesis';
export type ReActStatus = 'idle' | 'running' | 'completed' | 'paused';

export interface FarmZone {
  id: string;
  name: string;
  location: string;
  cropType: string;
  acreage: number;
  irrigationType: IrrigationType;
  waterQuotaM3: number;
  waterUsedCurrentM3: number;
  soilMoisturePct: number;
  et0MmDay: number; // Evapotranspiration
  avgTempC: number;
  gridPowerKwh: number;
  solarPowerKwh: number;
  valveStatus: 'auto_throttled' | 'open_100' | 'open_50' | 'closed';
  stressLevel: StressLevel;
  activeAlerts: string[];
  historicalWeeklyWaterUsage: number[]; // 7 days of m3
}

export interface SatelliteTelemetry {
  zoneId: string;
  timestamp: string;
  ndviIndex: number; // 0.0 - 1.0 (Normalised Difference Vegetation Index)
  thermalSurfaceTempC: number;
  droughtStressRating: 'Low' | 'Moderate' | 'Severe' | 'Extreme';
  anomalyScore: number; // percentage deviation from 5-year baseline
  satellitePassTime: string;
  constellation: 'Sentinel-2 Multispectral' | 'Landsat-9 Thermal' | 'PlanetScope';
  cloudCoverPct: number;
  resolutionMeters: number;
  stacId?: string;
  previewUrl?: string | null;
  humidityPct?: number;
  et0MmDay?: number;
  source?: string;
}

export interface Supplier {
  id: string;
  name: string;
  region: string;
  primaryCrop: string;
  irrigationMethod: string;
  powerSource: '100% On-Farm Solar PV' | 'High-Grid Carbon Heavy' | 'Hybrid Microgrid';
  esgScore: number; // 0 - 100
  waterIntensityM3PerTon: number;
  carbonIntensityKgCO2ePerTon: number;
  basePriceUSDPerTon: number;
  leadTimeDays: number;
  complianceStatus: 'vetted' | 'conditional' | 'flagged';
  availableVolumeTons: number;
  reliabilityRating: number; // 0.0 - 5.0
  activeContractId?: string;
  certifications: string[];
}

export interface ReActStep {
  id: string;
  stepNumber: number;
  type: StepType;
  title: string;
  content: string;
  timestamp: string;
  rawPayload?: Record<string, unknown> | null;
  executionTimeMs?: number;
  status: 'complete' | 'running' | 'failed';
  metrics?: {
    estimatedSavingsUSD?: number;
    co2eAvoidedMT?: number;
    waterSavedM3?: number;
  };
}

export interface PurchaseOrderContract {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  cropType: string;
  quantityTons: number;
  unitPriceUSD: number;
  totalCostUSD: number;
  costSavingsPct: number;
  co2eAvoidedTons: number;
  waterSavedM3: number;
  status: 'drafted' | 'pending_cfo' | 'executed' | 'in_transit';
  createdDate: string;
  deliveryWindow: string;
  contractClauses: string[];
  executiveBrief: string;
  auditHash: string;
}

export interface CarbonCreditBundle {
  id: string;
  batchNumber: string;
  zoneId: string;
  zoneName: string;
  registryStandard: RegistryStandard;
  methodology: string;
  waterSavedM3: number;
  scope2AvoidedKgCO2e: number;
  creditsGeneratedMT: number;
  verificationHash: string;
  auditStatus: 'telemetry_verified' | 'pending_registry_listing' | 'listed_on_exchange' | 'monetized';
  listingExchange: string;
  pricePerCreditUSD: number;
  estimatedMarketValueUSD: number;
  createdDate: string;
  mrvSensorPacket: {
    telemetryPeriod: string;
    flowMetersInspected: number;
    satelliteCorrelationScore: number;
    thirdPartyAuditor: string;
  };
}

export interface MarketCommodityPrice {
  crop: string;
  spotPriceUSDPerTon: number;
  dayChangePct: number;
  marketTrend: 'bullish' | 'bearish' | 'stable';
  primaryExchange: string;
  carbonOffsetSpotUSD: number;
}

export interface AutonomousWorkflowState {
  scenarioId: string;
  scenarioName: string;
  triggerEvent: string;
  status: ReActStatus;
  currentStepIndex: number;
  steps: ReActStep[];
  generatedPO: PurchaseOrderContract | null;
  generatedCarbonBundle: CarbonCreditBundle | null;
  summaryMetrics: {
    totalCostImpactUSD: number;
    netSavingsUSD: number;
    netEmissionsReducedMT: number;
    waterSavedM3: number;
    carbonRevenueUnlockedUSD: number;
  };
}
