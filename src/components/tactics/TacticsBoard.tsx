
import React, { useState, useEffect } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PlayerPositionBoard from './PlayerPositionBoard';
import PlayerRolePanel from './PlayerRolePanel';

// Define position coordinates for different formations
const formationPositions = {
  '4-4-2': [
    { id: 'gk', position: { x: 50, y: 90 }, role: 'GK' },
    { id: 'lb', position: { x: 20, y: 70 }, role: 'LB' },
    { id: 'cb1', position: { x: 40, y: 70 }, role: 'CB' },
    { id: 'cb2', position: { x: 60, y: 70 }, role: 'CB' },
    { id: 'rb', position: { x: 80, y: 70 }, role: 'RB' },
    { id: 'lm', position: { x: 20, y: 50 }, role: 'LM' },
    { id: 'cm1', position: { x: 40, y: 50 }, role: 'CM' },
    { id: 'cm2', position: { x: 60, y: 50 }, role: 'CM' },
    { id: 'rm', position: { x: 80, y: 50 }, role: 'RM' },
    { id: 'st1', position: { x: 40, y: 30 }, role: 'ST' },
    { id: 'st2', position: { x: 60, y: 30 }, role: 'ST' }
  ],
  '4-3-3': [
    { id: 'gk', position: { x: 50, y: 90 }, role: 'GK' },
    { id: 'lb', position: { x: 20, y: 70 }, role: 'LB' },
    { id: 'cb1', position: { x: 40, y: 70 }, role: 'CB' },
    { id: 'cb2', position: { x: 60, y: 70 }, role: 'CB' },
    { id: 'rb', position: { x: 80, y: 70 }, role: 'RB' },
    { id: 'cm1', position: { x: 30, y: 50 }, role: 'CM' },
    { id: 'cm2', position: { x: 50, y: 50 }, role: 'CM' },
    { id: 'cm3', position: { x: 70, y: 50 }, role: 'CM' },
    { id: 'lw', position: { x: 25, y: 30 }, role: 'LW' },
    { id: 'st', position: { x: 50, y: 30 }, role: 'ST' },
    { id: 'rw', position: { x: 75, y: 30 }, role: 'RW' }
  ],
  '4-2-3-1': [
    { id: 'gk', position: { x: 50, y: 90 }, role: 'GK' },
    { id: 'lb', position: { x: 20, y: 70 }, role: 'LB' },
    { id: 'cb1', position: { x: 40, y: 70 }, role: 'CB' },
    { id: 'cb2', position: { x: 60, y: 70 }, role: 'CB' },
    { id: 'rb', position: { x: 80, y: 70 }, role: 'RB' },
    { id: 'cdm1', position: { x: 40, y: 55 }, role: 'CDM' },
    { id: 'cdm2', position: { x: 60, y: 55 }, role: 'CDM' },
    { id: 'cam', position: { x: 50, y: 40 }, role: 'CAM' },
    { id: 'lw', position: { x: 25, y: 30 }, role: 'LW' },
    { id: 'rw', position: { x: 75, y: 30 }, role: 'RW' },
    { id: 'st', position: { x: 50, y: 20 }, role: 'ST' }
  ],
  '3-5-2': [
    { id: 'gk', position: { x: 50, y: 90 }, role: 'GK' },
    { id: 'cb1', position: { x: 30, y: 70 }, role: 'CB' },
    { id: 'cb2', position: { x: 50, y: 70 }, role: 'CB' },
    { id: 'cb3', position: { x: 70, y: 70 }, role: 'CB' },
    { id: 'lwb', position: { x: 15, y: 55 }, role: 'LWB' },
    { id: 'cm1', position: { x: 35, y: 50 }, role: 'CM' },
    { id: 'cm2', position: { x: 50, y: 50 }, role: 'CM' },
    { id: 'cm3', position: { x: 65, y: 50 }, role: 'CM' },
    { id: 'rwb', position: { x: 85, y: 55 }, role: 'RWB' },
    { id: 'st1', position: { x: 40, y: 30 }, role: 'ST' },
    { id: 'st2', position: { x: 60, y: 30 }, role: 'ST' }
  ],
  '4-4-1-1': [
    { id: 'gk', position: { x: 50, y: 90 }, role: 'GK' },
    { id: 'lb', position: { x: 20, y: 70 }, role: 'LB' },
    { id: 'cb1', position: { x: 40, y: 70 }, role: 'CB' },
    { id: 'cb2', position: { x: 60, y: 70 }, role: 'CB' },
    { id: 'rb', position: { x: 80, y: 70 }, role: 'RB' },
    { id: 'lm', position: { x: 20, y: 50 }, role: 'LM' },
    { id: 'cm1', position: { x: 40, y: 50 }, role: 'CM' },
    { id: 'cm2', position: { x: 60, y: 50 }, role: 'CM' },
    { id: 'rm', position: { x: 80, y: 50 }, role: 'RM' },
    { id: 'cam', position: { x: 50, y: 35 }, role: 'CAM' },
    { id: 'st', position: { x: 50, y: 20 }, role: 'ST' }
  ],
  '5-3-2': [
    { id: 'gk', position: { x: 50, y: 90 }, role: 'GK' },
    { id: 'lwb', position: { x: 10, y: 65 }, role: 'LWB' },
    { id: 'cb1', position: { x: 30, y: 75 }, role: 'CB' },
    { id: 'cb2', position: { x: 50, y: 80 }, role: 'CB' },
    { id: 'cb3', position: { x: 70, y: 75 }, role: 'CB' },
    { id: 'rwb', position: { x: 90, y: 65 }, role: 'RWB' },
    { id: 'cm1', position: { x: 30, y: 50 }, role: 'CM' },
    { id: 'cm2', position: { x: 50, y: 50 }, role: 'CM' },
    { id: 'cm3', position: { x: 70, y: 50 }, role: 'CM' },
    { id: 'st1', position: { x: 40, y: 30 }, role: 'ST' },
    { id: 'st2', position: { x: 60, y: 30 }, role: 'ST' }
  ]
};

