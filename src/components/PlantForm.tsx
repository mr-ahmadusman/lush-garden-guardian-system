
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { X, Leaf, Calendar, Thermometer, Home, TreePine } from "lucide-react";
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
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <Card className="w-full max-w-md lg:max-w-lg shadow-premium border-0 animate-scale-in">
        <CardHeader className="bg-gradient-primary text-white">
          <CardTitle className="flex items-center justify-between font-playfair text-xl lg:text-2xl">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <Leaf className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
              <span>{plant ? 'Edit Plant' : 'Add New Plant'}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20">
              <X className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 lg:p-6">
          <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-6">
            <div>
              <Label htmlFor="name" className="text-base font-inter font-medium text-gray-800 flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-600" />
                Plant Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter plant name"
                className={`mt-2 h-12 border-2 rounded-xl transition-all duration-300 focus:ring-4 focus:ring-emerald-100 ${errors.name ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-emerald-500'}`}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <X className="w-3 h-3" />
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <Label className="text-base font-inter font-medium text-gray-800">Plant Type *</Label>
              <RadioGroup
                value={formData.type}
                onValueChange={(value) => handleInputChange('type', value)}
                className="flex gap-4 mt-3"
              >
                <div className="flex items-center space-x-2 p-3 border-2 border-gray-200 rounded-xl hover:border-emerald-300 transition-all duration-300">
                  <RadioGroupItem value="indoor" id="indoor" className="text-emerald-600" />
                  <Label htmlFor="indoor" className="flex items-center gap-2 cursor-pointer">
                    <Home className="w-4 h-4 text-blue-600" />
                    Indoor
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border-2 border-gray-200 rounded-xl hover:border-emerald-300 transition-all duration-300">
                  <RadioGroupItem value="outdoor" id="outdoor" className="text-emerald-600" />
                  <Label htmlFor="outdoor" className="flex items-center gap-2 cursor-pointer">
                    <TreePine className="w-4 h-4 text-green-600" />
                    Outdoor
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="datePlanted" className="text-base font-inter font-medium text-gray-800 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-600" />
                Date Planted *
              </Label>
              <Input
                id="datePlanted"
                type="date"
                value={formData.datePlanted}
                onChange={(e) => handleInputChange('datePlanted', e.target.value)}
                className={`mt-2 h-12 border-2 rounded-xl transition-all duration-300 focus:ring-4 focus:ring-emerald-100 ${errors.datePlanted ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-emerald-500'}`}
              />
              {errors.datePlanted && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <X className="w-3 h-3" />
                  {errors.datePlanted}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="minTemperature" className="text-base font-inter font-medium text-gray-800 flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-blue-600" />
                  Min Temp (°C) *
                </Label>
                <Input
                  id="minTemperature"
                  type="number"
                  value={formData.minTemperature}
                  onChange={(e) => handleInputChange('minTemperature', e.target.value)}
                  placeholder="e.g., 15"
                  className={`mt-2 h-12 border-2 rounded-xl transition-all duration-300 focus:ring-4 focus:ring-emerald-100 ${errors.minTemperature ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-emerald-500'}`}
                />
                {errors.minTemperature && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <X className="w-3 h-3" />
                    {errors.minTemperature}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="maxTemperature" className="text-base font-inter font-medium text-gray-800 flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-orange-600" />
                  Max Temp (°C) *
                </Label>
                <Input
                  id="maxTemperature"
                  type="number"
                  value={formData.maxTemperature}
                  onChange={(e) => handleInputChange('maxTemperature', e.target.value)}
                  placeholder="e.g., 25"
                  className={`mt-2 h-12 border-2 rounded-xl transition-all duration-300 focus:ring-4 focus:ring-emerald-100 ${errors.maxTemperature ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-emerald-500'}`}
                />
                {errors.maxTemperature && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <X className="w-3 h-3" />
                    {errors.maxTemperature}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button 
                type="submit" 
                className="flex-1 h-12 bg-gradient-primary text-white font-inter font-semibold rounded-xl shadow-lg hover:shadow-premium transition-all duration-300 hover:scale-105"
              >
                {plant ? 'Update Plant' : 'Add Plant'}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                className="h-12 border-2 rounded-xl font-inter font-medium transition-all duration-300 hover:scale-105"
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
