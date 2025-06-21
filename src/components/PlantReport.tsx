
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plant, MaintenanceActivity } from "@/pages/Index";
import { Download, Calendar, Thermometer, Activity } from "lucide-react";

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
    const maintenanceCount = getMaintenanceCount(plant.id);
    const lastMaintenance = getLastMaintenance(plant.id);
    const daysSinceLastMaintenance = lastMaintenance 
      ? Math.ceil((new Date().getTime() - new Date(lastMaintenance.date).getTime()) / (1000 * 60 * 60 * 24))
      : null;

    if (!lastMaintenance) return { status: 'Needs Attention', color: 'text-red-600', bg: 'bg-red-50' };
    if (daysSinceLastMaintenance && daysSinceLastMaintenance > 14) return { status: 'Needs Attention', color: 'text-red-600', bg: 'bg-red-50' };
    if (daysSinceLastMaintenance && daysSinceLastMaintenance > 7) return { status: 'Check Soon', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    return { status: 'Good', color: 'text-green-600', bg: 'bg-green-50' };
  };

  const summaryStats = {
    totalPlants: plants.length,
    indoorPlants: plants.filter(p => p.type === 'indoor').length,
    outdoorPlants: plants.filter(p => p.type === 'outdoor').length,
    totalActivities: maintenanceActivities.length,
    plantsNeedingAttention: plants.filter(p => getPlantHealthStatus(p).status === 'Needs Attention').length,
  };

  return (
    <div className="space-y-6">
      {/* Summary Statistics */}
      <div className="grid md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{summaryStats.totalPlants}</div>
            <div className="text-sm text-gray-600">Total Plants</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{summaryStats.indoorPlants}</div>
            <div className="text-sm text-gray-600">Indoor</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{summaryStats.outdoorPlants}</div>
            <div className="text-sm text-gray-600">Outdoor</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{summaryStats.totalActivities}</div>
            <div className="text-sm text-gray-600">Total Activities</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{summaryStats.plantsNeedingAttention}</div>
            <div className="text-sm text-gray-600">Need Attention</div>
          </CardContent>
        </Card>
      </div>

      {/* Export Button */}
      <div className="flex justify-end">
        <Button onClick={exportToCSV} className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export to CSV
        </Button>
      </div>

      {/* Detailed Plant Report Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Plant Report</CardTitle>
        </CardHeader>
        <CardContent>
          {plants.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No plants to display in report</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3 font-semibold">Plant Name</th>
                    <th className="text-left p-3 font-semibold">Type</th>
                    <th className="text-left p-3 font-semibold">Planted</th>
                    <th className="text-left p-3 font-semibold">Days Old</th>
                    <th className="text-left p-3 font-semibold">Temperature Range</th>
                    <th className="text-left p-3 font-semibold">Maintenance Count</th>
                    <th className="text-left p-3 font-semibold">Last Maintenance</th>
                    <th className="text-left p-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {plants.map((plant) => {
                    const healthStatus = getPlantHealthStatus(plant);
                    const lastMaintenance = getLastMaintenance(plant.id);
                    
                    return (
                      <tr key={plant.id} className="border-b hover:bg-gray-50">
                        <td className="p-3 font-medium text-green-800">{plant.name}</td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            plant.type === 'indoor' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {plant.type}
                          </span>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-gray-500" />
                            {formatDate(plant.datePlanted)}
                          </div>
                        </td>
                        <td className="p-3">{calculateDaysPlanted(plant.datePlanted)} days</td>
                        <td className="p-3">
                          <div className="flex items-center gap-1">
                            <Thermometer className="w-4 h-4 text-gray-500" />
                            {plant.minTemperature}°C - {plant.maxTemperature}°C
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-1">
                            <Activity className="w-4 h-4 text-gray-500" />
                            {getMaintenanceCount(plant.id)}
                          </div>
                        </td>
                        <td className="p-3">
                          {lastMaintenance ? (
                            <div>
                              <div className="font-medium">{formatDate(lastMaintenance.date)}</div>
                              <div className="text-sm text-gray-500">{lastMaintenance.activity}</div>
                            </div>
                          ) : (
                            <span className="text-gray-500">Never</span>
                          )}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${healthStatus.color} ${healthStatus.bg}`}>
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

      {/* Maintenance Activities Summary */}
      {maintenanceActivities.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Maintenance Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {maintenanceActivities
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .slice(0, 10)
                .map((activity) => {
                  const plant = plants.find(p => p.id === activity.plantId);
                  return (
                    <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium">{activity.activity}</div>
                        <div className="text-sm text-gray-600">
                          {plant?.name} • {formatDate(activity.date)}
                        </div>
                      </div>
                      {activity.notes && (
                        <div className="text-sm text-gray-500 max-w-xs truncate">
                          {activity.notes}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PlantReport;