export interface TeamPosition {
  id: string;
  position: {
    x: number;
    y: number;
  };
  role: string;
  playerId?: string;
  playerName?: string;
  specificRole?: string;
  duty?: 'Defend' | 'Support' | 'Attack';
}

export const roleInstructions = {
  'GK': ['Sweeper Keeper', 'Defensive Keeper', 'Traditional Keeper'],
  'CB': ['Ball Playing Defender', 'Stopper', 'Cover', 'No-nonsense Defender'],
  'LB': ['Wing Back', 'Inverted Wing Back', 'Full Back', 'Complete Wing Back'],
  'RB': ['Wing Back', 'Inverted Wing Back', 'Full Back', 'Complete Wing Back'],
  'LWB': ['Wing Back', 'Inverted Wing Back', 'Complete Wing Back'],
  'RWB': ['Wing Back', 'Inverted Wing Back', 'Complete Wing Back'],
  'CM': ['Box to Box', 'Deep Lying Playmaker', 'Ball Winner', 'Advanced Playmaker', 'Mezzala'],
  'CDM': ['Anchor Man', 'Deep Lying Playmaker', 'Ball Winner', 'Half Back'],
  'CAM': ['Advanced Playmaker', 'Attacking Midfielder', 'Shadow Striker', 'Enganche'],
  'LM': ['Winger', 'Inside Forward', 'Wide Playmaker', 'Wide Midfielder'],
  'RM': ['Winger', 'Inside Forward', 'Wide Playmaker', 'Wide Midfielder'],
  'LW': ['Winger', 'Inside Forward', 'Inverted Winger', 'Wide Forward'],
  'RW': ['Winger', 'Inside Forward', 'Inverted Winger', 'Wide Forward'],
  'ST': ['Advanced Forward', 'Target Man', 'Complete Forward', 'Poacher', 'False Nine', 'Pressing Forward']
};

