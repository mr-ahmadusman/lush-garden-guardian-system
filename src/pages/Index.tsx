import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Plus, Sprout, Activity, BarChart3, Leaf, Settings, TrendingUp, Shield, Users } from "lucide-react";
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
    { id: 'plants', label: 'Plant Management', icon: Sprout, color: 'emerald', description: 'Manage your plant inventory' },
    { id: 'maintenance', label: 'Log Maintenance', icon: Settings, color: 'blue', description: 'Record plant care activities' },
    { id: 'history', label: 'Maintenance History', icon: Activity, color: 'purple', description: 'View care history' },
    { id: 'reports', label: 'Analytics & Reports', icon: BarChart3, color: 'orange', description: 'Generate detailed reports' }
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
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-emerald-200/20 rounded-full floating-animation"></div>
        <div className="absolute top-1/3 right-20 w-24 h-24 bg-teal-300/20 rounded-full floating-animation" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-green-300/20 rounded-full floating-animation" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Professional Header */}
      <div className="bg-white/90 backdrop-blur-md shadow-lg border-b border-emerald-100 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center space-x-4 animate-scale-in">
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-gradient-primary rounded-xl flex items-center justify-center shadow-lg pulse-glow">
                <Leaf className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-playfair font-bold text-gray-900">
                  PlantPro Management
                </h1>
                <p className="text-gray-600 font-inter text-sm sm:text-base lg:text-lg">
                  Professional Plant Nursery & Monitoring System
                </p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                <div className="text-center animate-fade-in" style={{animationDelay: '0.2s'}}>
                  <div className="flex items-center justify-center gap-1 text-emerald-600 mb-1">
                    <Sprout className="w-4 h-4" />
                    <p className="text-xl lg:text-2xl font-playfair font-bold">{plants.length}</p>
                  </div>
                  <p className="text-xs text-gray-500 font-inter">Plants</p>
                </div>
                <div className="text-center animate-fade-in" style={{animationDelay: '0.4s'}}>
                  <div className="flex items-center justify-center gap-1 text-emerald-600 mb-1">
                    <Activity className="w-4 h-4" />
                    <p className="text-xl lg:text-2xl font-playfair font-bold">{maintenanceActivities.length}</p>
                  </div>
                  <p className="text-xs text-gray-500 font-inter">Activities</p>
                </div>
                <div className="text-center animate-fade-in" style={{animationDelay: '0.6s'}}>
                  <div className="flex items-center justify-center gap-1 text-emerald-600 mb-1">
                    <TrendingUp className="w-4 h-4" />
                    <p className="text-xl lg:text-2xl font-playfair font-bold">{plants.filter(p => p.type === 'indoor').length}</p>
                  </div>
                  <p className="text-xs text-gray-500 font-inter">Indoor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 relative z-10">
        {/* Professional Navigation */}
        <div className="mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {navItems.map((item, index) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'default' : 'outline'}
                onClick={() => setActiveTab(item.id as any)}
                className={`h-auto p-4 lg:p-6 flex flex-col items-center justify-center space-y-2 font-inter font-medium transition-all duration-500 transform hover:scale-105 animate-fade-in ${
                  activeTab === item.id 
                    ? 'bg-gradient-primary text-white shadow-premium border-0 scale-105' 
                    : 'bg-white/80 backdrop-blur-sm hover:bg-emerald-50 hover:border-emerald-200 hover:shadow-lg'
                }`}
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <item.icon className={`w-5 h-5 lg:w-6 lg:h-6 transition-transform duration-300 ${activeTab === item.id ? 'rotate-slow' : 'group-hover:bounce-gentle'}`} />
                <div className="text-center">
                  <span className="text-xs lg:text-sm font-semibold block">{item.label}</span>
                  <span className="text-xs opacity-75 hidden sm:block">{item.description}</span>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'plants' && (
          <div className="space-y-6 slide-up">
            <Card className="shadow-premium border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
              <CardHeader className="bg-gradient-primary text-white">
                <CardTitle className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-playfair text-xl lg:text-2xl">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white/20 rounded-lg">
                      <Sprout className="w-5 h-5 lg:w-6 lg:h-6" />
                    </div>
                    <span>Plant Management Center</span>
                  </div>
                  <Button 
                    onClick={() => setIsFormOpen(true)}
                    className="bg-white text-emerald-600 hover:bg-emerald-50 font-inter font-medium transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Plant
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 lg:p-8">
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
          <Card className="shadow-premium border-0 bg-white/90 backdrop-blur-sm slide-up overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <CardTitle className="flex items-center space-x-3 font-playfair text-xl lg:text-2xl">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Settings className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
                <span>Maintenance Activity Logger</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 lg:p-8">
              <MaintenanceForm
                plants={plants}
                onSubmit={addMaintenanceActivity}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === 'history' && (
          <Card className="shadow-premium border-0 bg-white/90 backdrop-blur-sm slide-up overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
              <CardTitle className="flex items-center space-x-3 font-playfair text-xl lg:text-2xl">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Activity className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
                <span>Maintenance History & Logs</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 lg:p-8">
              <MaintenanceHistory
                plants={plants}
                maintenanceActivities={maintenanceActivities}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === 'reports' && (
          <Card className="shadow-premium border-0 bg-white/90 backdrop-blur-sm slide-up overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-orange-600 to-orange-700 text-white">
              <CardTitle className="flex items-center space-x-3 font-playfair text-xl lg:text-2xl">
                <div className="p-2 bg-white/20 rounded-lg">
                  <BarChart3 className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
                <span>Analytics & Comprehensive Reports</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 lg:p-8">
              <PlantReport
                plants={plants}
                maintenanceActivities={maintenanceActivities}
              />
            </CardContent>
          </Card>
        )}

        {/* Plant Form Modal */}
        {isFormOpen && (
          <div className="animate-fade-in">
            <PlantForm
              plant={selectedPlant}
              onSubmit={selectedPlant ? updatePlant : addPlant}
              onClose={handleCloseForm}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
