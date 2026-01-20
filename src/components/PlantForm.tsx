import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { X, Sprout, Home, TreePine, Leaf } from "lucide-react";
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
    <div className="fixed inset-0 bg-foreground/30 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <Card className="w-full max-w-md shadow-2xl animate-scale-in bg-white border-0 overflow-hidden">
        <div className="h-1.5 gradient-primary" />
        <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-accent/5">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center shadow-md">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold">{plant ? 'Edit Plant' : 'Add New Plant'}</span>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-accent/10 hover:text-accent">
              <X className="w-5 h-5" />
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
                className={`mt-1.5 h-11 ${errors.name ? 'border-destructive focus-visible:ring-destructive' : 'focus-visible:ring-primary'}`}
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
                <div className={`flex-1 flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                  formData.type === 'indoor' ? 'border-primary bg-primary/5 shadow-md' : 'border-border hover:border-primary/50'
                }`}>
                  <RadioGroupItem value="indoor" id="indoor" className="text-primary" />
                  <Label htmlFor="indoor" className="flex items-center gap-2 cursor-pointer flex-1">
                    <Home className="w-5 h-5 text-primary" />
                    <span className="font-medium">Indoor</span>
                  </Label>
                </div>
                <div className={`flex-1 flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                  formData.type === 'outdoor' ? 'border-accent bg-accent/5 shadow-md' : 'border-border hover:border-accent/50'
                }`}>
                  <RadioGroupItem value="outdoor" id="outdoor" className="text-accent" />
                  <Label htmlFor="outdoor" className="flex items-center gap-2 cursor-pointer flex-1">
                    <TreePine className="w-5 h-5 text-accent" />
                    <span className="font-medium">Outdoor</span>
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
                className={`mt-1.5 h-11 ${errors.datePlanted ? 'border-destructive' : ''}`}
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
                  className={`mt-1.5 h-11 ${errors.minTemperature ? 'border-destructive' : ''}`}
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
                  className={`mt-1.5 h-11 ${errors.maxTemperature ? 'border-destructive' : ''}`}
                />
                {errors.maxTemperature && <p className="text-destructive text-xs mt-1">{errors.maxTemperature}</p>}
              </div>
            </div>

            <div className="flex gap-3 pt-3">
              <Button 
                type="submit" 
                className="flex-1 h-11 gradient-primary text-white shadow-lg shadow-primary/30 hover:shadow-xl transition-all duration-300"
              >
                {plant ? 'Update Plant' : 'Add Plant'}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                className="h-11 px-6 hover:bg-muted"
              >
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
