import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plant, MaintenanceActivity } from "@/pages/Index";
import { Download, Calendar, Thermometer, Activity, Sprout, AlertTriangle, CheckCircle, TrendingUp, PieChart } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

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
    return Math.ceil((today.getTime() - planted.getTime()) / (1000 * 60 * 60 * 24));
  };

  const exportToCSV = () => {
    const headers = ['Plant Name', 'Type', 'Date Planted', 'Days Planted', 'Min Temp', 'Max Temp', 'Maintenance Count', 'Last Maintenance', 'Last Activity'];

    const data = plants.map(plant => {
      const lastMaintenance = getLastMaintenance(plant.id);
      return [
        plant.name, plant.type, formatDate(plant.datePlanted), calculateDaysPlanted(plant.datePlanted),
        `${plant.minTemperature}°C`, `${plant.maxTemperature}°C`, getMaintenanceCount(plant.id),
        lastMaintenance ? formatDate(lastMaintenance.date) : 'Never', lastMaintenance ? lastMaintenance.activity : 'N/A'
      ];
    });

    const csvContent = [headers, ...data].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plant-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getPlantHealthStatus = (plant: Plant) => {
    const lastMaintenance = getLastMaintenance(plant.id);
    const daysSinceLastMaintenance = lastMaintenance 
      ? Math.ceil((new Date().getTime() - new Date(lastMaintenance.date).getTime()) / (1000 * 60 * 60 * 24))
      : null;

    if (!lastMaintenance) return { status: 'Needs Care', color: 'text-accent', bg: 'bg-accent/10' };
    if (daysSinceLastMaintenance && daysSinceLastMaintenance > 14) return { status: 'Needs Care', color: 'text-accent', bg: 'bg-accent/10' };
    if (daysSinceLastMaintenance && daysSinceLastMaintenance > 7) return { status: 'Check Soon', color: 'text-orange-500', bg: 'bg-orange-50' };
    return { status: 'Healthy', color: 'text-green-600', bg: 'bg-green-50' };
  };

  const summaryStats = {
    totalPlants: plants.length,
    indoorPlants: plants.filter(p => p.type === 'indoor').length,
    outdoorPlants: plants.filter(p => p.type === 'outdoor').length,
    totalActivities: maintenanceActivities.length,
    plantsNeedingAttention: plants.filter(p => getPlantHealthStatus(p).status === 'Needs Care').length,
    healthyPlants: plants.filter(p => getPlantHealthStatus(p).status === 'Healthy').length,
  };

  // Chart data
  const pieData = [
    { name: 'Indoor', value: summaryStats.indoorPlants, color: 'hsl(199, 89%, 48%)' },
    { name: 'Outdoor', value: summaryStats.outdoorPlants, color: 'hsl(350, 80%, 60%)' },
  ];

  const healthData = [
    { name: 'Healthy', value: summaryStats.healthyPlants, color: '#22c55e' },
    { name: 'Check Soon', value: plants.filter(p => getPlantHealthStatus(p).status === 'Check Soon').length, color: '#f97316' },
    { name: 'Needs Care', value: summaryStats.plantsNeedingAttention, color: 'hsl(350, 80%, 60%)' },
  ];

  // Activity by plant chart data
  const activityChartData = plants.slice(0, 6).map(plant => ({
    name: plant.name.length > 10 ? plant.name.substring(0, 10) + '...' : plant.name,
    activities: getMaintenanceCount(plant.id),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-slide-up">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Analytics & Reports</h2>
          <p className="text-sm text-muted-foreground">Comprehensive overview of your plant nursery</p>
        </div>
        <Button onClick={exportToCSV} className="gradient-primary text-white shadow-lg shadow-primary/30 hover-lift">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <Card className="border border-border bg-white/80 backdrop-blur-sm hover-lift">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 mx-auto mb-3 gradient-primary rounded-xl flex items-center justify-center shadow-md">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <p className="text-3xl font-bold text-foreground">{summaryStats.totalPlants}</p>
            <p className="text-xs text-muted-foreground mt-1">Total Plants</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-white/80 backdrop-blur-sm hover-lift">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-blue-500 rounded-xl flex items-center justify-center shadow-md">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <p className="text-3xl font-bold text-blue-600">{summaryStats.indoorPlants}</p>
            <p className="text-xs text-muted-foreground mt-1">Indoor</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-white/80 backdrop-blur-sm hover-lift">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-green-500 rounded-xl flex items-center justify-center shadow-md">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <p className="text-3xl font-bold text-green-600">{summaryStats.outdoorPlants}</p>
            <p className="text-xs text-muted-foreground mt-1">Outdoor</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-white/80 backdrop-blur-sm hover-lift">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 mx-auto mb-3 gradient-accent rounded-xl flex items-center justify-center shadow-md">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <p className="text-3xl font-bold text-accent">{summaryStats.totalActivities}</p>
            <p className="text-xs text-muted-foreground mt-1">Activities</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-white/80 backdrop-blur-sm hover-lift">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-orange-500 rounded-xl flex items-center justify-center shadow-md">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <p className="text-3xl font-bold text-orange-600">{summaryStats.plantsNeedingAttention}</p>
            <p className="text-xs text-muted-foreground mt-1">Need Care</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
        {/* Plant Type Distribution */}
        <Card className="border border-border bg-white/80 backdrop-blur-sm overflow-hidden">
          <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-accent/5 py-4">
            <CardTitle className="text-base flex items-center gap-2">
              <PieChart className="w-5 h-5 text-primary" />
              Plant Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {plants.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                No data available
              </div>
            )}
          </CardContent>
        </Card>

        {/* Activity by Plant */}
        <Card className="border border-border bg-white/80 backdrop-blur-sm overflow-hidden">
          <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-accent/5 py-4">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Activities by Plant
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {activityChartData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                    <Bar dataKey="activities" fill="hsl(199, 89%, 48%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                No data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Health Status Chart */}
      <Card className="border border-border bg-white/80 backdrop-blur-sm overflow-hidden animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-accent/5 py-4">
          <CardTitle className="text-base flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary" />
            Plant Health Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {plants.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-8">
              {healthData.map((item, index) => (
                <div key={item.name} className="text-center animate-bounce-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div 
                    className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-2 shadow-lg"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.value}
                  </div>
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              No plants to analyze
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detailed Table */}
      <Card className="border border-border bg-white/80 backdrop-blur-sm overflow-hidden animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-accent/5 py-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Sprout className="w-5 h-5 text-primary" />
            Detailed Plant Report
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {plants.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              No plants to display
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30">
                    <TableHead className="font-semibold">Plant</TableHead>
                    <TableHead className="font-semibold">Type</TableHead>
                    <TableHead className="font-semibold hidden sm:table-cell">Planted</TableHead>
                    <TableHead className="font-semibold hidden md:table-cell">Temperature</TableHead>
                    <TableHead className="font-semibold hidden lg:table-cell">Maintenance</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {plants.map((plant, index) => {
                    const healthStatus = getPlantHealthStatus(plant);
                    const lastMaintenance = getLastMaintenance(plant.id);
                    
                    return (
                      <TableRow 
                        key={plant.id} 
                        className="hover:bg-primary/5 transition-colors animate-fade-in"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              plant.type === 'indoor' ? 'gradient-primary' : 'gradient-accent'
                            }`}>
                              <Sprout className="w-4 h-4 text-white" />
                            </div>
                            <span className="font-medium">{plant.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                            plant.type === 'indoor' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'
                          }`}>
                            {plant.type}
                          </span>
                        </TableCell>
                        <TableCell className="text-muted-foreground hidden sm:table-cell">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(plant.datePlanted)}
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground hidden md:table-cell">
                          <div className="flex items-center gap-1.5">
                            <Thermometer className="w-3.5 h-3.5" />
                            {plant.minTemperature}°C - {plant.maxTemperature}°C
                          </div>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <div className="text-muted-foreground text-sm">
                            <span className="font-medium text-foreground">{getMaintenanceCount(plant.id)}</span> activities
                            {lastMaintenance && (
                              <span className="block text-xs">Last: {formatDate(lastMaintenance.date)}</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${healthStatus.color} ${healthStatus.bg}`}>
                            {healthStatus.status === 'Healthy' ? <CheckCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                            {healthStatus.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PlantReport;
