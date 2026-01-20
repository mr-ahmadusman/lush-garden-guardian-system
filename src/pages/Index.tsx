import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Plus, Sprout, Activity, BarChart3, Settings } from "lucide-react";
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

  useEffect(() => {
    localStorage.setItem('nursery_plants', JSON.stringify(plants));
  }, [plants]);

  useEffect(() => {
    localStorage.setItem('nursery_maintenance', JSON.stringify(maintenanceActivities));
  }, [maintenanceActivities]);

  const navItems = [
    { id: 'plants', label: 'Plants', icon: Sprout },
    { id: 'maintenance', label: 'Maintenance', icon: Settings },
    { id: 'history', label: 'History', icon: Activity },
    { id: 'reports', label: 'Reports', icon: BarChart3 }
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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Sprout className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-semibold text-foreground">PlantPro</h1>
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">Plant Management System</p>
              </div>
            </div>
            
            {/* Stats */}
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="text-center">
                <p className="text-lg sm:text-xl font-bold text-primary">{plants.length}</p>
                <p className="text-xs text-muted-foreground">Plants</p>
              </div>
              <div className="text-center hidden sm:block">
                <p className="text-lg sm:text-xl font-bold text-primary">{maintenanceActivities.length}</p>
                <p className="text-xs text-muted-foreground">Activities</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto py-2">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'default' : 'ghost'}
                onClick={() => setActiveTab(item.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2 whitespace-nowrap transition-all ${
                  activeTab === item.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'plants' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Plant Management</h2>
                <p className="text-sm text-muted-foreground">Manage your plant inventory</p>
              </div>
              <Button 
                onClick={() => setIsFormOpen(true)}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Plant
              </Button>
            </div>
            
            <PlantList
              plants={plants}
              onEdit={handleEditPlant}
              onDelete={deletePlant}
            />
          </div>
        )}

        {activeTab === 'maintenance' && (
          <div className="animate-fade-in">
            <Card className="border border-border shadow-sm">
              <CardHeader className="border-b border-border bg-muted/30">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <Settings className="w-5 h-5 text-primary" />
                  Log Maintenance Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <MaintenanceForm
                  plants={plants}
                  onSubmit={addMaintenanceActivity}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="animate-fade-in">
            <Card className="border border-border shadow-sm">
              <CardHeader className="border-b border-border bg-muted/30">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <Activity className="w-5 h-5 text-primary" />
                  Maintenance History
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <MaintenanceHistory
                  plants={plants}
                  maintenanceActivities={maintenanceActivities}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="animate-fade-in">
            <Card className="border border-border shadow-sm">
              <CardHeader className="border-b border-border bg-muted/30">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Analytics & Reports
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <PlantReport
                  plants={plants}
                  maintenanceActivities={maintenanceActivities}
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Plant Form Modal */}
        {isFormOpen && (
          <PlantForm
            plant={selectedPlant}
            onSubmit={selectedPlant ? updatePlant : addPlant}
            onClose={handleCloseForm}
          />
        )}
      </main>
    </div>
  );
};

export default Index;
