import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Plus, Sprout, Activity, BarChart3, Leaf, Settings } from "lucide-react";
import PlantForm from "@/components/PlantForm";
import MaintenanceForm from "@/components/MaintenanceForm";
import PlantList from "@/components/PlantList";
import MaintenanceHistory from "@/components/MaintenanceHistory";
import PlantReport from "@/components/PlantReport";

export interface Plant {
  id: string;
  name: string;
  type: 'indoor' | 'outdoor';
  datePlanted: string;
  minTemperature: number;
  maxTemperature: number;
}

export interface MaintenanceActivity {
  id: string;
  plantId: string;
  activity: string;
  date: string;
  notes: string;
}

const Index = () => {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [maintenanceActivities, setMaintenanceActivities] = useState<MaintenanceActivity[]>([]);
  const [activeTab, setActiveTab] = useState<'plants' | 'maintenance' | 'history' | 'reports'>('plants');
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedPlants = localStorage.getItem('nursery_plants');
    const savedMaintenance = localStorage.getItem('nursery_maintenance');
    
    if (savedPlants) {
      setPlants(JSON.parse(savedPlants));
    }
    if (savedMaintenance) {
      setMaintenanceActivities(JSON.parse(savedMaintenance));
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('nursery_plants', JSON.stringify(plants));
  }, [plants]);

  useEffect(() => {
    localStorage.setItem('nursery_maintenance', JSON.stringify(maintenanceActivities));
  }, [maintenanceActivities]);

  const navItems = [
    { id: 'plants', label: 'Plant Management', icon: Sprout, color: 'emerald' },
    { id: 'maintenance', label: 'Log Maintenance', icon: Settings, color: 'blue' },
    { id: 'history', label: 'Maintenance History', icon: Activity, color: 'purple' },
    { id: 'reports', label: 'Analytics & Reports', icon: BarChart3, color: 'orange' }
  ];

  const addPlant = (plantData: Omit<Plant, 'id'>) => {
    const newPlant: Plant = {
      ...plantData,
      id: Date.now().toString(),
    };
    setPlants([...plants, newPlant]);
    toast({
      title: "Success",
      description: "Plant added successfully!",
    });
  };

  const updatePlant = (plantData: Omit<Plant, 'id'>) => {
    if (!selectedPlant) return;
    
    const updatedPlants = plants.map(plant => 
      plant.id === selectedPlant.id 
        ? { ...plantData, id: selectedPlant.id }
        : plant
    );
    setPlants(updatedPlants);
    toast({
      title: "Success",
      description: "Plant updated successfully!",
    });
  };

  const deletePlant = (plantId: string) => {
    setPlants(plants.filter(plant => plant.id !== plantId));
    // Also remove related maintenance activities
    setMaintenanceActivities(maintenanceActivities.filter(activity => activity.plantId !== plantId));
    toast({
      title: "Success",
      description: "Plant deleted successfully!",
    });
  };

  const addMaintenanceActivity = (activityData: Omit<MaintenanceActivity, 'id'>) => {
    const plant = plants.find(p => p.id === activityData.plantId);
    if (!plant) {
      toast({
        title: "Error",
        description: "Plant not found in database!",
        variant: "destructive",
      });
      return;
    }

    const newActivity: MaintenanceActivity = {
      ...activityData,
      id: Date.now().toString(),
    };
    setMaintenanceActivities([...maintenanceActivities, newActivity]);
    toast({
      title: "Success",
      description: "Maintenance activity logged successfully!",
    });
  };

  const handleEditPlant = (plant: Plant) => {
    setSelectedPlant(plant);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedPlant(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Professional Header */}
      <div className="bg-white shadow-lg border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-lg">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-playfair font-bold text-gray-900">
                  PlantPro Management
                </h1>
                <p className="text-gray-600 font-inter text-lg">
                  Professional Plant Nursery & Monitoring System
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm text-gray-500 font-inter">Total Plants</p>
                <p className="text-2xl font-playfair font-bold text-emerald-600">{plants.length}</p>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div className="text-right">
                <p className="text-sm text-gray-500 font-inter">Maintenance Logs</p>
                <p className="text-2xl font-playfair font-bold text-emerald-600">{maintenanceActivities.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Professional Navigation */}
        <div className="mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'default' : 'outline'}
                onClick={() => setActiveTab(item.id as any)}
                className={`h-16 flex flex-col items-center justify-center space-y-2 font-inter font-medium transition-all duration-300 ${
                  activeTab === item.id 
                    ? 'bg-gradient-primary text-white shadow-premium border-0 scale-105' 
                    : 'bg-white hover:bg-emerald-50 hover:border-emerald-200 hover:scale-102'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'plants' && (
          <div className="space-y-6 animate-fade-in">
            <Card className="shadow-premium border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-primary text-white rounded-t-lg">
                <CardTitle className="flex items-center justify-between font-playfair text-2xl">
                  <div className="flex items-center space-x-3">
                    <Sprout className="w-6 h-6" />
                    <span>Plant Management Center</span>
                  </div>
                  <Button 
                    onClick={() => setIsFormOpen(true)}
                    className="bg-white text-emerald-600 hover:bg-emerald-50 font-inter font-medium"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Plant
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <PlantList
                  plants={plants}
                  onEdit={handleEditPlant}
                  onDelete={deletePlant}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'maintenance' && (
          <Card className="shadow-premium border-0 bg-white/80 backdrop-blur-sm animate-fade-in">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
              <CardTitle className="flex items-center space-x-3 font-playfair text-2xl">
                <Settings className="w-6 h-6" />
                <span>Maintenance Activity Logger</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <MaintenanceForm
                plants={plants}
                onSubmit={addMaintenanceActivity}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === 'history' && (
          <Card className="shadow-premium border-0 bg-white/80 backdrop-blur-sm animate-fade-in">
            <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-t-lg">
              <CardTitle className="flex items-center space-x-3 font-playfair text-2xl">
                <Activity className="w-6 h-6" />
                <span>Maintenance History & Logs</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <MaintenanceHistory
                plants={plants}
                maintenanceActivities={maintenanceActivities}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === 'reports' && (
          <Card className="shadow-premium border-0 bg-white/80 backdrop-blur-sm animate-fade-in">
            <CardHeader className="bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-t-lg">
              <CardTitle className="flex items-center space-x-3 font-playfair text-2xl">
                <BarChart3 className="w-6 h-6" />
                <span>Analytics & Comprehensive Reports</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <PlantReport
                plants={plants}
                maintenanceActivities={maintenanceActivities}
              />
            </CardContent>
          </Card>
        )}

        {/* Plant Form Modal */}
        {isFormOpen && (
          <PlantForm
            plant={selectedPlant}
            onSubmit={selectedPlant ? updatePlant : addPlant}
            onClose={handleCloseForm}
          />
        )}
      </div>
    </div>
  );
};

export default Index;
