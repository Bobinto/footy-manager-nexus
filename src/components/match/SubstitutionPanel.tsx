
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Team } from '@/contexts/GameContext';

interface PlayerPosition {
  id: string;
  x: number;
  y: number;
  team: 'home' | 'away';
  number: number;
  highlight?: boolean;
  name?: string;
  hasBall?: boolean;
}

interface MatchEvent {
  id: string;
  minute: number;
  type: 'goal' | 'shot' | 'card' | 'sub' | 'info' | 'throw-in' | 'corner' | 'free-kick' | 'penalty';
  team: 'home' | 'away';
  text: string;
}

interface SubstitutionPanelProps {
  positions: PlayerPosition[];
  setPositions: React.Dispatch<React.SetStateAction<PlayerPosition[]>>;
  substitutes: {home: PlayerPosition[], away: PlayerPosition[]};
  setSubstitutes: React.Dispatch<React.SetStateAction<{home: PlayerPosition[], away: PlayerPosition[]}>>;
  matchEvents: MatchEvent[];
  setMatchEvents: React.Dispatch<React.SetStateAction<MatchEvent[]>>;
  minute: number;
  currentTeam: Team;
  isHomeTeam: boolean;
  isPlaying: boolean;
}

const SubstitutionPanel: React.FC<SubstitutionPanelProps> = ({
  positions,
  setPositions,
  substitutes,
  setSubstitutes,
  matchEvents,
  setMatchEvents,
  minute,
  currentTeam,
  isHomeTeam,
  isPlaying
}) => {
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [selectedSubstitute, setSelectedSubstitute] = useState<string | null>(null);
  
  // Filter for own team players only
  const teamPlayers = positions.filter(p => p.team === (isHomeTeam ? 'home' : 'away'));
  const teamSubs = substitutes[isHomeTeam ? 'home' : 'away'];
  
  const handleSubstitution = () => {
    if (selectedPlayer && selectedSubstitute) {
      // Find the selected player and substitute
      const playerToRemove = positions.find(p => p.id === selectedPlayer);
      const subToAdd = teamSubs.find(s => s.id === selectedSubstitute);
      
      if (playerToRemove && subToAdd) {
        // Update positions - replace player with substitute
        setPositions(prev => prev.map(p => 
          p.id === selectedPlayer 
            ? { ...subToAdd, x: playerToRemove.x, y: playerToRemove.y } 
            : p
        ));
        
        // Update substitutes - remove used substitute and add player to bench
        setSubstitutes(prev => {
          const team = isHomeTeam ? 'home' : 'away';
          return {
            ...prev,
            [team]: [
              ...prev[team].filter(s => s.id !== selectedSubstitute),
              { ...playerToRemove, x: 0, y: 0 }
            ]
          };
        });
        
        // Add substitution event
        setMatchEvents(prev => [...prev, {
          id: `event-${Date.now()}`,
          minute,
          type: 'sub',
          team: isHomeTeam ? 'home' : 'away',
          text: `Substitution: ${subToAdd.name} replaces ${playerToRemove.name}`
        }]);
        
        // Reset selections
        setSelectedPlayer(null);
        setSelectedSubstitute(null);
        
        toast.success("Substitution made", {
          description: `${subToAdd.name} has replaced ${playerToRemove.name}`
        });
      }
    }
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Substitutions</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Player selection */}
        <div className="space-y-2">
          <div className="text-sm font-medium">Select player to substitute:</div>
          <Select value={selectedPlayer || ""} onValueChange={setSelectedPlayer}>
            <SelectTrigger>
              <SelectValue placeholder="Select player" />
            </SelectTrigger>
            <SelectContent>
              {teamPlayers.map(player => (
                <SelectItem key={player.id} value={player.id}>
                  #{player.number} {player.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <div className="text-sm font-medium">Substitute with:</div>
          <Select 
            value={selectedSubstitute || ""} 
            onValueChange={setSelectedSubstitute}
            disabled={!selectedPlayer}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select substitute" />
            </SelectTrigger>
            <SelectContent>
              {teamSubs.map(sub => (
                <SelectItem key={sub.id} value={sub.id}>
                  #{sub.number} {sub.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button 
            className="w-full"
            disabled={!selectedPlayer || !selectedSubstitute || isPlaying}
            onClick={handleSubstitution}
          >
            Make Substitution
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SubstitutionPanel;
