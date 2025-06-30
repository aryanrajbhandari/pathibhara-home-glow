import { Download, Share2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CostBreakdown, EstimateData } from '@/types/estimator';

interface TotalCostSummaryProps {
  breakdown: CostBreakdown;
  estimateData: EstimateData;
}

const TotalCostSummary = ({ breakdown }: TotalCostSummaryProps) => {
  const handleDownloadPDF = () => {
    // This would integrate with a PDF generation library
    alert('PDF download feature would be implemented here');
  };

  const handleShare = () => {
    // This would generate a shareable link
    alert('Share feature would be implemented here');
  };

  return (
    <Card className="rounded-xl shadow-lg ring-1 ring-gray-200 bg-white">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold text-gray-800">
          Cost Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Panel Cost:</span>
            <span className="font-medium">NPR {breakdown.panelCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Steel Structure:</span>
            <span className="font-medium">NPR {breakdown.structureCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Foundation:</span>
            <span className="font-medium">NPR {breakdown.foundationCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Sanitation:</span>
            <span className="font-medium">NPR {breakdown.sanitationCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Electrical:</span>
            <span className="font-medium">NPR {breakdown.electricalCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Finishing:</span>
            <span className="font-medium">NPR {breakdown.finishingCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Flooring:</span>
            <span className="font-medium">NPR {breakdown.flooringCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Staircase:</span>
            <span className="font-medium">NPR {breakdown.staircaseCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Doors:</span>
            <span className="font-medium">NPR {breakdown.doorCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Windows:</span>
            <span className="font-medium">NPR {breakdown.windowCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Transportation:</span>
            <span className="font-medium">NPR {breakdown.transportationCost.toLocaleString()}</span>
          </div>
        </div>

        <div className="border-t pt-3 space-y-2">
          <div className="flex justify-between text-md font-medium text-gray-800">
            <span>Subtotal:</span>
            <span>NPR {breakdown.subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>VAT (13%):</span>
            <span>NPR {breakdown.vat.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-2 mt-2">
            <span>Grand Total:</span>
            <span>NPR {breakdown.grandTotal.toLocaleString()}</span>
          </div>
          <div className="text-sm text-gray-500 mt-1">
            Total Area: {breakdown.totalArea} sq.ft
          </div>
        </div>

        <div className="space-y-2 pt-4">
          <Button 
            onClick={handleDownloadPDF}
            className="w-full bg-green-600 hover:bg-green-700 text-white"
            variant="default"
          >
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
          <Button 
            onClick={handleShare}
            className="w-full"
            variant="outline"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share Estimate
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TotalCostSummary;
