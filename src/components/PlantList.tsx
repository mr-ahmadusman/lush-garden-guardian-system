import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Edit, Trash2, Thermometer, Calendar, MapPin, Sprout, Clock } from "lucide-react";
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

  const calculateDays = (dateString: string) => {
    const planted = new Date(dateString);
    const today = new Date();
    return Math.ceil((today.getTime() - planted.getTime()) / (1000 * 60 * 60 * 24));
  };

  if (plants.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center animate-float">
          <Sprout className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No Plants Yet</h3>
        <p className="text-muted-foreground">Add your first plant to get started</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {plants.map((plant, index) => (
        <Card 
          key={plant.id} 
          className="group border border-border bg-white/80 backdrop-blur-sm shadow-md hover:shadow-xl transition-all duration-500 hover-lift animate-slide-up overflow-hidden"
          style={{ animationDelay: `${index * 0.08}s` }}
        >
          {/* Decorative top bar */}
          <div className={`h-1.5 ${plant.type === 'indoor' ? 'gradient-primary' : 'gradient-accent'}`} />
          
          <CardContent className="p-5">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md ${
                  plant.type === 'indoor' ? 'gradient-primary' : 'gradient-accent'
                }`}>
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg">{plant.name}</h3>
                  <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${
                    plant.type === 'indoor' 
                      ? 'bg-primary/10 text-primary' 
                      : 'bg-accent/10 text-accent'
                  }`}>
                    <MapPin className="w-3 h-3" />
                    {plant.type}
                  </span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-3 mb-5">
              <div className="flex items-center gap-3 text-sm group/item p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Planted</p>
                  <p className="font-medium text-foreground">{formatDate(plant.datePlanted)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-sm group/item p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Growing for</p>
                  <p className="font-medium text-foreground">{calculateDays(plant.datePlanted)} days</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-sm group/item p-2 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Thermometer className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Temperature</p>
                  <p className="font-medium text-foreground">{plant.minTemperature}°C - {plant.maxTemperature}°C</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(plant)}
                className="flex-1 text-sm border-primary/30 hover:border-primary hover:bg-primary/5 hover:text-primary transition-all duration-300"
              >
                <Edit className="w-4 h-4 mr-1.5" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(plant.id)}
                className="flex-1 text-sm border-accent/30 hover:border-accent hover:bg-accent/5 hover:text-accent transition-all duration-300"
              >
                <Trash2 className="w-4 h-4 mr-1.5" />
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
