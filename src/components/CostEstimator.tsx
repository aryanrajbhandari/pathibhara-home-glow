import { useEffect, useState } from "react";
import {
  Building,
  Calculator,
  ChevronDown,
  FileText,
  Hammer,
  RotateCcw,
  SlidersHorizontal,
  Wrench,
} from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import SectionHeading from "@/components/common/SectionHeading";
import { businessSettings } from "@/data/business";
import {
  breadcrumbStructuredData,
  serviceStructuredData,
} from "@/lib/structuredData";
import { useEstimatorRates } from "@/services/contentRepository";
import BasicProjectDetails from "./cost-estimator/BasicProjectDetails";
import PanelSpecifications from "./cost-estimator/PanelSpecifications";
import AdditionalComponents from "./cost-estimator/AdditionalComponents";
import OtherWorks from "./cost-estimator/OtherWorks";
import EstimatorRatesEditor from "./cost-estimator/EstimatorRatesEditor";
import TotalCostSummary from "./cost-estimator/TotalCostSummary";
import {
  CostBreakdown,
  EstimateData,
  EstimatorRates,
  mergeEstimatorRates,
} from "@/types/estimator";

const CostEstimator = () => {
  const [estimateData, setEstimateData] = useState<EstimateData>({
    buildingType: "residential",
    buildingStyle: "regular",
    numStoreys: 1,
    areaPerStorey: 1000,
    floorHeight: 10,
    location: "itahari",
    wallPanelType: "eps",
    panelThickness: "50mm",
    panelColor: "white",
    roofPanelType: "eps",
    numDoors: 4,
    windowArea: 200,
    steelStructure: "standard",
    flooringType: "concrete",
    staircaseType: "none",
    foundationWork: "standard",
    sanitation: "standard",
    electrical: "standard",
    finishing: "standard",
    transportation: "option_a",
  });

  const { data: savedRates } = useEstimatorRates();
  const [rates, setRates] = useState<EstimatorRates>(() =>
    mergeEstimatorRates(savedRates)
  );
  const [showRatesEditor, setShowRatesEditor] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdown | null>(null);

  useEffect(() => {
    setRates(mergeEstimatorRates(savedRates));
  }, [savedRates]);

  const canonical = `${businessSettings.domain}/cost-estimator`;
  const breadcrumbs = [
    { name: "Home", url: `${businessSettings.domain}/` },
    { name: "Cost Estimator", url: canonical },
  ];

  const computeBreakdown = (
    data: EstimateData,
    activeRates: EstimatorRates
  ): CostBreakdown => {
    const totalArea = data.areaPerStorey * data.numStoreys;

    const panelCost =
      totalArea *
      activeRates.panelRates[
        data.wallPanelType as keyof typeof activeRates.panelRates
      ][data.panelThickness as keyof typeof activeRates.panelRates.eps];

    const structureCost =
      totalArea *
      activeRates.steelRates[
        data.steelStructure as keyof typeof activeRates.steelRates
      ];

    const foundationCost =
      totalArea *
      activeRates.foundationRates[
        data.foundationWork as keyof typeof activeRates.foundationRates
      ];

    const sanitationCost =
      totalArea *
      activeRates.otherWorkRates[
        data.sanitation as keyof typeof activeRates.otherWorkRates
      ];
    const electricalCost =
      totalArea *
      activeRates.otherWorkRates[
        data.electrical as keyof typeof activeRates.otherWorkRates
      ];
    const finishingCost =
      totalArea *
      activeRates.otherWorkRates[
        data.finishing as keyof typeof activeRates.otherWorkRates
      ];

    const transportationCost =
      data.transportation === "option_a" ? activeRates.transportationCost : 0;
    const doorCost = data.numDoors * activeRates.doorCostPerUnit;
    const windowCost = data.windowArea * activeRates.windowCostPerSqFt;

    const flooringCost =
      totalArea *
      activeRates.flooringRates[
        data.flooringType as keyof typeof activeRates.flooringRates
      ];

    const staircaseCost =
      activeRates.staircaseCosts[
        data.staircaseType as keyof typeof activeRates.staircaseCosts
      ];

    const subtotal =
      panelCost +
      structureCost +
      foundationCost +
      sanitationCost +
      electricalCost +
      finishingCost +
      flooringCost +
      staircaseCost +
      doorCost +
      windowCost +
      transportationCost;

    const vat = subtotal * (activeRates.vatPercent / 100);
    const grandTotal = subtotal + vat;

    return {
      panelCost,
      structureCost,
      foundationCost,
      sanitationCost,
      electricalCost,
      finishingCost,
      flooringCost,
      staircaseCost,
      doorCost,
      windowCost,
      transportationCost,
      totalArea,
      subtotal,
      vat,
      vatPercent: activeRates.vatPercent,
      grandTotal,
    };
  };

  const calculateEstimate = () => {
    setCostBreakdown(computeBreakdown(estimateData, rates));
    setShowSummary(true);
  };

  const handleRatesChange = (nextRates: EstimatorRates) => {
    setRates(nextRates);
    if (showSummary) {
      setCostBreakdown(computeBreakdown(estimateData, nextRates));
    }
  };

  const sections = [
    {
      title: "Basic Project Details",
      icon: Building,
      content: <BasicProjectDetails data={estimateData} onChange={setEstimateData} />,
    },
    {
      title: "Panel Specifications",
      icon: FileText,
      content: <PanelSpecifications data={estimateData} onChange={setEstimateData} />,
    },
    {
      title: "Additional Components",
      icon: Hammer,
      content: <AdditionalComponents data={estimateData} onChange={setEstimateData} />,
    },
    {
      title: "Other Works",
      icon: Wrench,
      content: <OtherWorks data={estimateData} onChange={setEstimateData} />,
    },
  ];

  return (
    <>
      <SEO
        title="SY Panel Cost Estimator"
        description="Estimate indicative SY Panel construction costs for residential and commercial builds in Nepal."
        canonical={canonical}
        structuredData={[
          serviceStructuredData(
            "SY Panel Construction Cost Estimator",
            "Indicative cost estimation tool for SY Panel building projects in Nepal.",
            canonical
          ),
          breadcrumbStructuredData(breadcrumbs),
        ]}
      />

      <section className="bg-beige/55 border-b border-charcoal/10 pt-24 pb-10 md:pt-36 md:pb-16">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Cost Estimator" },
            ]}
          />
          <div className="mt-6 max-w-3xl">
            <SectionHeading
              as="h1"
              eyebrow="Planning Tool"
              title="SY Panel Cost Estimator"
              description="Generate a preliminary construction cost breakdown using baseline assumptions. All unit rates must be confirmed with the workshop before finalizing budgets."
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-12 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <div
                    key={section.title}
                    className="border border-charcoal/12 bg-white p-6 sm:p-8"
                  >
                    <div className="mb-6 flex items-center gap-3 border-b border-charcoal/10 pb-4">
                      <Icon className="h-5 w-5 text-bronze" strokeWidth={1.6} />
                      <h2 className="font-display text-2xl font-normal text-charcoal">
                        {section.title}
                      </h2>
                    </div>
                    {section.content}
                  </div>
                );
              })}
              {/* Editable Unit Prices */}
              <div className="border border-charcoal/12 bg-white">
                <button
                  type="button"
                  onClick={() => setShowRatesEditor((open) => !open)}
                  aria-expanded={showRatesEditor}
                  className="flex w-full items-center justify-between gap-3 p-6 sm:p-8 text-left transition-colors hover:bg-beige/30"
                >
                  <div className="flex items-center gap-3">
                    <SlidersHorizontal className="h-5 w-5 text-bronze shrink-0" strokeWidth={1.6} />
                    <div>
                      <h2 className="font-display text-xl sm:text-2xl font-normal text-charcoal">
                        Edit Unit Prices
                      </h2>
                      <p className="mt-0.5 text-xs text-stone">
                        Customize per sq.ft, door, window, staircase, or VAT rates for this estimate.
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-stone shrink-0 transition-transform duration-200 ${
                      showRatesEditor ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showRatesEditor && (
                  <div className="border-t border-charcoal/10 p-6 sm:p-8 space-y-5">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleRatesChange(mergeEstimatorRates(savedRates))}
                        className="inline-flex items-center gap-1.5 border border-charcoal/20 bg-ivory px-3 py-1.5 text-xs font-medium text-charcoal transition-colors hover:border-bronze hover:text-bronze"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset to Default Prices
                      </button>
                    </div>
                    <EstimatorRatesEditor rates={rates} onChange={handleRatesChange} />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="border border-charcoal/15 bg-beige/55 p-6 text-center">
                <p className="eyebrow mb-2">Estimate</p>
                <h3 className="font-display text-2xl font-normal text-charcoal mb-4">
                  Ready to Calculate?
                </h3>
                <button
                  type="button"
                  onClick={calculateEstimate}
                  className="inline-flex w-full items-center justify-center gap-2 bg-charcoal px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-bronze"
                >
                  <Calculator className="h-4 w-4" />
                  Calculate Estimate
                </button>
              </div>

              {showSummary && costBreakdown && (
                <TotalCostSummary
                  breakdown={costBreakdown}
                  estimateData={estimateData}
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CostEstimator;
