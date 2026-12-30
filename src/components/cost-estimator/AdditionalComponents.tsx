
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { EstimateData } from '@/types/estimator';

interface AdditionalComponentsProps {
  data: EstimateData;
  onChange: (data: EstimateData) => void;
}

const AdditionalComponents = ({ data, onChange }: AdditionalComponentsProps) => {
  const updateField = <K extends keyof EstimateData>(field: K, value: EstimateData[K]) => {
    onChange({ ...data, [field]: value });
  };

  const steelRates = { light: 500, standard: 700, heavy: 900 };
  const currentSteelRate = steelRates[data.steelStructure as keyof typeof steelRates] || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="numDoors" className="text-sm font-medium text-gray-700">
          Number of Doors
        </Label>
        <Input
          id="numDoors"
          type="number"
          value={data.numDoors}
          onChange={(e) => updateField('numDoors', parseInt(e.target.value) || 0)}
          className="h-11"
          placeholder="4"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="windowArea" className="text-sm font-medium text-gray-700">
          Window Area (sq.ft)
        </Label>
        <Input
          id="windowArea"
          type="number"
          value={data.windowArea}
          onChange={(e) => updateField('windowArea', parseInt(e.target.value) || 0)}
          className="h-11"
          placeholder="200"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="steelStructure" className="text-sm font-medium text-gray-700">
          Steel Structure
        </Label>
        <Select value={data.steelStructure} onValueChange={(value) => updateField('steelStructure', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select steel structure" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="light">Light (NPR 500/sq.ft)</SelectItem>
            <SelectItem value="standard">Standard (NPR 700/sq.ft)</SelectItem>
            <SelectItem value="heavy">Heavy (NPR 900/sq.ft)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="flooringType" className="text-sm font-medium text-gray-700">
          Flooring Type
        </Label>
        <Select value={data.flooringType} onValueChange={(value) => updateField('flooringType', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select flooring" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
            <SelectItem value="concrete">Concrete Slab</SelectItem>
            <SelectItem value="composite">Composite Decking</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="md:col-span-2">
        <div className="space-y-2">
          <Label htmlFor="staircaseType" className="text-sm font-medium text-gray-700">
            Staircase Type
          </Label>
          <Select value={data.staircaseType} onValueChange={(value) => updateField('staircaseType', value)}>
            <SelectTrigger className="h-11">
              <SelectValue placeholder="Select staircase" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="dog-legged">Dog-legged (NPR 50,000)</SelectItem>
              <SelectItem value="spiral">Spiral (NPR 75,000)</SelectItem>
              <SelectItem value="custom">Custom (NPR 100,000)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="md:col-span-2 mt-4 p-4 bg-ivory border border-charcoal/15">
        <div className="text-sm text-charcoal">
          <strong>Steel Structure Cost:</strong> NPR {(currentSteelRate * data.areaPerStorey * data.numStoreys).toLocaleString()}
          <br />
          <strong>Door Cost:</strong> NPR {(data.numDoors * 15000).toLocaleString()}
          <br />
          <strong>Window Cost:</strong> NPR {(data.windowArea * 800).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default AdditionalComponents;
