import {
  FarmZone,
  SatelliteTelemetry,
  Supplier,
  MarketCommodityPrice,
  ReActStep,
  PurchaseOrderContract,
  CarbonCreditBundle
} from '../types';

export const INITIAL_FARM_ZONES: FarmZone[] = [
  {
    id: 'zone-imp-4',
    name: 'Imperial Valley Alfalfa Block 4',
    location: 'Brawley, California, USA',
    cropType: 'Alfalfa Hay (Dairy Spec)',
    acreage: 480,
    irrigationType: 'center_pivot',
    waterQuotaM3: 450000,
    waterUsedCurrentM3: 412000,
    soilMoisturePct: 14.2,
    et0MmDay: 9.8,
    avgTempC: 43.6,
    gridPowerKwh: 34800,
    solarPowerKwh: 4200,
    valveStatus: 'open_100',
    stressLevel: 'critical',
    activeAlerts: [
      'Severe Heatwave: Evapotranspiration ET₀ spiked +42% above normal',
      'Water Quota Warning: 91.5% consumed with 22 days remaining in cycle',
      'High Grid Carbon Penalty: Scope 2 pumping emissions surging'
    ],
    historicalWeeklyWaterUsage: [48000, 52000, 59000, 64000, 71000, 78000, 89000]
  },
  {
    id: 'zone-dhafra-1',
    name: 'Al-Dhafra High-Efficiency Zone Alpha',
    location: 'Abu Dhabi Desert Agritech Hub, UAE',
    cropType: 'Regenerative Halophyte Silage',
    acreage: 620,
    irrigationType: 'solar_drip',
    waterQuotaM3: 380000,
    waterUsedCurrentM3: 168000,
    soilMoisturePct: 28.6,
    et0MmDay: 7.4,
    avgTempC: 39.2,
    gridPowerKwh: 0,
    solarPowerKwh: 42600,
    valveStatus: 'auto_throttled',
    stressLevel: 'nominal',
    activeAlerts: [
      'Surplus Water Savings: 55.7% below baseline consumption',
      '100% Zero-Carbon Solar PV Pump Array operating at peak efficiency'
    ],
    historicalWeeklyWaterUsage: [24000, 23500, 24100, 23800, 23900, 24200, 24000]
  },
  {
    id: 'zone-andalusia-3',
    name: 'Guadalquivir Basin Block 3',
    location: 'Seville Agricultural Corridor, Spain',
    cropType: 'High-Density Olive & Durum Wheat',
    acreage: 350,
    irrigationType: 'smart_micro_sprinkler',
    waterQuotaM3: 290000,
    waterUsedCurrentM3: 204000,
    soilMoisturePct: 22.1,
    et0MmDay: 6.1,
    avgTempC: 33.5,
    gridPowerKwh: 8900,
    solarPowerKwh: 14200,
    valveStatus: 'open_50',
    stressLevel: 'elevated',
    activeAlerts: [
      'EU CSRD Scope 3 Water Audit Scheduled in 5 days'
    ],
    historicalWeeklyWaterUsage: [28000, 29000, 31000, 30500, 32000, 33500, 34000]
  },
  {
    id: 'zone-murray-7',
    name: 'Murray-Darling Basin Lot 7',
    location: 'New South Wales, Australia',
    cropType: 'Silage Corn & Feed Sorghum',
    acreage: 510,
    irrigationType: 'flood',
    waterQuotaM3: 420000,
    waterUsedCurrentM3: 336000,
    soilMoisturePct: 18.5,
    et0MmDay: 7.9,
    avgTempC: 36.1,
    gridPowerKwh: 22100,
    solarPowerKwh: 6800,
    valveStatus: 'open_100',
    stressLevel: 'elevated',
    activeAlerts: [
      'Water Cap Curtailment: Murray-Darling seasonal reduction imminent'
    ],
    historicalWeeklyWaterUsage: [45000, 46000, 48000, 50000, 51000, 53000, 54000]
  }
];

