import { useState } from 'react';
import { Calculator, Building, Hammer, Wrench, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import SEO from './SEO';
import { serviceStructuredData, breadcrumbStructuredData } from '../lib/structuredData';
import BasicProjectDetails from './cost-estimator/BasicProjectDetails';
import PanelSpecifications from './cost-estimator/PanelSpecifications';
import AdditionalComponents from './cost-estimator/AdditionalComponents';
import OtherWorks from './cost-estimator/OtherWorks';
import TotalCostSummary from './cost-estimator/TotalCostSummary';
import Footer from './Footer';
import Header from '@/components/Header';
import { EstimateData, CostBreakdown } from '../types/estimator';

const CostEstimator = () => {
  const [estimateData, setEstimateData] = useState<EstimateData>({
    buildingType: 'residential',
    buildingStyle: 'regular',
    numStoreys: 1,
    areaPerStorey: 1000,
    floorHeight: 10,
    location: 'kathmandu',
    wallPanelType: 'eps',
    panelThickness: '50mm',
    panelColor: 'white',
    roofPanelType: 'eps',
    numDoors: 4,
    windowArea: 200,
    steelStructure: 'standard',
    flooringType: 'concrete',
    staircaseType: 'none',
    foundationWork: 'standard',
    sanitation: 'standard',
    electrical: 'standard',
    finishing: 'standard',
    transportation: 'option_a'
  });

  const [showSummary, setShowSummary] = useState(false);
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdown | null>(null);

  const breadcrumbs = [
    { name: 'Home', url: 'https://www.pathibharahome.com.np/' },
    { name: 'Cost Estimator', url: 'https://www.pathibharahome.com.np/cost-estimator' }
  ];

  const calculateEstimate = () => {
    const totalArea = estimateData.areaPerStorey * estimateData.numStoreys;
    
    // Panel costs
    const panelRates = {
      'eps': { '40mm': 300, '50mm': 350, '75mm': 450, '100mm': 550 },
      'pu': { '40mm': 550, '50mm': 600, '75mm': 750, '100mm': 850 },
      'rockwool': { '40mm': 650, '50mm': 700, '75mm': 850, '100mm': 950 }
    };
    
    const panelCost = totalArea * panelRates[estimateData.wallPanelType as keyof typeof panelRates][estimateData.panelThickness as keyof typeof panelRates.eps];
    
    // Steel structure costs
    const steelRates = { light: 500, standard: 700, heavy: 900 };
    const structureCost = totalArea * steelRates[estimateData.steelStructure as keyof typeof steelRates];
    
    // Foundation costs
    const foundationRates = { basic: 200, standard: 300, premium: 400 };
    const foundationCost = totalArea * foundationRates[estimateData.foundationWork as keyof typeof foundationRates];
    
    // Other work costs
    const otherWorkRates = { basic: 150, standard: 250, premium: 350 };
    const sanitationCost = totalArea * otherWorkRates[estimateData.sanitation as keyof typeof otherWorkRates];
    const electricalCost = totalArea * otherWorkRates[estimateData.electrical as keyof typeof otherWorkRates];
    const finishingCost = totalArea * otherWorkRates[estimateData.finishing as keyof typeof otherWorkRates];
    
    // Transportation cost
    const transportationCost = estimateData.transportation === 'option_a' ? 25000 : 0;
    
    // Additional components
    const doorCost = estimateData.numDoors * 15000;
    const windowCost = estimateData.windowArea * 800;
    
    // Flooring cost
    const flooringRates = { none: 0, concrete: 200, composite: 400 };
    const flooringCost = totalArea * flooringRates[estimateData.flooringType as keyof typeof flooringRates];
    
    // Staircase cost
    const staircaseCosts = { none: 0, 'dog-legged': 50000, spiral: 75000, custom: 100000 };
    const staircaseCost = staircaseCosts[estimateData.staircaseType as keyof typeof staircaseCosts];
    
    const subtotal = panelCost + structureCost + foundationCost + sanitationCost + 
                 electricalCost + finishingCost + flooringCost + staircaseCost + 
                 doorCost + windowCost + transportationCost;

    const vat = subtotal * 0.13;
    const grandTotal = subtotal + vat;

    const breakdown: CostBreakdown = {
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
    };
    
    setCostBreakdown(breakdown);
    setShowSummary(true);
  };

  return (
    <>
      <SEO 
        title="Cost Estimator"
        description="Free SY Panel construction cost estimator. Calculate building costs for residential and commercial projects in Nepal. Get instant estimates for panels, steel structure, foundation, and more."
        canonical="https://www.pathibharahome.com.np/cost-estimator"
        keywords="cost estimator, SY Panel, construction cost, building estimate, Nepal construction, panel pricing, steel structure cost"
        structuredData={[
          serviceStructuredData(
            "SY Panel Construction Cost Estimator",
            "Professional cost estimation tool for SY Panel construction projects in Nepal"
          ),
          breadcrumbStructuredData(breadcrumbs)
        ]}
      />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Header />
        
        {/* Page Header */}
        <div className="bg-white shadow-sm border-b pt-24 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
              <img 
                src="/favicon.ico" 
                alt="Pathibhara Home Decoration Logo" 
                className="h-12 w-auto"
              />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Construction Cost Estimator for SY Panel</h1>
                <p className="text-md text-gray-600 mt-1">by Pathibhara Home Decoration</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Basic Project Details */}
              <Card className="rounded-xl shadow-md ring-1 ring-gray-200">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">
                    <Building className="h-5 w-5 text-blue-600" />
                    Basic Project Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <BasicProjectDetails 
                    data={estimateData} 
                    onChange={setEstimateData} 
                  />
                </CardContent>
              </Card>

              {/* Panel Specifications */}
              <Card className="rounded-xl shadow-md ring-1 ring-gray-200">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">
                    <FileText className="h-5 w-5 text-green-600" />
                    Panel Specifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <PanelSpecifications 
                    data={estimateData} 
                    onChange={setEstimateData} 
                  />
                </CardContent>
              </Card>

              {/* Additional Components */}
              <Card className="rounded-xl shadow-md ring-1 ring-gray-200">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">
                    <Hammer className="h-5 w-5 text-orange-600" />
                    Additional Components
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <AdditionalComponents 
                    data={estimateData} 
                    onChange={setEstimateData} 
                  />
                </CardContent>
              </Card>

              {/* Other Works */}
              <Card className="rounded-xl shadow-md ring-1 ring-gray-200">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">
                    <Wrench className="h-5 w-5 text-purple-600" />
                    Other Works
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <OtherWorks 
                    data={estimateData} 
                    onChange={setEstimateData} 
                  />
                </CardContent>
              </Card>
            </div>

            {/* Sidebar with Calculate Button and Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                <Card className="rounded-xl shadow-lg ring-1 ring-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Ready to Calculate?</h3>
                    <Button 
                      onClick={calculateEstimate}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                      size="lg"
                    >
                      <Calculator className="h-5 w-5 mr-2" />
                      Calculate Estimate
                    </Button>
                  </CardContent>
                </Card>

                {showSummary && costBreakdown && (
                  <TotalCostSummary 
                    breakdown={costBreakdown}
                    estimateData={estimateData}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default CostEstimator;
