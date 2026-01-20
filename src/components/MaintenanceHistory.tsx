import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plant, MaintenanceActivity } from "@/pages/Index";
import { Calendar, Activity, FileText, Search } from "lucide-react";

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

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="plantFilter" className="text-sm font-medium">Filter by Plant</Label>
          <select
            id="plantFilter"
            value={selectedPlantId}
            onChange={(e) => setSelectedPlantId(e.target.value)}
            className="mt-1.5 w-full h-10 px-3 border border-input rounded-lg bg-background text-sm"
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
          <Label htmlFor="searchTerm" className="text-sm font-medium">Search</Label>
          <div className="relative mt-1.5">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="searchTerm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search activities..."
              className="pl-9"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="border border-border">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{filteredActivities.length}</p>
            <p className="text-xs text-muted-foreground">Activities</p>
          </CardContent>
        </Card>
        <Card className="border border-border">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">{new Set(filteredActivities.map(a => a.plantId)).size}</p>
            <p className="text-xs text-muted-foreground">Plants</p>
          </CardContent>
        </Card>
        <Card className="border border-border">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">
              {filteredActivities.filter(a => {
                const activityDate = new Date(a.date);
                const lastWeek = new Date();
                lastWeek.setDate(lastWeek.getDate() - 7);
                return activityDate >= lastWeek;
              }).length}
            </p>
            <p className="text-xs text-muted-foreground">This Week</p>
          </CardContent>
        </Card>
      </div>

      {/* Activity List */}
      <div className="space-y-3">
        {filteredActivities.length === 0 ? (
          <div className="text-center py-12">
            <Activity className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground">No activities found</p>
          </div>
        ) : (
          filteredActivities
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((activity, index) => (
              <Card 
                key={activity.id} 
                className="border border-border hover:shadow-sm transition-shadow animate-slide-up"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="text-xl">{getActivityIcon(activity.activity)}</span>
                      <div>
                        <h4 className="font-medium text-foreground">{activity.activity}</h4>
                        <p className="text-sm text-primary">
                          {getPlantName(activity.plantId)}
                          <span className="text-muted-foreground ml-1">({getPlantType(activity.plantId)})</span>
                        </p>
                        {activity.notes && (
                          <p className="text-sm text-muted-foreground mt-2 flex items-start gap-1">
                            <FileText className="w-3 h-3 mt-0.5 shrink-0" />
                            {activity.notes}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                      <Calendar className="w-3 h-3" />
                      {formatDate(activity.date)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
        )}
      </div>
    </div>
  );
};

export default MaintenanceHistory;
