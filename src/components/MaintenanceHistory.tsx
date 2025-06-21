
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plant, MaintenanceActivity } from "@/pages/Index";
import { Calendar, Activity, FileText } from "lucide-react";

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
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="plantFilter">Filter by Plant</Label>
          <select
            id="plantFilter"
            value={selectedPlantId}
            onChange={(e) => setSelectedPlantId(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md"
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
          <Label htmlFor="searchTerm">Search Activities</Label>
          <Input
            id="searchTerm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by activity, notes, or plant name..."
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {filteredActivities.length}
            </div>
            <div className="text-sm text-gray-600">Total Activities</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {new Set(filteredActivities.map(a => a.plantId)).size}
            </div>
            <div className="text-sm text-gray-600">Plants Maintained</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {filteredActivities.filter(a => {
                const activityDate = new Date(a.date);
                const lastWeek = new Date();
                lastWeek.setDate(lastWeek.getDate() - 7);
                return activityDate >= lastWeek;
              }).length}
            </div>
            <div className="text-sm text-gray-600">This Week</div>
          </CardContent>
        </Card>
      </div>

      {/* Activity List */}
      <div className="space-y-4">
        {filteredActivities.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-gray-500">
              <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No maintenance activities found</p>
              <p>Try adjusting your filters or log some activities first!</p>
            </CardContent>
          </Card>
        ) : (
          filteredActivities
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((activity) => (
              <Card key={activity.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">
                        {getActivityIcon(activity.activity)}
                      </span>
                      <div>
                        <h4 className="font-semibold text-lg">{activity.activity}</h4>
                        <p className="text-green-700 font-medium">
                          {getPlantName(activity.plantId)}
                          <span className="text-sm text-gray-500 ml-2">
                            ({getPlantType(activity.plantId)})
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {formatDate(activity.date)}
                    </div>
                  </div>

                  {activity.notes && (
                    <div className="bg-gray-50 p-3 rounded-md">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">Notes:</span>
                      </div>
                      <p className="text-sm text-gray-600">{activity.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
        )}
      </div>
    </div>
  );
};

export default MaintenanceHistory;
