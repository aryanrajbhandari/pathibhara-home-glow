
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { EstimateData } from '@/types/estimator';

interface PanelSpecificationsProps {
  data: EstimateData;
  onChange: (data: EstimateData) => void;
}

const PanelSpecifications = ({ data, onChange }: PanelSpecificationsProps) => {
  const updateField = <K extends keyof EstimateData>(field: K, value: EstimateData[K]) => {
    onChange({ ...data, [field]: value });
  };

  const panelRates = {
    'eps': { '40mm': 300, '50mm': 350, '75mm': 450, '100mm': 550 },
    'pu': { '40mm': 550, '50mm': 600, '75mm': 750, '100mm': 850 },
    'rockwool': { '40mm': 650, '50mm': 700, '75mm': 850, '100mm': 950 }
  };

  const currentRate = panelRates[data.wallPanelType as keyof typeof panelRates]?.[data.panelThickness as keyof typeof panelRates.eps] || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="wallPanelType" className="text-sm font-medium text-gray-700">
          Wall Panel Type
        </Label>
        <Select value={data.wallPanelType} onValueChange={(value) => updateField('wallPanelType', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select panel type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="eps">EPS Panel</SelectItem>
            <SelectItem value="pu">PU Panel</SelectItem>
            <SelectItem value="rockwool">Rockwool Panel</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="panelThickness" className="text-sm font-medium text-gray-700">
          Panel Thickness
        </Label>
        <Select value={data.panelThickness} onValueChange={(value) => updateField('panelThickness', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select thickness" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="40mm">40mm</SelectItem>
            <SelectItem value="50mm">50mm</SelectItem>
            <SelectItem value="75mm">75mm</SelectItem>
            <SelectItem value="100mm">100mm</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="panelColor" className="text-sm font-medium text-gray-700">
          Panel Color
        </Label>
        <Select value={data.panelColor} onValueChange={(value) => updateField('panelColor', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select color" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="white">White</SelectItem>
            <SelectItem value="gray">Gray</SelectItem>
            <SelectItem value="blue">Blue</SelectItem>
            <SelectItem value="green">Green</SelectItem>
            <SelectItem value="beige">Beige</SelectItem>
            <SelectItem value="custom">Custom Color</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="roofPanelType" className="text-sm font-medium text-gray-700">
          Roof Panel Type
        </Label>
        <Select value={data.roofPanelType} onValueChange={(value) => updateField('roofPanelType', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select roof panel" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="eps">EPS Panel</SelectItem>
            <SelectItem value="pu">PU Panel</SelectItem>
            <SelectItem value="rockwool">Rockwool Panel</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="md:col-span-2 mt-4 p-4 bg-ivory border border-charcoal/15">
        <div className="text-sm text-charcoal">
          <strong>Current Panel Rate:</strong> NPR {currentRate}/sq.ft
          <br />
          <strong>Estimated Panel Cost:</strong> NPR {(currentRate * data.areaPerStorey * data.numStoreys).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default PanelSpecifications;
