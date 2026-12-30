import { Printer, MessageCircle, Copy, Check } from "lucide-react";
import { useState } from "react";
import { CostBreakdown, EstimateData } from "@/types/estimator";
import { buildWhatsAppUrl } from "@/data/business";

interface TotalCostSummaryProps {
  breakdown: CostBreakdown;
  estimateData: EstimateData;
}

const TotalCostSummary = ({ breakdown, estimateData }: TotalCostSummaryProps) => {
  const [copied, setCopied] = useState(false);

  const summaryRows = [
    { label: "Panel Cost", value: breakdown.panelCost },
    { label: "Steel Structure", value: breakdown.structureCost },
    { label: "Foundation", value: breakdown.foundationCost },
    { label: "Sanitation", value: breakdown.sanitationCost },
    { label: "Electrical", value: breakdown.electricalCost },
    { label: "Finishing", value: breakdown.finishingCost },
    { label: "Flooring", value: breakdown.flooringCost },
    { label: "Staircase", value: breakdown.staircaseCost },
    { label: "Doors", value: breakdown.doorCost },
    { label: "Windows", value: breakdown.windowCost },
    { label: "Transportation", value: breakdown.transportationCost },
  ];

  const buildShareText = () =>
    [
      "SY Panel Cost Estimate Summary",
      `Total Area: ${breakdown.totalArea.toLocaleString()} sq.ft (${estimateData.numStoreys} storey)`,
      `Wall Panel: ${estimateData.wallPanelType.toUpperCase()} (${estimateData.panelThickness})`,
      `Subtotal: NPR ${breakdown.subtotal.toLocaleString()}`,
      `VAT (${breakdown.vatPercent}%): NPR ${Math.round(breakdown.vat).toLocaleString()}`,
      `Grand Total: NPR ${Math.round(breakdown.grandTotal).toLocaleString()}`,
      "Note: Indicative estimate only; final quote requires site inspection.",
    ].join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildShareText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="border border-charcoal/15 bg-white p-6 sm:p-7">
      <p className="eyebrow mb-1">Indicative Summary</p>
      <h3 className="font-display text-2xl font-normal text-charcoal mb-5">
        Cost Breakdown
      </h3>

      <div className="space-y-2.5 text-sm">
        {summaryRows.map((row) => (
          <div key={row.label} className="flex justify-between gap-3">
            <span className="text-stone">{row.label}</span>
            <span className="font-medium text-charcoal tabular-nums">
              NPR {row.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-2 border-t border-charcoal/15 pt-4">
        <div className="flex justify-between text-sm font-medium text-charcoal">
          <span>Subtotal</span>
          <span className="tabular-nums">NPR {breakdown.subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm text-stone">
          <span>VAT ({breakdown.vatPercent}%)</span>
          <span className="tabular-nums">NPR {Math.round(breakdown.vat).toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-baseline border-t border-charcoal/15 pt-3 mt-2">
          <span className="font-display text-xl text-charcoal">Grand Total</span>
          <span className="font-display text-2xl text-bronze tabular-nums">
            NPR {Math.round(breakdown.grandTotal).toLocaleString()}
          </span>
        </div>
        <p className="text-xs text-stone pt-1">
          Total Area: {breakdown.totalArea.toLocaleString()} sq.ft
        </p>
      </div>

      <p className="mt-4 border-l-2 border-bronze/60 bg-ivory px-3 py-2 text-xs leading-relaxed text-stone">
        Preliminary estimate using baseline rates from the previous calculator. Confirm current material rates and site conditions before budgeting.
      </p>

      <div className="mt-5 space-y-2.5">
        <a
          href={buildWhatsAppUrl(buildShareText())}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 bg-charcoal px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-bronze"
        >
          <MessageCircle className="h-4 w-4" />
          Discuss on WhatsApp
        </a>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-1.5 border border-charcoal/20 px-3 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-charcoal transition-colors hover:border-charcoal"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 border border-charcoal/20 px-3 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-charcoal transition-colors hover:border-charcoal"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-bronze" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TotalCostSummary;
