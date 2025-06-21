
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { X } from "lucide-react";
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
        newErrors.datePlanted = 'Planting date cannot be in the future';
      }
    }

    const minTemp = parseFloat(formData.minTemperature);
    const maxTemp = parseFloat(formData.maxTemperature);

    if (!formData.minTemperature || isNaN(minTemp)) {
      newErrors.minTemperature = 'Minimum temperature is required';
    }

    if (!formData.maxTemperature || isNaN(maxTemp)) {
      newErrors.maxTemperature = 'Maximum temperature is required';
    }

    if (!isNaN(minTemp) && !isNaN(maxTemp) && minTemp >= maxTemp) {
      newErrors.maxTemperature = 'Maximum temperature must be greater than minimum temperature';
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
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            {plant ? 'Edit Plant' : 'Add New Plant'}
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Plant Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter plant name"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <Label>Plant Type *</Label>
              <RadioGroup
                value={formData.type}
                onValueChange={(value) => handleInputChange('type', value)}
                className="flex gap-4 mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="indoor" id="indoor" />
                  <Label htmlFor="indoor">Indoor</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="outdoor" id="outdoor" />
                  <Label htmlFor="outdoor">Outdoor</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="datePlanted">Date Planted *</Label>
              <Input
                id="datePlanted"
                type="date"
                value={formData.datePlanted}
                onChange={(e) => handleInputChange('datePlanted', e.target.value)}
                className={errors.datePlanted ? 'border-red-500' : ''}
              />
              {errors.datePlanted && <p className="text-red-500 text-sm mt-1">{errors.datePlanted}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="minTemperature">Min Temperature (°C) *</Label>
                <Input
                  id="minTemperature"
                  type="number"
                  value={formData.minTemperature}
                  onChange={(e) => handleInputChange('minTemperature', e.target.value)}
                  placeholder="e.g., 15"
                  className={errors.minTemperature ? 'border-red-500' : ''}
                />
                {errors.minTemperature && <p className="text-red-500 text-sm mt-1">{errors.minTemperature}</p>}
              </div>

              <div>
                <Label htmlFor="maxTemperature">Max Temperature (°C) *</Label>
                <Input
                  id="maxTemperature"
                  type="number"
                  value={formData.maxTemperature}
                  onChange={(e) => handleInputChange('maxTemperature', e.target.value)}
                  placeholder="e.g., 25"
                  className={errors.maxTemperature ? 'border-red-500' : ''}
                />
                {errors.maxTemperature && <p className="text-red-500 text-sm mt-1">{errors.maxTemperature}</p>}
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1">
                {plant ? 'Update Plant' : 'Add Plant'}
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