const TacticsBoard = () => {
  const { state, dispatch } = useGame();
  const { currentTeam } = state;
  
  const [formation, setFormation] = useState(currentTeam?.formation || '4-4-2');
  const [style, setStyle] = useState(currentTeam?.tactics.style || 'Balanced');
  const [mentality, setMentality] = useState(currentTeam?.tactics.mentality || 'Balanced');
  const [width, setWidth] = useState(currentTeam?.tactics.width || 50);
  const [tempo, setTempo] = useState(currentTeam?.tactics.tempo || 50);
  const [pressing, setPressing] = useState(currentTeam?.tactics.pressing || 50);
  const [teamPositions, setTeamPositions] = useState<TeamPosition[]>([]);
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [playerRole, setPlayerRole] = useState<string>('');
  const [specificRole, setSpecificRole] = useState<string>('');
  const [playerDuty, setPlayerDuty] = useState<'Defend' | 'Support' | 'Attack'>('Support');
  
  useEffect(() => {
    if (currentTeam) {
      // Load positions for the current formation with player information
      const positionsWithPlayers = formationPositions[formation as keyof typeof formationPositions].map((pos, index) => {
        // Match position to a suitable player based on role
        const suitablePlayer = currentTeam.players.find(player => {
          if (pos.role === 'GK') return player.position === 'GK';
          if (['LB', 'CB', 'RB', 'LWB', 'RWB'].includes(pos.role)) return player.position === 'DEF';
          if (['CM', 'CDM', 'CAM', 'LM', 'RM'].includes(pos.role)) return player.position === 'MID';
          if (['ST', 'LW', 'RW'].includes(pos.role)) return player.position === 'FWD';
          return false;
        });
        
        return {
          ...pos,
          playerId: suitablePlayer?.id || undefined,
          playerName: suitablePlayer?.name || undefined,
          specificRole: roleInstructions[pos.role as keyof typeof roleInstructions]?.[0] || undefined,
          duty: 'Support' as const
        };
      });
      
      setTeamPositions(positionsWithPlayers);
    }
  }, [currentTeam, formation]);
  
  useEffect(() => {
    // Set role when selected player changes
    if (selectedPlayer) {
      const player = teamPositions.find(p => p.id === selectedPlayer);
      if (player) {
        setPlayerRole(player.role);
        setSpecificRole(player.specificRole || roleInstructions[player.role as keyof typeof roleInstructions]?.[0] || '');
        setPlayerDuty(player.duty || 'Support');
      }
    }
  }, [selectedPlayer, teamPositions]);
  
  if (!currentTeam) {
    return <div>No team selected</div>;
  }
  
  const handlePlayerClick = (id: string) => {
    setSelectedPlayer(id === selectedPlayer ? null : id);
  };
  
  const handleSpecificRoleChange = (role: string) => {
    if (selectedPlayer) {
      const newPositions = teamPositions.map(p => 
        p.id === selectedPlayer ? { ...p, specificRole: role } : p
      );
      setTeamPositions(newPositions);
      setSpecificRole(role);
    }
  };
  
  const handleDutyChange = (duty: 'Defend' | 'Support' | 'Attack') => {
    if (selectedPlayer) {
      const newPositions = teamPositions.map(p => 
        p.id === selectedPlayer ? { ...p, duty } : p
      );
      setTeamPositions(newPositions);
      setPlayerDuty(duty);
    }
  };
  
  const handlePositionUpdate = (id: string, newPos: { x: number, y: number }) => {
    setTeamPositions(prev => 
      prev.map(p => p.id === id ? { ...p, position: newPos } : p)
    );
  };
  
  const handleSaveTactics = () => {
    dispatch({
      type: 'UPDATE_TACTICS',
      payload: {
        formation,
        tactics: {
          style,
          mentality,
          width,
          tempo,
          pressing
        }
      }
    });
    
    toast.success('Tactics updated successfully!');
  };
  
  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="glass-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-2xl font-bold">Team Tactics</CardTitle>
          <p className="text-muted-foreground">Customize your formation and playing style</p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="formation">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="formation">Formation</TabsTrigger>
              <TabsTrigger value="instructions">Team Instructions</TabsTrigger>
              <TabsTrigger value="roles">Player Roles</TabsTrigger>
            </TabsList>
            
            <TabsContent value="formation" className="pt-4 animate-fade-in">
              <div className="flex md:flex-row flex-col gap-6">
                <div className="md:w-2/3 w-full">
                  <PlayerPositionBoard 
                    positions={teamPositions}
                    onPositionUpdate={handlePositionUpdate}
                    onPlayerClick={handlePlayerClick}
                    selectedPlayerId={selectedPlayer}
                    teamColors={currentTeam.colors}
                  />
                  
                  {selectedPlayer && (
                    <div className="mt-4 p-3 border border-border rounded-md bg-background/50">
                      <h3 className="font-semibold mb-2">
                        {teamPositions.find(p => p.id === selectedPlayer)?.playerName || 'Player'} - {playerRole}
                      </h3>
                      <div className="grid grid-cols-3 gap-2">
                        <Button 
                          size="sm" 
                          variant={playerDuty === 'Defend' ? 'default' : 'outline'}
                          onClick={() => handleDutyChange('Defend')}
                        >
                          Defend
                        </Button>
                        <Button 
                          size="sm" 
                          variant={playerDuty === 'Support' ? 'default' : 'outline'}
                          onClick={() => handleDutyChange('Support')}
                        >
                          Support
                        </Button>
                        <Button 
                          size="sm" 
                          variant={playerDuty === 'Attack' ? 'default' : 'outline'}
                          onClick={() => handleDutyChange('Attack')}
                        >
                          Attack
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="md:w-1/3 w-full space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="formation">Formation</Label>
                    <Select value={formation} onValueChange={setFormation}>
                      <SelectTrigger id="formation">
                        <SelectValue placeholder="Select formation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="4-4-2">4-4-2</SelectItem>
                        <SelectItem value="4-3-3">4-3-3</SelectItem>
                        <SelectItem value="4-2-3-1">4-2-3-1</SelectItem>
                        <SelectItem value="3-5-2">3-5-2</SelectItem>
                        <SelectItem value="4-4-1-1">4-4-1-1</SelectItem>
                        <SelectItem value="5-3-2">5-3-2</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="style">Playing Style</Label>
                    <Select value={style} onValueChange={setStyle}>
                      <SelectTrigger id="style">
                        <SelectValue placeholder="Select style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Possession">Possession</SelectItem>
                        <SelectItem value="Counter-attack">Counter-attack</SelectItem>
                        <SelectItem value="Balanced">Balanced</SelectItem>
                        <SelectItem value="High-Press">High-Press</SelectItem>
                        <SelectItem value="Defensive">Defensive</SelectItem>
                        <SelectItem value="Tiki-Taka">Tiki-Taka</SelectItem>
                        <SelectItem value="Gegenpressing">Gegenpressing</SelectItem>
                        <SelectItem value="Route One">Route One</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="mentality">Team Mentality</Label>
                    <Select value={mentality} onValueChange={setMentality}>
                      <SelectTrigger id="mentality">
                        <SelectValue placeholder="Select mentality" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Very Defensive">Very Defensive</SelectItem>
                        <SelectItem value="Defensive">Defensive</SelectItem>
                        <SelectItem value="Cautious">Cautious</SelectItem>
                        <SelectItem value="Balanced">Balanced</SelectItem>
                        <SelectItem value="Positive">Positive</SelectItem>
                        <SelectItem value="Attacking">Attacking</SelectItem>
                        <SelectItem value="Very Attacking">Very Attacking</SelectItem>
                        <SelectItem value="Overload">Overload</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button onClick={handleSaveTactics} className="w-full mt-4">
                    Save Tactics
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="instructions" className="pt-4 animate-fade-in">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="width">Team Width</Label>
                    <span className="text-sm">{width}%</span>
                  </div>
                  <Slider
                    id="width"
                    min={0}
                    max={100}
                    step={1}
                    value={[width]}
                    onValueChange={(values) => setWidth(values[0])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Narrow</span>
                    <span>Wide</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="tempo">Tempo</Label>
                    <span className="text-sm">{tempo}%</span>
                  </div>
                  <Slider
                    id="tempo"
                    min={0}
                    max={100}
                    step={1}
                    value={[tempo]}
                    onValueChange={(values) => setTempo(values[0])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Slow</span>
                    <span>Fast</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="pressing">Pressing Intensity</Label>
                    <span className="text-sm">{pressing}%</span>
                  </div>
                  <Slider
                    id="pressing"
                    min={0}
                    max={100}
                    step={1}
                    value={[pressing]}
                    onValueChange={(values) => setPressing(values[0])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Drop Back</span>
                    <span>High Press</span>
                  </div>
                </div>
                
                <Button onClick={handleSaveTactics} className="w-full mt-4">
                  Save Instructions
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="roles" className="pt-4 animate-fade-in">
              {selectedPlayer ? (
                <PlayerRolePanel 
                  selectedPlayer={teamPositions.find(p => p.id === selectedPlayer)}
                  playerRole={playerRole}
                  specificRole={specificRole}
                  playerDuty={playerDuty}
                  onRoleChange={handleSpecificRoleChange}
                  onDutyChange={handleDutyChange}
                />
              ) : (
                <div className="flex items-center justify-center h-64 text-muted-foreground">
                  Click on a player in the formation view to set their role
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default TacticsBoard;
