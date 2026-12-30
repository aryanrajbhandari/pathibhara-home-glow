import { useState } from "react";
import { Building, Calculator, FileText, Hammer, Wrench } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import SectionHeading from "@/components/common/SectionHeading";
import { businessSettings } from "@/data/business";
import {
  breadcrumbStructuredData,
  serviceStructuredData,
} from "@/lib/structuredData";
import BasicProjectDetails from "./cost-estimator/BasicProjectDetails";
import PanelSpecifications from "./cost-estimator/PanelSpecifications";
import AdditionalComponents from "./cost-estimator/AdditionalComponents";
import OtherWorks from "./cost-estimator/OtherWorks";
import TotalCostSummary from "./cost-estimator/TotalCostSummary";
import { CostBreakdown, EstimateData } from "@/types/estimator";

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

  const [showSummary, setShowSummary] = useState(false);
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdown | null>(null);

  const canonical = `${businessSettings.domain}/cost-estimator`;
  const breadcrumbs = [
    { name: "Home", url: `${businessSettings.domain}/` },
    { name: "Cost Estimator", url: canonical },
  ];

  const calculateEstimate = () => {
    const totalArea = estimateData.areaPerStorey * estimateData.numStoreys;

    const panelRates = {
      eps: { "40mm": 300, "50mm": 350, "75mm": 450, "100mm": 550 },
      pu: { "40mm": 550, "50mm": 600, "75mm": 750, "100mm": 850 },
      rockwool: { "40mm": 650, "50mm": 700, "75mm": 850, "100mm": 950 },
    };

    const panelCost =
      totalArea *
      panelRates[estimateData.wallPanelType as keyof typeof panelRates][
        estimateData.panelThickness as keyof typeof panelRates.eps
      ];

    const steelRates = { light: 500, standard: 700, heavy: 900 };
    const structureCost =
      totalArea * steelRates[estimateData.steelStructure as keyof typeof steelRates];

    const foundationRates = { basic: 200, standard: 300, premium: 400 };
    const foundationCost =
      totalArea *
      foundationRates[estimateData.foundationWork as keyof typeof foundationRates];

    const otherWorkRates = { basic: 150, standard: 250, premium: 350 };
    const sanitationCost =
      totalArea * otherWorkRates[estimateData.sanitation as keyof typeof otherWorkRates];
    const electricalCost =
      totalArea * otherWorkRates[estimateData.electrical as keyof typeof otherWorkRates];
    const finishingCost =
      totalArea * otherWorkRates[estimateData.finishing as keyof typeof otherWorkRates];

    const transportationCost = estimateData.transportation === "option_a" ? 25000 : 0;
    const doorCost = estimateData.numDoors * 15000;
    const windowCost = estimateData.windowArea * 800;

    const flooringRates = { none: 0, concrete: 200, composite: 400 };
    const flooringCost =
      totalArea * flooringRates[estimateData.flooringType as keyof typeof flooringRates];

    const staircaseCosts = {
      none: 0,
      "dog-legged": 50000,
      spiral: 75000,
      custom: 100000,
    };
    const staircaseCost =
      staircaseCosts[estimateData.staircaseType as keyof typeof staircaseCosts];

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

    const vat = subtotal * 0.13;
    const grandTotal = subtotal + vat;

    setCostBreakdown({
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
      grandTotal,
    });
    setShowSummary(true);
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

      <section className="bg-beige/55 border-b border-charcoal/10 pt-32 pb-12 md:pt-36 md:pb-16">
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
