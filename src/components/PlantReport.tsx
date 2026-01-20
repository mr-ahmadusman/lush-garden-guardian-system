import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plant, MaintenanceActivity } from "@/pages/Index";
import { Download, Calendar, Thermometer, Activity, Sprout, AlertTriangle, CheckCircle } from "lucide-react";

interface PlantReportProps {
  plants: Plant[];
  maintenanceActivities: MaintenanceActivity[];
}

const PlantReport: React.FC<PlantReportProps> = ({ plants, maintenanceActivities }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getMaintenanceCount = (plantId: string) => {
    return maintenanceActivities.filter(activity => activity.plantId === plantId).length;
  };

  const getLastMaintenance = (plantId: string) => {
    const activities = maintenanceActivities
      .filter(activity => activity.plantId === plantId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return activities.length > 0 ? activities[0] : null;
  };

  const calculateDaysPlanted = (datePlanted: string) => {
    const planted = new Date(datePlanted);
    const today = new Date();
    const diffTime = today.getTime() - planted.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const exportToCSV = () => {
    const headers = [
      'Plant Name',
      'Type',
      'Date Planted',
      'Days Planted',
      'Min Temperature',
      'Max Temperature',
      'Maintenance Count',
      'Last Maintenance',
      'Last Activity'
    ];

    const data = plants.map(plant => {
      const lastMaintenance = getLastMaintenance(plant.id);
      return [
        plant.name,
        plant.type,
        formatDate(plant.datePlanted),
        calculateDaysPlanted(plant.datePlanted),
        `${plant.minTemperature}°C`,
        `${plant.maxTemperature}°C`,
        getMaintenanceCount(plant.id),
        lastMaintenance ? formatDate(lastMaintenance.date) : 'Never',
        lastMaintenance ? lastMaintenance.activity : 'N/A'
      ];
    });

    const csvContent = [headers, ...data]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plant-nursery-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getPlantHealthStatus = (plant: Plant) => {
    const lastMaintenance = getLastMaintenance(plant.id);
    const daysSinceLastMaintenance = lastMaintenance 
      ? Math.ceil((new Date().getTime() - new Date(lastMaintenance.date).getTime()) / (1000 * 60 * 60 * 24))
      : null;

    if (!lastMaintenance) return { status: 'Needs Care', color: 'text-destructive', bg: 'bg-destructive/10' };
    if (daysSinceLastMaintenance && daysSinceLastMaintenance > 14) return { status: 'Needs Care', color: 'text-destructive', bg: 'bg-destructive/10' };
    if (daysSinceLastMaintenance && daysSinceLastMaintenance > 7) return { status: 'Check Soon', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    return { status: 'Good', color: 'text-primary', bg: 'bg-primary/10' };
  };

  const summaryStats = {
    totalPlants: plants.length,
    indoorPlants: plants.filter(p => p.type === 'indoor').length,
    outdoorPlants: plants.filter(p => p.type === 'outdoor').length,
    totalActivities: maintenanceActivities.length,
    plantsNeedingAttention: plants.filter(p => getPlantHealthStatus(p).status === 'Needs Care').length,
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <Card className="border border-border">
          <CardContent className="p-4 text-center">
            <Sprout className="w-5 h-5 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold text-foreground">{summaryStats.totalPlants}</p>
            <p className="text-xs text-muted-foreground">Total Plants</p>
          </CardContent>
        </Card>
        <Card className="border border-border">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{summaryStats.indoorPlants}</p>
            <p className="text-xs text-muted-foreground">Indoor</p>
          </CardContent>
        </Card>
        <Card className="border border-border">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-green-600">{summaryStats.outdoorPlants}</p>
            <p className="text-xs text-muted-foreground">Outdoor</p>
          </CardContent>
        </Card>
        <Card className="border border-border">
          <CardContent className="p-4 text-center">
            <Activity className="w-5 h-5 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold text-foreground">{summaryStats.totalActivities}</p>
            <p className="text-xs text-muted-foreground">Activities</p>
          </CardContent>
        </Card>
        <Card className="border border-border">
          <CardContent className="p-4 text-center">
            <AlertTriangle className="w-5 h-5 mx-auto mb-2 text-destructive" />
            <p className="text-2xl font-bold text-destructive">{summaryStats.plantsNeedingAttention}</p>
            <p className="text-xs text-muted-foreground">Need Care</p>
          </CardContent>
        </Card>
      </div>

      {/* Export */}
      <div className="flex justify-end">
        <Button onClick={exportToCSV} variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Table */}
      <Card className="border border-border">
        <CardHeader className="border-b border-border py-4">
          <CardTitle className="text-base">Plant Details</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {plants.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No plants to display
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left p-3 font-medium">Plant</th>
                    <th className="text-left p-3 font-medium">Type</th>
                    <th className="text-left p-3 font-medium hidden sm:table-cell">Planted</th>
                    <th className="text-left p-3 font-medium hidden md:table-cell">Temperature</th>
                    <th className="text-left p-3 font-medium hidden lg:table-cell">Maintenance</th>
                    <th className="text-left p-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {plants.map((plant) => {
                    const healthStatus = getPlantHealthStatus(plant);
                    const lastMaintenance = getLastMaintenance(plant.id);
                    
                    return (
                      <tr key={plant.id} className="border-b border-border hover:bg-muted/20">
                        <td className="p-3 font-medium text-foreground">{plant.name}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-xs ${
                            plant.type === 'indoor' ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'
                          }`}>
                            {plant.type}
                          </span>
                        </td>
                        <td className="p-3 text-muted-foreground hidden sm:table-cell">
                          {formatDate(plant.datePlanted)}
                        </td>
                        <td className="p-3 text-muted-foreground hidden md:table-cell">
                          {plant.minTemperature}°C - {plant.maxTemperature}°C
                        </td>
                        <td className="p-3 hidden lg:table-cell">
                          <div className="text-muted-foreground">
                            {getMaintenanceCount(plant.id)} activities
                            {lastMaintenance && (
                              <span className="block text-xs">
                                Last: {formatDate(lastMaintenance.date)}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${healthStatus.color} ${healthStatus.bg}`}>
                            {healthStatus.status === 'Good' ? <CheckCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                            {healthStatus.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PlantReport;
