import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plant, MaintenanceActivity } from "@/pages/Index";
import { Calendar, Activity, FileText, Search, Filter, Clock } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface MaintenanceHistoryProps {
  plants: Plant[];
  maintenanceActivities: MaintenanceActivity[];
}

const MaintenanceHistory: React.FC<MaintenanceHistoryProps> = ({ 
  plants, 
  maintenanceActivities 
}) => {
  const [selectedPlantId, setSelectedPlantId] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

  const getPlantName = (plantId: string) => {
    const plant = plants.find(p => p.id === plantId);
    return plant ? plant.name : 'Unknown Plant';
  };

  const getPlantType = (plantId: string) => {
    const plant = plants.find(p => p.id === plantId);
    return plant ? plant.type : '';
  };

  const filteredActivities = maintenanceActivities.filter(activity => {
    const matchesPlant = !selectedPlantId || activity.plantId === selectedPlantId;
    const matchesSearch = !searchTerm || 
      activity.activity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.notes.toLowerCase().includes(searchTerm.toLowerCase()) ||
      getPlantName(activity.plantId).toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesPlant && matchesSearch;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getActivityIcon = (activity: string) => {
    const activityLower = activity.toLowerCase();
    if (activityLower.includes('water')) return '💧';
    if (activityLower.includes('fertiliz')) return '🌱';
    if (activityLower.includes('prun')) return '✂️';
    if (activityLower.includes('repot')) return '🪴';
    if (activityLower.includes('pest')) return '🐛';
    return '🔧';
  };

  const thisWeekCount = filteredActivities.filter(a => {
    const activityDate = new Date(a.date);
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);
    return activityDate >= lastWeek;
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-slide-up">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Maintenance History</h2>
          <p className="text-sm text-muted-foreground">Track all your plant care activities</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <Card className="border border-border bg-white/80 backdrop-blur-sm hover-lift">
          <CardContent className="p-4 text-center">
            <div className="w-10 h-10 mx-auto mb-2 gradient-primary rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-primary">{filteredActivities.length}</p>
            <p className="text-xs text-muted-foreground">Total Activities</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-white/80 backdrop-blur-sm hover-lift">
          <CardContent className="p-4 text-center">
            <div className="w-10 h-10 mx-auto mb-2 gradient-accent rounded-lg flex items-center justify-center">
              <Filter className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-accent">{new Set(filteredActivities.map(a => a.plantId)).size}</p>
            <p className="text-xs text-muted-foreground">Plants Maintained</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-white/80 backdrop-blur-sm hover-lift">
          <CardContent className="p-4 text-center">
            <div className="w-10 h-10 mx-auto mb-2 bg-green-500 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-green-600">{thisWeekCount}</p>
            <p className="text-xs text-muted-foreground">This Week</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-white/80 backdrop-blur-sm hover-lift">
          <CardContent className="p-4 text-center">
            <div className="w-10 h-10 mx-auto mb-2 bg-orange-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-orange-600">{plants.length}</p>
            <p className="text-xs text-muted-foreground">Total Plants</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border border-border bg-white/80 backdrop-blur-sm animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <CardContent className="p-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="plantFilter" className="text-sm font-medium flex items-center gap-2 mb-1.5">
                <Filter className="w-4 h-4 text-primary" />
                Filter by Plant
              </Label>
              <select
                id="plantFilter"
                value={selectedPlantId}
                onChange={(e) => setSelectedPlantId(e.target.value)}
                className="w-full h-10 px-3 border border-input rounded-lg bg-background text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              >
                <option value="">All Plants</option>
                {plants.map((plant) => (
                  <option key={plant.id} value={plant.id}>
                    {plant.name} ({plant.type})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <Label htmlFor="searchTerm" className="text-sm font-medium flex items-center gap-2 mb-1.5">
                <Search className="w-4 h-4 text-primary" />
                Search Activities
              </Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="searchTerm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by activity or plant..."
                  className="pl-9 h-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border border-border bg-white/80 backdrop-blur-sm overflow-hidden animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <CardHeader className="border-b border-border bg-gradient-to-r from-primary/5 to-accent/5 py-4">
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            Activity Log
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {filteredActivities.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                <Activity className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground font-medium">No activities found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30">
                    <TableHead className="font-semibold">Activity</TableHead>
                    <TableHead className="font-semibold">Plant</TableHead>
                    <TableHead className="font-semibold">Type</TableHead>
                    <TableHead className="font-semibold">Date</TableHead>
                    <TableHead className="font-semibold">Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredActivities
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .map((activity, index) => (
                      <TableRow 
                        key={activity.id} 
                        className="hover:bg-primary/5 transition-colors animate-fade-in"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{getActivityIcon(activity.activity)}</span>
                            <span className="font-medium">{activity.activity}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-medium text-primary">{getPlantName(activity.plantId)}</span>
                        </TableCell>
                        <TableCell>
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                            getPlantType(activity.plantId) === 'indoor' 
                              ? 'bg-primary/10 text-primary' 
                              : 'bg-accent/10 text-accent'
                          }`}>
                            {getPlantType(activity.plantId)}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5 text-muted-foreground">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(activity.date)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground line-clamp-2">
                            {activity.notes || '-'}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default MaintenanceHistory;