export const INITIAL_SATELLITE_DATA: Record<string, SatelliteTelemetry> = {
  'zone-imp-4': {
    zoneId: 'zone-imp-4',
    timestamp: '2027-01-14T11:24:00Z',
    ndviIndex: 0.38,
    thermalSurfaceTempC: 47.2,
    droughtStressRating: 'Severe',
    anomalyScore: -28.4,
    satellitePassTime: 'Sentinel-2 Orbit 104 (14 mins ago)',
    constellation: 'Sentinel-2 Multispectral',
    cloudCoverPct: 2.1,
    resolutionMeters: 10
  },
  'zone-dhafra-1': {
    zoneId: 'zone-dhafra-1',
    timestamp: '2027-01-14T10:48:00Z',
    ndviIndex: 0.74,
    thermalSurfaceTempC: 32.8,
    droughtStressRating: 'Low',
    anomalyScore: +18.2,
    satellitePassTime: 'Landsat-9 Thermal Sensor (42 mins ago)',
    constellation: 'Landsat-9 Thermal',
    cloudCoverPct: 0.4,
    resolutionMeters: 15
  },
  'zone-andalusia-3': {
    zoneId: 'zone-andalusia-3',
    timestamp: '2027-01-14T09:15:00Z',
    ndviIndex: 0.58,
    thermalSurfaceTempC: 34.6,
    droughtStressRating: 'Moderate',
    anomalyScore: -5.1,
    satellitePassTime: 'PlanetScope Daily (1 hr ago)',
    constellation: 'PlanetScope',
    cloudCoverPct: 4.8,
    resolutionMeters: 3
  },
  'zone-murray-7': {
    zoneId: 'zone-murray-7',
    timestamp: '2027-01-14T08:30:00Z',
    ndviIndex: 0.49,
    thermalSurfaceTempC: 38.1,
    droughtStressRating: 'Moderate',
    anomalyScore: -12.3,
    satellitePassTime: 'Sentinel-2 Orbit 089 (2 hrs ago)',
    constellation: 'Sentinel-2 Multispectral',
    cloudCoverPct: 6.2,
    resolutionMeters: 10
  }
};

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-trad-1',
    name: 'Imperial Basin Valley Feed Co.',
    region: 'Imperial County, CA, USA',
    primaryCrop: 'Alfalfa Hay (Dairy Spec)',
    irrigationMethod: 'Flood / Deep Well Diesel Turbine',
    powerSource: 'High-Grid Carbon Heavy',
    esgScore: 48,
    waterIntensityM3PerTon: 1180,
    carbonIntensityKgCO2ePerTon: 418,
    basePriceUSDPerTon: 322,
    leadTimeDays: 2,
    complianceStatus: 'flagged',
    availableVolumeTons: 85,
    reliabilityRating: 3.8,
    certifications: ['USDA Grade 1'],
    activeContractId: 'CTR-2025-VFC'
  },
  {
    id: 'sup-solar-2',
    name: 'Sonora Solar-Drip Agricultural Collective',
    region: 'Sonora Agri-Zone, Regional Sustainable Hub',
    primaryCrop: 'Alfalfa Hay (Dairy Spec)',
    irrigationMethod: 'Precision Solar Drip & Soil Probes',
    powerSource: '100% On-Farm Solar PV',
    esgScore: 94,
    waterIntensityM3PerTon: 510,
    carbonIntensityKgCO2ePerTon: 142,
    basePriceUSDPerTon: 284,
    leadTimeDays: 3,
    complianceStatus: 'vetted',
    availableVolumeTons: 120,
    reliabilityRating: 4.9,
    certifications: ['Verra VCS Qualified', 'Gold Standard Water Stewardship', 'ISO 14046 Water Footprint']
  },
  {
    id: 'sup-emirates-3',
    name: 'Emirates Desert Silage & Forage Ltd.',
    region: 'Al Ain Bio-Valley, UAE',
    primaryCrop: 'High-Protein Desert Alfalfa & Halophyte Feed',
    irrigationMethod: 'Sub-surface Closed Drip + Condensation Recovery',
    powerSource: '100% On-Farm Solar PV',
    esgScore: 96,
    waterIntensityM3PerTon: 440,
    carbonIntensityKgCO2ePerTon: 115,
    basePriceUSDPerTon: 295,
    leadTimeDays: 4,
    complianceStatus: 'vetted',
    availableVolumeTons: 95,
    reliabilityRating: 4.8,
    certifications: ['UAE Sustainable Agri Protocol', 'Verra VCS Qualified']
  },
  {
    id: 'sup-baja-4',
    name: 'Baja Regenerative Forage Alliance',
    region: 'Baja California Norte Basin',
    primaryCrop: 'Alfalfa Hay & Clover Silage',
    irrigationMethod: 'Smart Drip with Gravity Feed & Solar Pumps',
    powerSource: 'Hybrid Microgrid',
    esgScore: 89,
    waterIntensityM3PerTon: 590,
    carbonIntensityKgCO2ePerTon: 178,
    basePriceUSDPerTon: 289,
    leadTimeDays: 3,
    complianceStatus: 'vetted',
    availableVolumeTons: 150,
    reliabilityRating: 4.7,
    certifications: ['Regenerative Organic Certified', 'Carbon Neutral Certified']
  }
];

