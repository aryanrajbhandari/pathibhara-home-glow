
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { EstimateData } from '@/types/estimator';

interface OtherWorksProps {
  data: EstimateData;
  onChange: (data: EstimateData) => void;
}

const OtherWorks = ({ data, onChange }: OtherWorksProps) => {
  const updateField = <K extends keyof EstimateData>(field: K, value: EstimateData[K]) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="foundationWork" className="text-sm font-medium text-gray-700">
          Foundation Work
        </Label>
        <Select value={data.foundationWork} onValueChange={(value) => updateField('foundationWork', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select foundation" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="basic">Basic (NPR 200/sq.ft)</SelectItem>
            <SelectItem value="standard">Standard (NPR 300/sq.ft)</SelectItem>
            <SelectItem value="premium">Premium (NPR 400/sq.ft)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="sanitation" className="text-sm font-medium text-gray-700">
          Sanitation Work
        </Label>
        <Select value={data.sanitation} onValueChange={(value) => updateField('sanitation', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select sanitation" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="basic">Basic (NPR 150/sq.ft)</SelectItem>
            <SelectItem value="standard">Standard (NPR 250/sq.ft)</SelectItem>
            <SelectItem value="premium">Premium (NPR 350/sq.ft)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="electrical" className="text-sm font-medium text-gray-700">
          Electrical Work
        </Label>
        <Select value={data.electrical} onValueChange={(value) => updateField('electrical', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select electrical" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="basic">Basic (NPR 150/sq.ft)</SelectItem>
            <SelectItem value="standard">Standard (NPR 250/sq.ft)</SelectItem>
            <SelectItem value="premium">Premium (NPR 350/sq.ft)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="finishing" className="text-sm font-medium text-gray-700">
          Finishing Work
        </Label>
        <Select value={data.finishing} onValueChange={(value) => updateField('finishing', value)}>
          <SelectTrigger className="h-11">
            <SelectValue placeholder="Select finishing" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="basic">Basic (NPR 150/sq.ft)</SelectItem>
            <SelectItem value="standard">Standard (NPR 250/sq.ft)</SelectItem>
            <SelectItem value="premium">Premium (NPR 350/sq.ft)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="md:col-span-2">
        <div className="space-y-2">
          <Label htmlFor="transportation" className="text-sm font-medium text-gray-700">
            Transportation
          </Label>
          <Select value={data.transportation} onValueChange={(value) => updateField('transportation', value)}>
            <SelectTrigger className="h-11">
              <SelectValue placeholder="Select transportation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="option_a">Standard (NPR 25,000 per unit)</SelectItem>
              <SelectItem value="custom">Custom Quote Required</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default OtherWorks;
