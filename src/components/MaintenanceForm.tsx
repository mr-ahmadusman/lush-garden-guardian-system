import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Plant, MaintenanceActivity } from "@/pages/Index";
import { CheckCircle, AlertCircle, Leaf, Calendar, FileText, Settings } from "lucide-react";

interface MaintenanceFormProps {
  plants: Plant[];
  onSubmit: (activityData: Omit<MaintenanceActivity, 'id'>) => void;
}

const MaintenanceForm: React.FC<MaintenanceFormProps> = ({ plants, onSubmit }) => {
  const [formData, setFormData] = useState({
    plantId: '',
    activity: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.plantId) {
      newErrors.plantId = 'Please select a plant';
    }

    if (!formData.activity.trim()) {
      newErrors.activity = 'Activity description is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const activityDate = new Date(formData.date);
      const today = new Date();
      if (activityDate > today) {
        newErrors.date = 'Activity date cannot be in the future';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({
        plantId: formData.plantId,
        activity: formData.activity.trim(),
        date: formData.date,
        notes: formData.notes.trim(),
      });
      
      // Reset form
      setFormData({
        plantId: '',
        activity: '',
        date: new Date().toISOString().split('T')[0],
        notes: '',
      });
      setErrors({});
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const getSelectedPlantInfo = () => {
    const selectedPlant = plants.find(p => p.id === formData.plantId);
    if (!selectedPlant) return null;
    
    return selectedPlant;
  };

  const selectedPlant = getSelectedPlantInfo();

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="plantId" className="text-base font-inter font-medium text-gray-800">
              Select Plant *
            </Label>
            <div className="relative">
              <select
                id="plantId"
                value={formData.plantId}
                onChange={(e) => handleInputChange('plantId', e.target.value)}
                className={`w-full p-4 border-2 rounded-xl font-inter bg-white shadow-sm transition-all duration-200 focus:ring-4 focus:ring-emerald-100 ${
                  errors.plantId ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-emerald-500'
                }`}
              >
                <option value="">Choose a plant from your nursery...</option>
                {plants.map((plant) => (
                  <option key={plant.id} value={plant.id}>
                    {plant.name} ({plant.type})
                  </option>
                ))}
              </select>
              <Leaf className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
            {errors.plantId && (
              <div className="flex items-center gap-2 text-red-500 text-sm font-inter">
                <AlertCircle className="w-4 h-4" />
                {errors.plantId}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="text-base font-inter font-medium text-gray-800">
              Activity Date *
            </Label>
            <div className="relative">
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                className={`h-14 pl-12 font-inter text-base border-2 rounded-xl transition-all duration-200 focus:ring-4 focus:ring-emerald-100 ${
                  errors.date ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-emerald-500'
                }`}
              />
              <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
            {errors.date && (
              <div className="flex items-center gap-2 text-red-500 text-sm font-inter">
                <AlertCircle className="w-4 h-4" />
                {errors.date}
              </div>
            )}
          </div>
        </div>

        {selectedPlant && (
          <Card className="bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-playfair font-semibold text-xl text-emerald-800">Selected Plant Details</h4>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white/70 p-3 rounded-lg">
                  <span className="font-inter font-medium text-gray-700 text-sm">Name:</span>
                  <p className="font-playfair font-semibold text-emerald-800">{selectedPlant.name}</p>
                </div>
                <div className="bg-white/70 p-3 rounded-lg">
                  <span className="font-inter font-medium text-gray-700 text-sm">Type:</span>
                  <p className="font-inter font-semibold text-emerald-800 capitalize">{selectedPlant.type}</p>
                </div>
                <div className="bg-white/70 p-3 rounded-lg">
                  <span className="font-inter font-medium text-gray-700 text-sm">Planted:</span>
                  <p className="font-inter font-semibold text-emerald-800">{new Date(selectedPlant.datePlanted).toLocaleDateString()}</p>
                </div>
                <div className="bg-white/70 p-3 rounded-lg">
                  <span className="font-inter font-medium text-gray-700 text-sm">Temperature:</span>
                  <p className="font-inter font-semibold text-emerald-800">{selectedPlant.minTemperature}°C - {selectedPlant.maxTemperature}°C</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-2">
          <Label htmlFor="activity" className="text-base font-inter font-medium text-gray-800">
            Maintenance Activity *
          </Label>
          <div className="relative">
            <Input
              id="activity"
              value={formData.activity}
              onChange={(e) => handleInputChange('activity', e.target.value)}
              placeholder="e.g., Watering, Fertilizing, Pruning, Repotting, Pest Control"
              className={`h-14 pl-12 font-inter text-base border-2 rounded-xl transition-all duration-200 focus:ring-4 focus:ring-emerald-100 ${
                errors.activity ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-emerald-500'
              }`}
            />
            <Settings className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {errors.activity && (
            <div className="flex items-center gap-2 text-red-500 text-sm font-inter">
              <AlertCircle className="w-4 h-4" />
              {errors.activity}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes" className="text-base font-inter font-medium text-gray-800">
            Additional Notes & Observations
          </Label>
          <div className="relative">
            <textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              placeholder="Optional detailed notes about the maintenance activity, observations, or special instructions..."
              className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl h-32 resize-none font-inter text-base focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all duration-200"
            />
            <FileText className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
          </div>
        </div>

        <Button 
          type="submit" 
          className="w-full h-14 bg-gradient-primary text-white font-inter font-semibold text-lg rounded-xl shadow-lg hover:shadow-premium transition-all duration-300 hover:scale-105"
        >
          <CheckCircle className="w-5 h-5 mr-3" />
          Log Maintenance Activity
        </Button>
      </form>
    </div>
  );
};

export default MaintenanceForm;
