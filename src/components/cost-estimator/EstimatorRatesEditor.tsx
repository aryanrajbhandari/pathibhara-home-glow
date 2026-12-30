import {
  EstimatorRates,
  FlooringKey,
  PanelThicknessKey,
  PanelTypeKey,
  StaircaseKey,
  SteelKey,
  TierKey,
} from "@/types/estimator";

interface EstimatorRatesEditorProps {
  rates: EstimatorRates;
  onChange: (next: EstimatorRates) => void;
}

const inputCls =
  "w-full border border-charcoal/20 bg-white px-3 py-2 text-sm text-charcoal tabular-nums focus:border-bronze focus:outline-none focus:ring-1 focus:ring-bronze";
const labelCls =
  "mb-1 block text-[0.68rem] font-medium uppercase tracking-[0.1em] text-stone";

const panelTypes: { key: PanelTypeKey; label: string }[] = [
  { key: "eps", label: "EPS Panel (NPR / sq.ft)" },
  { key: "pu", label: "PU Panel (NPR / sq.ft)" },
  { key: "rockwool", label: "Rockwool Panel (NPR / sq.ft)" },
];
const thicknesses: PanelThicknessKey[] = ["40mm", "50mm", "75mm", "100mm"];
const tiers: TierKey[] = ["basic", "standard", "premium"];
const steelKeys: SteelKey[] = ["light", "standard", "heavy"];
const flooringKeys: { key: FlooringKey; label: string }[] = [
  { key: "concrete", label: "Concrete (per sq.ft)" },
  { key: "composite", label: "Composite (per sq.ft)" },
];
const staircaseKeys: { key: StaircaseKey; label: string }[] = [
  { key: "dog-legged", label: "Dog-legged (fixed)" },
  { key: "spiral", label: "Spiral (fixed)" },
  { key: "custom", label: "Custom (fixed)" },
];

const toNonNegative = (raw: string): number => {
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : 0;
};

/**
 * Shared unit-rate editor used in both `/admin` (persisted to Supabase)
 * and `/cost-estimator` (for custom quote adjustments).
 */
const EstimatorRatesEditor = ({ rates, onChange }: EstimatorRatesEditorProps) => {
  const updatePanel = (type: PanelTypeKey, thickness: PanelThicknessKey, value: string) => {
    onChange({
      ...rates,
      panelRates: {
        ...rates.panelRates,
        [type]: {
          ...rates.panelRates[type],
          [thickness]: toNonNegative(value),
        },
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Wall Panel Rates */}
      <div className="space-y-4">
        <h3 className="font-display text-lg text-charcoal border-b border-charcoal/10 pb-2">
          Wall Panel Rates
        </h3>
        {panelTypes.map((panel) => (
          <div key={panel.key}>
            <p className="mb-2 text-xs font-medium text-charcoal">{panel.label}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {thicknesses.map((th) => (
                <div key={th}>
                  <label className={labelCls}>{th}</label>
                  <input
                    type="number"
                    min={0}
                    className={inputCls}
                    value={rates.panelRates[panel.key][th]}
                    onChange={(e) => updatePanel(panel.key, th, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Structure & Foundation */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="font-display text-lg text-charcoal border-b border-charcoal/10 pb-2 mb-3">
            Steel Structure (NPR / sq.ft)
          </h3>
          <div className="grid grid-cols-3 gap-2.5">
            {steelKeys.map((k) => (
              <div key={k}>
                <label className={labelCls}>{k}</label>
                <input
                  type="number"
                  min={0}
                  className={inputCls}
                  value={rates.steelRates[k]}
                  onChange={(e) =>
                    onChange({
                      ...rates,
                      steelRates: { ...rates.steelRates, [k]: toNonNegative(e.target.value) },
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg text-charcoal border-b border-charcoal/10 pb-2 mb-3">
            Foundation (NPR / sq.ft)
          </h3>
          <div className="grid grid-cols-3 gap-2.5">
            {tiers.map((t) => (
              <div key={t}>
                <label className={labelCls}>{t}</label>
                <input
                  type="number"
                  min={0}
                  className={inputCls}
                  value={rates.foundationRates[t]}
                  onChange={(e) =>
                    onChange({
                      ...rates,
                      foundationRates: {
                        ...rates.foundationRates,
                        [t]: toNonNegative(e.target.value),
                      },
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Other Works & Flooring */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="font-display text-lg text-charcoal border-b border-charcoal/10 pb-2 mb-3">
            Sanitation / Electrical / Finishing (NPR / sq.ft)
          </h3>
          <div className="grid grid-cols-3 gap-2.5">
            {tiers.map((t) => (
              <div key={t}>
                <label className={labelCls}>{t}</label>
                <input
                  type="number"
                  min={0}
                  className={inputCls}
                  value={rates.otherWorkRates[t]}
                  onChange={(e) =>
                    onChange({
                      ...rates,
                      otherWorkRates: {
                        ...rates.otherWorkRates,
                        [t]: toNonNegative(e.target.value),
                      },
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg text-charcoal border-b border-charcoal/10 pb-2 mb-3">
            Flooring (NPR / sq.ft)
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {flooringKeys.map((f) => (
              <div key={f.key}>
                <label className={labelCls}>{f.label}</label>
                <input
                  type="number"
                  min={0}
                  className={inputCls}
                  value={rates.flooringRates[f.key]}
                  onChange={(e) =>
                    onChange({
                      ...rates,
                      flooringRates: {
                        ...rates.flooringRates,
                        [f.key]: toNonNegative(e.target.value),
                      },
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Staircase & Fixed / Per-Unit Items */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="font-display text-lg text-charcoal border-b border-charcoal/10 pb-2 mb-3">
            Staircase (NPR)
          </h3>
          <div className="grid grid-cols-3 gap-2.5">
            {staircaseKeys.map((s) => (
              <div key={s.key}>
                <label className={labelCls}>{s.label}</label>
                <input
                  type="number"
                  min={0}
                  className={inputCls}
                  value={rates.staircaseCosts[s.key]}
                  onChange={(e) =>
                    onChange({
                      ...rates,
                      staircaseCosts: {
                        ...rates.staircaseCosts,
                        [s.key]: toNonNegative(e.target.value),
                      },
                    })
                  }
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg text-charcoal border-b border-charcoal/10 pb-2 mb-3">
            Doors, Windows, Transport &amp; VAT
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div>
              <label className={labelCls}>Per Door</label>
              <input
                type="number"
                min={0}
                className={inputCls}
                value={rates.doorCostPerUnit}
                onChange={(e) =>
                  onChange({ ...rates, doorCostPerUnit: toNonNegative(e.target.value) })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Window / sq.ft</label>
              <input
                type="number"
                min={0}
                className={inputCls}
                value={rates.windowCostPerSqFt}
                onChange={(e) =>
                  onChange({ ...rates, windowCostPerSqFt: toNonNegative(e.target.value) })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Transport</label>
              <input
                type="number"
                min={0}
                className={inputCls}
                value={rates.transportationCost}
                onChange={(e) =>
                  onChange({ ...rates, transportationCost: toNonNegative(e.target.value) })
                }
              />
            </div>
            <div>
              <label className={labelCls}>VAT (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                step="0.5"
                className={inputCls}
                value={rates.vatPercent}
                onChange={(e) =>
                  onChange({ ...rates, vatPercent: toNonNegative(e.target.value) })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EstimatorRatesEditor;
