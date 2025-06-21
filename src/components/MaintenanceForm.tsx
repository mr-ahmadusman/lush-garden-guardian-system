
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Plant, MaintenanceActivity } from "@/pages/Index";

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
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="plantId">Select Plant *</Label>
          <select
            id="plantId"
            value={formData.plantId}
            onChange={(e) => handleInputChange('plantId', e.target.value)}
            className={`w-full p-2 border rounded-md ${errors.plantId ? 'border-red-500' : 'border-gray-300'}`}
          >
            <option value="">Choose a plant...</option>
            {plants.map((plant) => (
              <option key={plant.id} value={plant.id}>
                {plant.name} ({plant.type})
              </option>
            ))}
          </select>
          {errors.plantId && <p className="text-red-500 text-sm mt-1">{errors.plantId}</p>}
        </div>

        {selectedPlant && (
          <Card className="bg-green-50">
            <CardContent className="p-4">
              <h4 className="font-medium text-green-800 mb-2">Selected Plant Details:</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Name:</span> {selectedPlant.name}
                </div>
                <div>
                  <span className="font-medium">Type:</span> {selectedPlant.type}
                </div>
                <div>
                  <span className="font-medium">Planted:</span> {new Date(selectedPlant.datePlanted).toLocaleDateString()}
                </div>
                <div>
                  <span className="font-medium">Temperature Range:</span> {selectedPlant.minTemperature}°C - {selectedPlant.maxTemperature}°C
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div>
          <Label htmlFor="activity">Maintenance Activity *</Label>
          <Input
            id="activity"
            value={formData.activity}
            onChange={(e) => handleInputChange('activity', e.target.value)}
            placeholder="e.g., Watering, Fertilizing, Pruning, Repotting"
            className={errors.activity ? 'border-red-500' : ''}
          />
          {errors.activity && <p className="text-red-500 text-sm mt-1">{errors.activity}</p>}
        </div>

        <div>
          <Label htmlFor="date">Activity Date *</Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            className={errors.date ? 'border-red-500' : ''}
          />
          {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
        </div>

        <div>
          <Label htmlFor="notes">Additional Notes</Label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            placeholder="Optional notes about the maintenance activity..."
            className="w-full p-2 border border-gray-300 rounded-md h-24 resize-none"
          />
        </div>

        <Button type="submit" className="w-full">
          Log Maintenance Activity
        </Button>
      </form>
    </div>
  );
};

export default MaintenanceForm;
