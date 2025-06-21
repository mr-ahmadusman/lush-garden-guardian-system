
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Trash2, Thermometer, Calendar } from "lucide-react";
import { Plant } from "@/pages/Index";

interface PlantListProps {
  plants: Plant[];
  onEdit: (plant: Plant) => void;
  onDelete: (plantId: string) => void;
}

const PlantList: React.FC<PlantListProps> = ({ plants, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getPlantTypeColor = (type: string) => {
    return type === 'indoor' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800';
  };

  const calculateDaysPlanted = (datePlanted: string) => {
    const planted = new Date(datePlanted);
    const today = new Date();
    const diffTime = today.getTime() - planted.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (plants.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p className="text-lg">No plants added yet</p>
        <p>Click "Add New Plant" to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {plants.map((plant) => (
        <Card key={plant.id} className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-semibold text-lg text-green-800">{plant.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPlantTypeColor(plant.type)}`}>
                {plant.type}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Planted: {formatDate(plant.datePlanted)}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Days planted: {calculateDaysPlanted(plant.datePlanted)}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Thermometer className="w-4 h-4" />
                <span>
                  Temperature: {plant.minTemperature}°C - {plant.maxTemperature}°C
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(plant)}
                className="flex-1"
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onDelete(plant.id)}
                className="flex-1"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PlantList;