export const COMMODITY_MARKETS: MarketCommodityPrice[] = [
  {
    crop: 'Alfalfa Hay (Premium Dairy)',
    spotPriceUSDPerTon: 318.50,
    dayChangePct: +4.8,
    marketTrend: 'bullish',
    primaryExchange: 'Western US Cash Hay Feed / Global Ag Index',
    carbonOffsetSpotUSD: 28.50
  },
  {
    crop: 'Silage Corn (Animal Feed)',
    spotPriceUSDPerTon: 248.20,
    dayChangePct: +1.2,
    marketTrend: 'stable',
    primaryExchange: 'CBOT (Chicago Board of Trade)',
    carbonOffsetSpotUSD: 28.50
  },
  {
    crop: 'Durum Wheat & Semolina',
    spotPriceUSDPerTon: 362.00,
    dayChangePct: -0.8,
    marketTrend: 'bearish',
    primaryExchange: 'Euronext Paris / MATIF',
    carbonOffsetSpotUSD: 28.50
  },
  {
    crop: 'Water Resource & Carbon Credit (VCS VM0042)',
    spotPriceUSDPerTon: 28.50,
    dayChangePct: +7.2,
    marketTrend: 'bullish',
    primaryExchange: 'AirCarbon Exchange (ACX) Abu Dhabi / Dubai',
    carbonOffsetSpotUSD: 28.50
  }
];

export const INITIAL_CARBON_BUNDLES: CarbonCreditBundle[] = [
  {
    id: 'ccb-2027-001',
    batchNumber: 'VCS-WM-2027-0941',
    zoneId: 'zone-dhafra-1',
    zoneName: 'Al-Dhafra High-Efficiency Zone Alpha',
    registryStandard: 'Verra VCS (VM0042)',
    methodology: 'VM0042 Methodology for Improved Agricultural Land Management & Water Abatement',
    waterSavedM3: 42500,
    scope2AvoidedKgCO2e: 18400,
    creditsGeneratedMT: 142.5,
    verificationHash: '0x8f3c71a9e4210d794cb19992b8d002f1a60e34b9',
    auditStatus: 'pending_registry_listing',
    listingExchange: 'Dubai / ACX Carbon Exchange',
    pricePerCreditUSD: 28.50,
    estimatedMarketValueUSD: 4061.25,
    createdDate: '2027-01-14',
    mrvSensorPacket: {
      telemetryPeriod: 'Q4 2026 - Continuous IoT Flow Meter Log',
      flowMetersInspected: 16,
      satelliteCorrelationScore: 0.96,
      thirdPartyAuditor: 'Bureau Veritas Agri-Climate MRV'
    }
  }
];

export const INITIAL_PURCHASE_ORDERS: PurchaseOrderContract[] = [
  {
    id: 'po-2027-8891',
    poNumber: 'PO-2027-8891',
    supplierId: 'sup-solar-2',
    supplierName: 'Sonora Solar-Drip Agricultural Collective',
    cropType: 'Alfalfa Hay (Dairy Spec)',
    quantityTons: 50,
    unitPriceUSD: 284,
    totalCostUSD: 14200,
    costSavingsPct: 11.8,
    co2eAvoidedTons: 13.8,
    waterSavedM3: 33500,
    status: 'drafted',
    createdDate: '2027-01-14T11:28:00Z',
    deliveryWindow: 'Jan 18 - Jan 22, 2027',
    contractClauses: [
      'Clause 4.1: Guaranteed 100% on-farm solar-powered drip irrigation verification via IoT API ledger.',
      'Clause 7.2: Carbon-cap warranty ensuring emissions strictly below 150 kg CO₂e/MT delivered.',
      'Clause 11.4: Fixed climate-risk protected price at $284.00/MT, exempt from heatwave spot surcharges.'
    ],
    executiveBrief: 'Autonomous hedge against Imperial Valley heatwave price surge. Swapping 50 MT from conventional Supplier A to Solar-Drip Supplier B avoids $1,900 in spot penalties and eliminates 13.8 metric tons of Scope 3 supply chain carbon.',
    auditHash: '0x4b7e82cf30981a29d5b741009ce4a331df8432a1'
  }
];

