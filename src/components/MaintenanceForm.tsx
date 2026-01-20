import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Plant, MaintenanceActivity } from "@/pages/Index";
import { CheckCircle, AlertCircle, Sprout, Droplets, Scissors, Leaf, Bug, Shovel } from "lucide-react";

interface MaintenanceFormProps {
  plants: Plant[];
  onSubmit: (activityData: Omit<MaintenanceActivity, 'id'>) => void;
}

const activityTypes = [
  { label: 'Watering', icon: Droplets, color: 'bg-blue-500' },
  { label: 'Pruning', icon: Scissors, color: 'bg-green-500' },
  { label: 'Fertilizing', icon: Leaf, color: 'bg-yellow-500' },
  { label: 'Pest Control', icon: Bug, color: 'bg-red-500' },
  { label: 'Repotting', icon: Shovel, color: 'bg-orange-500' },
];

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
      newErrors.activity = 'Activity is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const activityDate = new Date(formData.date);
      const today = new Date();
      if (activityDate > today) {
        newErrors.date = 'Date cannot be in the future';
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

  const selectedPlant = plants.find(p => p.id === formData.plantId);

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="plantId" className="text-sm font-medium">Select Plant</Label>
            <select
              id="plantId"
              value={formData.plantId}
              onChange={(e) => handleInputChange('plantId', e.target.value)}
              className={`mt-1.5 w-full h-11 px-3 border rounded-lg bg-background text-sm transition-all focus:ring-2 focus:ring-primary/20 ${
                errors.plantId ? 'border-destructive' : 'border-input focus:border-primary'
              }`}
            >
              <option value="">Choose a plant...</option>
              {plants.map((plant) => (
                <option key={plant.id} value={plant.id}>
                  {plant.name} ({plant.type})
                </option>
              ))}
            </select>
            {errors.plantId && (
              <p className="text-destructive text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.plantId}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="date" className="text-sm font-medium">Activity Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => handleInputChange('date', e.target.value)}
              className={`mt-1.5 h-11 ${errors.date ? 'border-destructive' : ''}`}
            />
            {errors.date && (
              <p className="text-destructive text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.date}
              </p>
            )}
          </div>
        </div>

        {selectedPlant && (
          <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20 animate-scale-in">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md ${
                  selectedPlant.type === 'indoor' ? 'gradient-primary' : 'gradient-accent'
                }`}>
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{selectedPlant.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {selectedPlant.type} • Planted: {new Date(selectedPlant.datePlanted).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Activity Buttons */}
        <div>
          <Label className="text-sm font-medium mb-3 block">Quick Select Activity</Label>
          <div className="flex flex-wrap gap-2">
            {activityTypes.map((type) => (
              <Button
                key={type.label}
                type="button"
                variant={formData.activity === type.label ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleInputChange('activity', type.label)}
                className={`transition-all duration-300 ${
                  formData.activity === type.label 
                    ? 'gradient-primary text-white shadow-md' 
                    : 'hover:border-primary hover:text-primary'
                }`}
              >
                <type.icon className="w-4 h-4 mr-1.5" />
                {type.label}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <Label htmlFor="activity" className="text-sm font-medium">Or Type Activity</Label>
          <Input
            id="activity"
            value={formData.activity}
            onChange={(e) => handleInputChange('activity', e.target.value)}
            placeholder="e.g., Watering, Fertilizing, Pruning"
            className={`mt-1.5 h-11 ${errors.activity ? 'border-destructive' : ''}`}
          />
          {errors.activity && (
            <p className="text-destructive text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.activity}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="notes" className="text-sm font-medium">Notes (Optional)</Label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            placeholder="Additional notes or observations..."
            className="mt-1.5 w-full p-3 border border-input rounded-lg h-24 resize-none text-sm bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>

        <Button 
          type="submit" 
          className="w-full h-12 gradient-primary text-white shadow-lg shadow-primary/30 hover:shadow-xl transition-all duration-300 hover-lift text-base font-medium"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          Log Activity
        </Button>
      </form>
    </div>
  );
};

export default MaintenanceForm;
