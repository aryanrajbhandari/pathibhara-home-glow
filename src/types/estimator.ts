export type EstimateData = {
  buildingType: string;
  buildingStyle: string;
  numStoreys: number;
  areaPerStorey: number;
  floorHeight: number;
  location: string;
  wallPanelType: string;
  panelThickness: string;
  panelColor: string;
  roofPanelType: string;
  numDoors: number;
  windowArea: number;
  steelStructure: string;
  flooringType: string;
  staircaseType: string;
  foundationWork: string;
  sanitation: string;
  electrical: string;
  finishing: string;
  transportation: string;
};

export type CostBreakdown = {
  panelCost: number;
  structureCost: number;
  foundationCost: number;
  sanitationCost: number;
  electricalCost: number;
  finishingCost: number;
  flooringCost: number;
  staircaseCost: number;
  doorCost: number;
  windowCost: number;
  transportationCost: number;
  totalArea: number;
  subtotal: number;
  vat: number;
  vatPercent: number;
  grandTotal: number;
};

export type PanelThicknessKey = "40mm" | "50mm" | "75mm" | "100mm";
export type PanelTypeKey = "eps" | "pu" | "rockwool";
export type TierKey = "basic" | "standard" | "premium";
export type SteelKey = "light" | "standard" | "heavy";
export type FlooringKey = "none" | "concrete" | "composite";
export type StaircaseKey = "none" | "dog-legged" | "spiral" | "custom";

export type EstimatorRates = {
  panelRates: Record<PanelTypeKey, Record<PanelThicknessKey, number>>;
  steelRates: Record<SteelKey, number>;
  foundationRates: Record<TierKey, number>;
  otherWorkRates: Record<TierKey, number>;
  flooringRates: Record<FlooringKey, number>;
  staircaseCosts: Record<StaircaseKey, number>;
  doorCostPerUnit: number;
  windowCostPerSqFt: number;
  transportationCost: number;
  vatPercent: number;
};

export const DEFAULT_ESTIMATOR_RATES: EstimatorRates = {
  panelRates: {
    eps: { "40mm": 300, "50mm": 350, "75mm": 450, "100mm": 550 },
    pu: { "40mm": 550, "50mm": 600, "75mm": 750, "100mm": 850 },
    rockwool: { "40mm": 650, "50mm": 700, "75mm": 850, "100mm": 950 },
  },
  steelRates: { light: 500, standard: 700, heavy: 900 },
  foundationRates: { basic: 200, standard: 300, premium: 400 },
  otherWorkRates: { basic: 150, standard: 250, premium: 350 },
  flooringRates: { none: 0, concrete: 200, composite: 400 },
  staircaseCosts: { none: 0, "dog-legged": 50000, spiral: 75000, custom: 100000 },
  doorCostPerUnit: 15000,
  windowCostPerSqFt: 800,
  transportationCost: 25000,
  vatPercent: 13,
};

export function mergeEstimatorRates(
  partial?: Partial<EstimatorRates> | null
): EstimatorRates {
  if (!partial) return structuredClone(DEFAULT_ESTIMATOR_RATES);
  return {
    panelRates: {
      eps: { ...DEFAULT_ESTIMATOR_RATES.panelRates.eps, ...partial.panelRates?.eps },
      pu: { ...DEFAULT_ESTIMATOR_RATES.panelRates.pu, ...partial.panelRates?.pu },
      rockwool: {
        ...DEFAULT_ESTIMATOR_RATES.panelRates.rockwool,
        ...partial.panelRates?.rockwool,
      },
    },
    steelRates: { ...DEFAULT_ESTIMATOR_RATES.steelRates, ...partial.steelRates },
    foundationRates: {
      ...DEFAULT_ESTIMATOR_RATES.foundationRates,
      ...partial.foundationRates,
    },
    otherWorkRates: {
      ...DEFAULT_ESTIMATOR_RATES.otherWorkRates,
      ...partial.otherWorkRates,
    },
    flooringRates: {
      ...DEFAULT_ESTIMATOR_RATES.flooringRates,
      ...partial.flooringRates,
    },
    staircaseCosts: {
      ...DEFAULT_ESTIMATOR_RATES.staircaseCosts,
      ...partial.staircaseCosts,
    },
    doorCostPerUnit:
      typeof partial.doorCostPerUnit === "number"
        ? partial.doorCostPerUnit
        : DEFAULT_ESTIMATOR_RATES.doorCostPerUnit,
    windowCostPerSqFt:
      typeof partial.windowCostPerSqFt === "number"
        ? partial.windowCostPerSqFt
        : DEFAULT_ESTIMATOR_RATES.windowCostPerSqFt,
    transportationCost:
      typeof partial.transportationCost === "number"
        ? partial.transportationCost
        : DEFAULT_ESTIMATOR_RATES.transportationCost,
    vatPercent:
      typeof partial.vatPercent === "number"
        ? partial.vatPercent
        : DEFAULT_ESTIMATOR_RATES.vatPercent,
  };
}
