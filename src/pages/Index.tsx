import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Plus, Sprout, Activity, BarChart3, Settings, Leaf, Heart, Github, Twitter } from "lucide-react";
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
      title: "✓ Success",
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
      title: "✓ Success",
      description: "Plant updated successfully!",
    });
  };

  const deletePlant = (plantId: string) => {
    setPlants(plants.filter(plant => plant.id !== plantId));
    setMaintenanceActivities(maintenanceActivities.filter(activity => activity.plantId !== plantId));
    toast({
      title: "✓ Success",
      description: "Plant deleted successfully!",
    });
  };

  const addMaintenanceActivity = (activityData: Omit<MaintenanceActivity, 'id'>) => {
    const plant = plants.find(p => p.id === activityData.plantId);
    if (!plant) {
      toast({
        title: "Error",
        description: "Plant not found!",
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
      title: "✓ Success",
      description: "Activity logged successfully!",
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
    <div className="min-h-screen flex flex-col gradient-bg">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-border sticky top-0 z-40 animate-slide-down">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 gradient-primary rounded-xl flex items-center justify-center shadow-lg animate-float">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-foreground">PlantPro</h1>
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">Plant Management System</p>
              </div>
            </div>
            
            {/* Stats */}
            <div className="flex items-center gap-6">
              <div className="text-center animate-bounce-in" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center justify-center gap-1">
                  <Sprout className="w-4 h-4 text-primary" />
                  <p className="text-xl sm:text-2xl font-bold text-primary">{plants.length}</p>
                </div>
                <p className="text-xs text-muted-foreground">Plants</p>
              </div>
              <div className="text-center animate-bounce-in hidden sm:block" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center justify-center gap-1">
                  <Activity className="w-4 h-4 text-accent" />
                  <p className="text-xl sm:text-2xl font-bold text-accent">{maintenanceActivities.length}</p>
                </div>
                <p className="text-xs text-muted-foreground">Activities</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white/60 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {navItems.map((item, index) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? 'default' : 'ghost'}
                onClick={() => setActiveTab(item.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 whitespace-nowrap transition-all duration-300 animate-fade-in ${
                  activeTab === item.id 
                    ? 'gradient-primary text-white shadow-lg shadow-primary/30' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-primary/5'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'animate-pulse-soft' : ''}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'plants' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="animate-slide-up">
                <h2 className="text-2xl font-bold text-foreground">Plant Management</h2>
                <p className="text-sm text-muted-foreground">Manage your plant inventory</p>
              </div>
              <Button 
                onClick={() => setIsFormOpen(true)}
                className="gradient-primary text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover-lift animate-bounce-in"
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
            <Card className="border border-border shadow-lg hover-lift bg-white/80 backdrop-blur-sm overflow-hidden">
              <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-accent/5">
                <CardTitle className="flex items-center gap-3 text-lg">
                  <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                    <Settings className="w-5 h-5 text-white" />
                  </div>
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
            <MaintenanceHistory
              plants={plants}
              maintenanceActivities={maintenanceActivities}
            />
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="animate-fade-in">
            <PlantReport
              plants={plants}
              maintenanceActivities={maintenanceActivities}
            />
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

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-border mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Leaf className="w-4 h-4 text-primary" />
              <span>PlantPro © 2024</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              Made with <Heart className="w-4 h-4 text-accent mx-1 animate-pulse-soft" /> for plant lovers
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
