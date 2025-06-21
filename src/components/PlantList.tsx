
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Trash2, Thermometer, Calendar, MapPin, Leaf } from "lucide-react";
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
      <div className="text-center py-16">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center">
          <Leaf className="w-12 h-12 text-emerald-600" />
        </div>
        <h3 className="text-2xl font-playfair font-semibold text-gray-800 mb-2">No Plants Added Yet</h3>
        <p className="text-gray-600 font-inter text-lg">Start building your nursery by adding your first plant!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {plants.map((plant) => (
        <Card key={plant.id} className="group hover:shadow-premium transition-all duration-300 hover:-translate-y-1 border-0 bg-white shadow-lg">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-playfair font-semibold text-xl text-gray-900">{plant.name}</h3>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-inter font-medium ${getPlantTypeColor(plant.type)}`}>
                    <MapPin className="w-3 h-3 mr-1" />
                    {plant.type}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-gray-600 font-inter">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Planted Date</p>
                  <p>{formatDate(plant.datePlanted)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-600 font-inter">
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Days Growing</p>
                  <p className="text-emerald-600 font-semibold">{calculateDaysPlanted(plant.datePlanted)} days</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-600 font-inter">
                <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                  <Thermometer className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Temperature Range</p>
                  <p className="text-orange-600 font-semibold">
                    {plant.minTemperature}°C - {plant.maxTemperature}°C
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(plant)}
                className="flex-1 font-inter font-medium hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-all duration-200"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Plant
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onDelete(plant.id)}
                className="flex-1 font-inter font-medium bg-red-500 hover:bg-red-600 transition-all duration-200"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Remove
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PlantList;
