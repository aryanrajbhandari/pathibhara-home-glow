
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { EstimateData } from '@/types/estimator';

interface BasicProjectDetailsProps {
  data: EstimateData;
  onChange: (data: EstimateData) => void;
}

const BasicProjectDetails = ({ data, onChange }: BasicProjectDetailsProps) => {
  const updateField = <K extends keyof EstimateData>(field: K, value: EstimateData[K]) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="buildingType" className="text-sm font-medium text-gray-700">
          Building Type
        </Label>
        <Select value={data.buildingType} onValueChange={(value) => updateField('buildingType', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select building type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="residential">Residential</SelectItem>
            <SelectItem value="commercial">Commercial</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="buildingStyle" className="text-sm font-medium text-gray-700">
          Building Style
        </Label>
        <Select value={data.buildingStyle} onValueChange={(value) => updateField('buildingStyle', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select building style" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="regular">Regular</SelectItem>
            <SelectItem value="villa">Villa</SelectItem>
            <SelectItem value="prefab_modern">Prefab Modern</SelectItem>
            <SelectItem value="custom">Custom</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="numStoreys" className="text-sm font-medium text-gray-700">
          Number of Storeys
        </Label>
        <Select value={data.numStoreys.toString()} onValueChange={(value) => updateField('numStoreys', parseInt(value))}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select storeys" />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4, 5].map((num) => (
              <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="areaPerStorey" className="text-sm font-medium text-gray-700">
          Area per Storey (sq.ft)
        </Label>
        <Input
          id="areaPerStorey"
          type="number"
          value={data.areaPerStorey}
          onChange={(e) => updateField('areaPerStorey', parseInt(e.target.value) || 0)}
          className="h-11"
          placeholder="1000"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="floorHeight" className="text-sm font-medium text-gray-700">
          Floor Height (feet)
        </Label>
        <Input
          id="floorHeight"
          type="number"
          value={data.floorHeight}
          onChange={(e) => updateField('floorHeight', parseInt(e.target.value) || 0)}
          className="h-11"
          placeholder="10"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="location" className="text-sm font-medium text-gray-700">
          Location
        </Label>
        <Select value={data.location} onValueChange={(value) => updateField('location', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="itahari">Itahari</SelectItem>
            <SelectItem value="dharan">Dharan</SelectItem>
            <SelectItem value="chitwan">Chitwan</SelectItem>
            <SelectItem value="butwal">Butwal</SelectItem>
            <SelectItem value="biratnagar">Biratnagar</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="md:col-span-2 mt-4 p-4 bg-ivory border border-charcoal/15">
        <div className="text-sm text-charcoal">
          <strong>Total Area:</strong> {data.areaPerStorey * data.numStoreys} sq.ft
        </div>
      </div>
    </div>
  );
};

export default BasicProjectDetails;
