import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { X, Sprout, Home, TreePine } from "lucide-react";
import { Plant } from "@/pages/Index";

interface PlantFormProps {
  plant?: Plant | null;
  onSubmit: (plantData: Omit<Plant, 'id'>) => void;
  onClose: () => void;
}

const PlantForm: React.FC<PlantFormProps> = ({ plant, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'indoor' as 'indoor' | 'outdoor',
    datePlanted: '',
    minTemperature: '',
    maxTemperature: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (plant) {
      setFormData({
        name: plant.name,
        type: plant.type,
        datePlanted: plant.datePlanted,
        minTemperature: plant.minTemperature.toString(),
        maxTemperature: plant.maxTemperature.toString(),
      });
    }
  }, [plant]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Plant name is required';
    }

    if (!formData.datePlanted) {
      newErrors.datePlanted = 'Planting date is required';
    } else {
      const plantedDate = new Date(formData.datePlanted);
      const today = new Date();
      if (plantedDate > today) {
        newErrors.datePlanted = 'Date cannot be in the future';
      }
    }

    const minTemp = parseFloat(formData.minTemperature);
    const maxTemp = parseFloat(formData.maxTemperature);

    if (!formData.minTemperature || isNaN(minTemp)) {
      newErrors.minTemperature = 'Required';
    }

    if (!formData.maxTemperature || isNaN(maxTemp)) {
      newErrors.maxTemperature = 'Required';
    }

    if (!isNaN(minTemp) && !isNaN(maxTemp) && minTemp >= maxTemp) {
      newErrors.maxTemperature = 'Must be greater than min';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({
        name: formData.name.trim(),
        type: formData.type,
        datePlanted: formData.datePlanted,
        minTemperature: parseFloat(formData.minTemperature),
        maxTemperature: parseFloat(formData.maxTemperature),
      });
      onClose();
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <Card className="w-full max-w-md shadow-lg animate-scale-in">
        <CardHeader className="border-b border-border">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                <Sprout className="w-4 h-4 text-primary" />
              </div>
              <span className="text-lg">{plant ? 'Edit Plant' : 'Add Plant'}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="name" className="text-sm font-medium">Plant Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter plant name"
                className={`mt-1.5 ${errors.name ? 'border-destructive' : ''}`}
              />
              {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <Label className="text-sm font-medium">Plant Type</Label>
              <RadioGroup
                value={formData.type}
                onValueChange={(value) => handleInputChange('type', value)}
                className="flex gap-4 mt-2"
              >
                <div className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition-colors ${
                  formData.type === 'indoor' ? 'border-primary bg-primary/5' : 'border-border'
                }`}>
                  <RadioGroupItem value="indoor" id="indoor" />
                  <Label htmlFor="indoor" className="flex items-center gap-2 cursor-pointer">
                    <Home className="w-4 h-4 text-blue-600" />
                    Indoor
                  </Label>
                </div>
                <div className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition-colors ${
                  formData.type === 'outdoor' ? 'border-primary bg-primary/5' : 'border-border'
                }`}>
                  <RadioGroupItem value="outdoor" id="outdoor" />
                  <Label htmlFor="outdoor" className="flex items-center gap-2 cursor-pointer">
                    <TreePine className="w-4 h-4 text-green-600" />
                    Outdoor
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="datePlanted" className="text-sm font-medium">Date Planted</Label>
              <Input
                id="datePlanted"
                type="date"
                value={formData.datePlanted}
                onChange={(e) => handleInputChange('datePlanted', e.target.value)}
                className={`mt-1.5 ${errors.datePlanted ? 'border-destructive' : ''}`}
              />
              {errors.datePlanted && <p className="text-destructive text-xs mt-1">{errors.datePlanted}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="minTemperature" className="text-sm font-medium">Min Temp (°C)</Label>
                <Input
                  id="minTemperature"
                  type="number"
                  value={formData.minTemperature}
                  onChange={(e) => handleInputChange('minTemperature', e.target.value)}
                  placeholder="15"
                  className={`mt-1.5 ${errors.minTemperature ? 'border-destructive' : ''}`}
                />
                {errors.minTemperature && <p className="text-destructive text-xs mt-1">{errors.minTemperature}</p>}
              </div>

              <div>
                <Label htmlFor="maxTemperature" className="text-sm font-medium">Max Temp (°C)</Label>
                <Input
                  id="maxTemperature"
                  type="number"
                  value={formData.maxTemperature}
                  onChange={(e) => handleInputChange('maxTemperature', e.target.value)}
                  placeholder="25"
                  className={`mt-1.5 ${errors.maxTemperature ? 'border-destructive' : ''}`}
                />
                {errors.maxTemperature && <p className="text-destructive text-xs mt-1">{errors.maxTemperature}</p>}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
                {plant ? 'Update' : 'Add Plant'}
              </Button>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlantForm;
