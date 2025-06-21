
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Trash2, Thermometer, Calendar, MapPin, Leaf, Sprout, Clock } from "lucide-react";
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
    return type === 'indoor' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-green-100 text-green-800 border border-green-200';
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
      <div className="text-center py-12 lg:py-16 animate-fade-in">
        <div className="w-20 h-20 lg:w-24 lg:h-24 mx-auto mb-6 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center floating-animation">
          <Sprout className="w-10 h-10 lg:w-12 lg:h-12 text-emerald-600" />
        </div>
        <h3 className="text-xl lg:text-2xl font-playfair font-semibold text-gray-800 mb-2">No Plants Added Yet</h3>
        <p className="text-gray-600 font-inter text-base lg:text-lg">Start building your nursery by adding your first plant!</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
      {plants.map((plant, index) => (
        <Card 
          key={plant.id} 
          className="group hover:shadow-premium transition-all duration-500 hover:-translate-y-2 border-0 bg-white shadow-lg overflow-hidden animate-scale-in"
          style={{animationDelay: `${index * 0.1}s`}}
        >
          <CardContent className="p-4 lg:p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-primary rounded-xl flex items-center justify-center pulse-glow">
                  <Leaf className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-playfair font-semibold text-lg lg:text-xl text-gray-900 truncate">{plant.name}</h3>
                  <span className={`inline-flex items-center px-2 lg:px-3 py-1 rounded-full text-xs font-inter font-medium ${getPlantTypeColor(plant.type)} transition-all duration-300`}>
                    <MapPin className="w-3 h-3 mr-1" />
                    {plant.type}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-gray-600 font-inter group/item hover:bg-gray-50 p-2 rounded-lg transition-all duration-300">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Planted Date</p>
                  <p className="text-xs lg:text-sm">{formatDate(plant.datePlanted)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-gray-600 font-inter group/item hover:bg-gray-50 p-2 rounded-lg transition-all duration-300">
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                  <Clock className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Days Growing</p>
                  <p className="text-emerald-600 font-semibold text-xs lg:text-sm">{calculateDaysPlanted(plant.datePlanted)} days</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-gray-600 font-inter group/item hover:bg-gray-50 p-2 rounded-lg transition-all duration-300">
                <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                  <Thermometer className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">Temperature Range</p>
                  <p className="text-orange-600 font-semibold text-xs lg:text-sm">
                    {plant.minTemperature}°C - {plant.maxTemperature}°C
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 lg:gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(plant)}
                className="flex-1 font-inter font-medium hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-all duration-300 hover:scale-105"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Plant
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onDelete(plant.id)}
                className="flex-1 font-inter font-medium bg-red-500 hover:bg-red-600 transition-all duration-300 hover:scale-105"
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
