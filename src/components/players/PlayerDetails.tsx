
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Player, PlayerAttribute } from '@/contexts/GameContext';
import { Separator } from '@/components/ui/separator';

interface PlayerDetailsProps {
  player: Player;
}

const formatValue = (num: number) => {
  if (num >= 1000000) {
    return `€${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `€${(num / 1000).toFixed(0)}K`;
  }
  return `€${num}`;
};

const getAttributeColor = (value: number) => {
  if (value >= 85) return 'text-green-500';
  if (value >= 70) return 'text-blue-500';
  if (value >= 60) return 'text-yellow-500';
  return 'text-red-500';
};

const getAttributeBarColor = (value: number) => {
  if (value >= 85) return 'bg-green-500';
  if (value >= 70) return 'bg-blue-500';
  if (value >= 60) return 'bg-yellow-500';
  return 'bg-red-500';
};

const PlayerDetails: React.FC<PlayerDetailsProps> = ({ player }) => {
  // Calculate overall rating (simple average of attributes)
  const overallRating = Math.round(
    Object.values(player.attributes).reduce((sum, val) => sum + val, 0) / 
    Object.values(player.attributes).length
  );
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-bold">{player.name}</CardTitle>
        <div className="text-sm text-muted-foreground">
          {player.age} years • {player.nationality} • {player.position}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Value</div>
            <div className="font-medium">{formatValue(player.value)}</div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Wage</div>
            <div className="font-medium">{formatValue(player.wage)}/week</div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Form</div>
            <div className="font-medium">{player.form}/10</div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-muted-foreground">Morale</div>
            <div className="font-medium">{player.morale}/10</div>
          </div>
        </div>
        
        <Separator />
        
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${getAttributeBarColor(overallRating)}`}>
              {overallRating}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-lg">Overall Rating</div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full">
                <div 
                  className={`h-full rounded-full ${getAttributeBarColor(overallRating)}`} 
                  style={{ width: `${overallRating}%` }}
                ></div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(Object.entries(player.attributes) as [PlayerAttribute, number][]).map(([key, value]) => (
              <div key={key} className="space-y-1">
                <div className="flex justify-between items-center">
                  <div className="text-sm capitalize">{key}</div>
                  <div className={`text-sm font-semibold ${getAttributeColor(value)}`}>{value}</div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full">
                  <div 
                    className={`h-full rounded-full ${getAttributeBarColor(value)}`} 
                    style={{ width: `${value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlayerDetails;
