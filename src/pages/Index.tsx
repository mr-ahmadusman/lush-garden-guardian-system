
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2, Activity, FileText } from "lucide-react";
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
  const [isMaintenanceFormOpen, setIsMaintenanceFormOpen] = useState(false);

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
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-2">
            🌱 Plant Nursery Management System
          </h1>
          <p className="text-gray-600">
            Comprehensive plant monitoring and maintenance tracking
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          <Button
            variant={activeTab === 'plants' ? 'default' : 'outline'}
            onClick={() => setActiveTab('plants')}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Plant Management
          </Button>
          <Button
            variant={activeTab === 'maintenance' ? 'default' : 'outline'}
            onClick={() => setActiveTab('maintenance')}
            className="flex items-center gap-2"
          >
            <Activity className="w-4 h-4" />
            Log Maintenance
          </Button>
          <Button
            variant={activeTab === 'history' ? 'default' : 'outline'}
            onClick={() => setActiveTab('history')}
            className="flex items-center gap-2"
          >
            <Activity className="w-4 h-4" />
            Maintenance History
          </Button>
          <Button
            variant={activeTab === 'reports' ? 'default' : 'outline'}
            onClick={() => setActiveTab('reports')}
            className="flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            Reports
          </Button>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'plants' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Plant Management
                  <Button onClick={() => setIsFormOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Plant
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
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
          <Card>
            <CardHeader>
              <CardTitle>Log Maintenance Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <MaintenanceForm
                plants={plants}
                onSubmit={addMaintenanceActivity}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === 'history' && (
          <Card>
            <CardHeader>
              <CardTitle>Maintenance History</CardTitle>
            </CardHeader>
            <CardContent>
              <MaintenanceHistory
                plants={plants}
                maintenanceActivities={maintenanceActivities}
              />
            </CardContent>
          </Card>
        )}

        {activeTab === 'reports' && (
          <Card>
            <CardHeader>
              <CardTitle>Plant Reports</CardTitle>
            </CardHeader>
            <CardContent>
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