export interface ScenarioDefinition {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  triggerEvent: string;
  zoneId: string;
  initialWaterSpikePct: number;
  initialTempC: number;
  steps: {
    type: 'thought' | 'action' | 'observation' | 'synthesis';
    title: string;
    content: string;
    executionTimeMs: number;
    rawPayload?: Record<string, unknown>;
  }[];
}

export const SCENARIO_LIBRARY: ScenarioDefinition[] = [
  {
    id: 'scenario-dubai-flagship',
    name: 'Dubai World Summit Flagship: Heatwave Alert & Autonomous Sourcing',
    subtitle: 'Step-by-step trigger: Severe heatwave threatens alfalfa crop ➔ Re-routing to Solar-Drip Supplier B ➔ Bundling water carbon credits',
    badge: 'Official Demo Scenario',
    triggerEvent: 'API Telemetry Alert: Extreme 44.8°C Heatwave in Imperial Valley Basin, Water Evaporation ET₀ +42%, Supplier A declaring +15% climate price surcharge',
    zoneId: 'zone-imp-4',
    initialWaterSpikePct: 48,
    initialTempC: 44.8,
    steps: [
      {
        type: 'thought',
        title: 'Perceive: Telemetry Anomaly & Heatwave Ingestion',
        content: 'Received high-priority webhook from Farm Network Zone 4 (Imperial Valley). Ambient temperature reached 44.8°C; Sentinel-2 satellite pass shows thermal infrared surface anomaly (+47.2°C) with negative NDVI deviation (-28.4%). Evapotranspiration ET₀ spiked to 9.8 mm/day. Current primary supplier (Imperial Basin Feed Co.) has logged a 48% surge in water pump requirements, triggering a +15% drought surcharge on pending alfalfa allocations.',
        executionTimeMs: 140,
        rawPayload: {
          sensorAlertId: 'ALERT-IMPERIAL-HEATWAVE-902',
          source: 'Sentinel-2 Multispectral & IoT Farm Hub Node 4',
          ambientTempC: 44.8,
          surfaceThermalTempC: 47.2,
          et0MmDay: 9.8,
          baselineEt0MmDay: 6.9,
          waterSurgePct: 48,
          affectedCrop: 'Alfalfa Hay',
          supplierCurrent: 'Imperial Basin Valley Feed Co.',
          threatLevel: 'CRITICAL_MARGIN_EROSION'
        }
      },
      {
        type: 'action',
        title: 'Execute: Financial Risk & Scope 2/3 Carbon Impact Evaluation',
        content: 'Invoking internal deterministic calculation models: evaluating water cost spike, enterprise operating margin compression, and Scope 2 grid-powered pumping emissions penalty.',
        executionTimeMs: 220,
        rawPayload: {
          action: 'calculate_climate_financial_risk',
          parameters: {
            cropDemandTons: 50,
            contractBasePriceUSD: 322,
            surchargeProjected: 0.15,
            gridPowerEmissionFactorKgPerKwh: 0.42,
            pumpingEnergyPerM3Kwh: 0.85
          }
        }
      },
      {
        type: 'observation',
        title: 'Synthesize Risk: 15% Profit Margin Loss & 18.4 tCO₂e Carbon Liability',
        content: 'Risk calculation confirmed: Maintaining existing contract with Supplier A will increase procurement spend by $2,415 for 50 tons ($370.30/ton spot vs $322/ton baseline), reducing dairy feed margin by 14.8%. Furthermore, grid-powered groundwater turbine pumping will inject 18.4 metric tons of unnecessary Scope 3 carbon into the company ESG ledger.',
        executionTimeMs: 180,
        rawPayload: {
          costIncreaseTotalUSD: 2415.00,
          adjustedUnitPriceUSD: 370.30,
          marginErosionPct: 14.8,
          additionalWaterConsumedM3: 28500,
          scope3CarbonPenaltyKgCO2e: 18400,
          recommendation: 'TRIGGER_AUTONOMOUS_SUPPLIER_REPLACEMENT'
        }
      },
      {
        type: 'thought',
        title: 'Plan: Query Sustainable Supplier Network for Solar-Drip Suppliers',
        content: 'Formulating procurement query: Filter pre-vetted suppliers within 400 km radius with: (1) Minimum 50 tons immediate Alfalfa Hay availability, (2) 100% on-farm solar PV irrigation power, (3) Verified water intensity < 600 m³/ton, (4) Active ESG rating > 85. Ranking matches by net delivered price and avoided carbon intensity.',
        executionTimeMs: 190,
        rawPayload: {
          queryFilter: {
            cropType: 'Alfalfa Hay (Dairy Spec)',
            minVolumeTons: 50,
            powerCriteria: '100% Solar PV / Low Carbon',
            maxWaterIntensityM3Ton: 600,
            minEsgScore: 85
          }
        }
      },
      {
        type: 'action',
        title: 'Execute: API Query to Regional Supplier Compliance Database',
        content: 'Querying external B2B Supplier Registry and verifying real-time inventory and cryptographic MRV audit credentials for sustainable growers.',
        executionTimeMs: 310,
        rawPayload: {
          apiEndpoint: 'https://api.agriorchestrator.io/v2/suppliers/query',
          method: 'POST',
          timestamp: '2027-01-14T11:26:04Z',
          matchesReturned: 3
        }
      },
      {
        type: 'observation',
        title: 'Identify Optimal Match: Sonora Solar-Drip Agricultural Collective',
        content: 'Found 3 compliant suppliers. Top ranked match: "Sonora Solar-Drip Agricultural Collective". Metrics: 120 tons available, $284.00/ton fixed price (saving $38/ton vs baseline and $86.30/ton vs heatwave spot), ESG Score 94/100, 100% solar PV drip irrigation, water intensity 510 m³/ton (56.8% less water than Supplier A). Lead time: 3 days.',
        executionTimeMs: 160,
        rawPayload: {
          selectedSupplierId: 'sup-solar-2',
          supplierName: 'Sonora Solar-Drip Agricultural Collective',
          quotePriceUSDPerTon: 284.00,
          savingsVsSpotUSD: 4315.00,
          carbonAvoidedVsBaselineKgCO2e: 13800,
          waterSavedM3: 33500,
          complianceVerification: 'VERIFIED_GOLD_STANDARD'
        }
      },
      {
        type: 'action',
        title: 'Execute: Generate Purchase Order PO-2027-8891 & Climate-Risk Contract',
        content: 'Generating legally binding B2B Purchase Order PO-2027-8891. Inserting automated climate protection clauses: price ceiling guarantee ($284.00/MT), 100% solar-drip telemetry warranty, and Scope 3 carbon compliance certification.',
        executionTimeMs: 290,
        rawPayload: {
          poNumber: 'PO-2027-8891',
          volumeTons: 50,
          totalCommitmentUSD: 14200.00,
          deliveryWindow: 'Jan 18 - Jan 22, 2027',
          clausesEmbedded: [
            'Solar-Drip Telemetry Warranty',
            'Scope 3 Carbon Invariance Cap (<150 kg CO₂e/MT)',
            'Heatwave Surcharge Exemption'
          ]
        }
      },
      {
        type: 'thought',
        title: 'Plan: Monetize Water Conservation via Verra VCS VM0042 Protocol',
        content: 'Simultaneously cross-referencing our enterprise agricultural network. While Zone 4 experienced extreme heat, Al-Dhafra High-Efficiency Zone Alpha generated 42,500 m³ of verifiable water savings under solar drip stewardship. Standard Verra VCS VM0042 allows bundling these audited water savings with avoided grid pumping into tradeable environmental assets. Calculating monetization potential at current $28.50/tCO₂e carbon offset price.',
        executionTimeMs: 210,
        rawPayload: {
          efficientZone: 'zone-dhafra-1',
          waterSavedM3: 42500,
          scope2AvoidedKgCO2e: 18400,
          targetRegistry: 'Verra VCS (VM0042) / ACX Abu Dhabi-Dubai',
          marketSpotPriceUSD: 28.50
        }
      },
      {
        type: 'action',
        title: 'Execute: Bundle MRV Telemetry & Open Carbon Listing Draft',
        content: 'Bundling cryptographic IoT water flow logs, satellite NDVI correlation index (0.96), and Bureau Veritas audit hash. Opening a pending listing draft on the AirCarbon Exchange (ACX) for 142.5 Verified Water/Carbon Credits.',
        executionTimeMs: 340,
        rawPayload: {
          bundleId: 'VCS-WM-2027-0941',
          creditsMT: 142.5,
          unitListingUSD: 28.50,
          totalValueUSD: 4061.25,
          exchangeTarget: 'AirCarbon Exchange (ACX Dubai/ADGM)',
          cryptographicAuditHash: '0x8f3c71a9e4210d794cb19992b8d002f1a60e34b9',
          status: 'PENDING_REGISTRY_LISTING'
        }
      },
      {
        type: 'synthesis',
        title: 'Autonomous Synthesis: End-to-End Orchestration Finalized',
        content: 'Autonomous orchestration loop completed successfully with zero human delay: (1) Replaced vulnerable flood-irrigated supplier with Sonora Solar-Drip, locking 50 MT alfalfa at $284/ton and saving $4,315 vs spot market risk, (2) Eliminated 13.8 metric tons of Scope 3 supply chain carbon, (3) Minted and drafted listing for $4,061.25 in verified carbon credits from Zone Alpha water savings, (4) Generated executive dispatch for the Corporate Procurement Director.',
        executionTimeMs: 110,
        rawPayload: {
          totalFinancialAdvantageUSD: 8376.25,
          netSpendSavedUSD: 4315.00,
          carbonRevenueCreatedUSD: 4061.25,
          totalCo2AvoidedMT: 32.2,
          totalWaterSavedM3: 76000,
          executionMode: 'FULLY_AUTONOMOUS_CONFIRMED'
        }
      }
    ]
  },
  {
    id: 'scenario-groundwater-quota',
    name: 'Regulatory Quota Curtailment & Automated Valve Throttling',
    subtitle: 'State water authority cuts allocation by 20% ➔ AI shifts irrigation schedules to nighttime & rebalances feed ratios',
    badge: 'Regulatory Event',
    triggerEvent: 'Regulatory Telemetry Feed: Murray-Darling Seasonal Groundwater Quota Curtailment (-20% allocation)',
    zoneId: 'zone-murray-7',
    initialWaterSpikePct: 22,
    initialTempC: 36.1,
    steps: [
      {
        type: 'thought',
        title: 'Perceive: Regulatory Restriction Ingested',
        content: 'Murray-Darling Basin Authority issued an immediate 20% seasonal groundwater extraction cap. Current canal intake on Lot 7 would exceed remaining allotment in 14 days without intervention.',
        executionTimeMs: 130
      },
      {
        type: 'action',
        title: 'Execute: Automated Valve Throttling & Solar Pump Rescheduling',
        content: 'Sending API commands to zone telemetry actuators: Throttling intake valves from 100% to 55%, shifting irrigation timing from peak midday heat to 02:00-06:00 AM window to minimize evaporation loss.',
        executionTimeMs: 250
      },
      {
        type: 'observation',
        title: 'Confirm Actuator Response: Water Flow Reduced by 34%',
        content: 'IoT flow meters report immediate drop in hourly flow rate from 420 m³/hr to 275 m³/hr. Soil moisture sensors indicate zero crop wilt risk due to optimized night-cycle hydration.',
        executionTimeMs: 170
      },
      {
        type: 'synthesis',
        title: 'Compliance Verified: Quota Compliance Restored',
        content: 'Zone water consumption trajectory stabilized within revised state statutory limit. Avoided $12,500 regulatory non-compliance penalty.',
        executionTimeMs: 120
      }
    ]
  }
];
