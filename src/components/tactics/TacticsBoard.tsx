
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
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd';

interface Position {
  x: number;
  y: number;
}

interface PlayerPosition {
  id: string;
  position: Position;
  role: string;
  playerId?: string;
  playerName?: string;
}

const formationPositions: Record<string, PlayerPosition[]> = {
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

const roleInstructions = {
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

type DutyType = 'Defend' | 'Support' | 'Attack';

const TacticsBoard = () => {
  const { state, dispatch } = useGame();
  const { currentTeam } = state;
  
  const [formation, setFormation] = useState(currentTeam?.formation || '4-4-2');
  const [style, setStyle] = useState(currentTeam?.tactics.style || 'Balanced');
  const [mentality, setMentality] = useState(currentTeam?.tactics.mentality || 'Balanced');
  const [width, setWidth] = useState(currentTeam?.tactics.width || 50);
  const [tempo, setTempo] = useState(currentTeam?.tactics.tempo || 50);
  const [pressing, setPressing] = useState(currentTeam?.tactics.pressing || 50);
  const [teamPositions, setTeamPositions] = useState<PlayerPosition[]>([]);
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [playerRole, setPlayerRole] = useState<string>('');
  const [playerDuty, setPlayerDuty] = useState<DutyType>('Support');
  const [isDragging, setIsDragging] = useState(false);
  
  useEffect(() => {
    if (currentTeam) {
      // Load positions for the current formation with player information
      const positionsWithPlayers = formationPositions[formation].map((pos, index) => {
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
          playerName: suitablePlayer?.name || undefined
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
      }
    }
  }, [selectedPlayer, teamPositions]);
  
  if (!currentTeam) {
    return <div>No team selected</div>;
  }
  
  const handlePlayerClick = (id: string) => {
    setSelectedPlayer(id === selectedPlayer ? null : id);
  };
  
  const handleRoleChange = (role: string) => {
    if (selectedPlayer) {
      const newPositions = teamPositions.map(p => 
        p.id === selectedPlayer ? { ...p, role } : p
      );
      setTeamPositions(newPositions);
      setPlayerRole(role);
    }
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
  
  const handlePlayerDragStart = () => {
    setIsDragging(true);
  };
  
  const handlePlayerDragEnd = () => {
    setIsDragging(false);
  };
  
  const handlePlayerDrag = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    
    if (!isDragging) return;
    
    // Get the position within the pitch element
    const pitch = e.currentTarget.parentElement;
    if (!pitch) return;
    
    const rect = pitch.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Update the position (constrained to the pitch)
    const newX = Math.max(5, Math.min(95, x));
    const newY = Math.max(5, Math.min(95, y));
    
    setTeamPositions(prev => 
      prev.map(p => p.id === id 
        ? { ...p, position: { x: newX, y: newY } } 
        : p
      )
    );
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
                  <div 
                    className="w-full h-[500px] bg-pitch relative rounded-lg overflow-hidden border border-border"
                  >
                    {/* Pitch markings */}
                    <div className="absolute inset-0 pitch-pattern"></div>
                    
                    {/* Center circle */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-pitch-lines rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-pitch-lines rounded-full"></div>
                    
                    {/* Center line */}
                    <div className="absolute top-1/2 left-0 transform -translate-y-0.5 w-full h-1 bg-pitch-lines"></div>
                    
                    {/* Penalty areas */}
                    <div className="absolute top-[10%] left-1/2 transform -translate-x-1/2 w-48 h-20 border-2 border-pitch-lines"></div>
                    <div className="absolute bottom-[10%] left-1/2 transform -translate-x-1/2 w-48 h-20 border-2 border-pitch-lines"></div>
                    
                    {/* Goal areas */}
                    <div className="absolute top-[15%] left-1/2 transform -translate-x-1/2 w-24 h-8 border-2 border-pitch-lines"></div>
                    <div className="absolute bottom-[15%] left-1/2 transform -translate-x-1/2 w-24 h-8 border-2 border-pitch-lines"></div>
                    
                    {/* Player positions */}
                    {teamPositions.map((pos) => (
                      <div 
                        key={pos.id}
                        className={`player-dot team-home ${selectedPlayer === pos.id ? 'ring-2 ring-yellow-400 scale-125' : ''} cursor-move`}
                        style={{
                          left: `${pos.position.x}%`,
                          top: `${pos.position.y}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        onClick={() => handlePlayerClick(pos.id)}
                        draggable="true"
                        onDragStart={handlePlayerDragStart}
                        onDrag={(e) => handlePlayerDrag(e, pos.id)}
                        onDragEnd={handlePlayerDragEnd}
                      >
                        <span className="sr-only">{pos.role}</span>
                        {pos.id.replace(/[0-9]/g, '')}
                      </div>
                    ))}
                    
                    {/* Name labels for the selected player */}
                    {selectedPlayer && (
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-background/80 rounded-md px-3 py-1 text-sm">
                        {teamPositions.find(p => p.id === selectedPlayer)?.playerName || 'No player assigned'}
                      </div>
                    )}
                  </div>
                  
                  {selectedPlayer && (
                    <div className="mt-4 p-3 border border-border rounded-md bg-background/50">
                      <h3 className="font-semibold mb-2">
                        {teamPositions.find(p => p.id === selectedPlayer)?.playerName || 'Player'} - {playerRole}
                      </h3>
                      <div className="grid grid-cols-3 gap-2">
                        <Button 
                          size="sm" 
                          variant={playerDuty === 'Defend' ? 'default' : 'outline'}
                          onClick={() => setPlayerDuty('Defend')}
                        >
                          Defend
                        </Button>
                        <Button 
                          size="sm" 
                          variant={playerDuty === 'Support' ? 'default' : 'outline'}
                          onClick={() => setPlayerDuty('Support')}
                        >
                          Support
                        </Button>
                        <Button 
                          size="sm" 
                          variant={playerDuty === 'Attack' ? 'default' : 'outline'}
                          onClick={() => setPlayerDuty('Attack')}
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
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">
                    {teamPositions.find(p => p.id === selectedPlayer)?.playerName || 'Player'} - {playerRole}
                  </h3>
                  
                  <div className="space-y-2">
                    <Label>Player Role</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {(roleInstructions[playerRole as keyof typeof roleInstructions] || []).map(role => (
                        <Button
                          key={role}
                          variant="outline"
                          className="justify-start"
                          onClick={() => handleRoleChange(role)}
                        >
                          {role}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Duty</Label>
                    <div className="flex gap-2">
                      <Button 
                        variant={playerDuty === 'Defend' ? 'default' : 'outline'}
                        onClick={() => setPlayerDuty('Defend')}
                        size="sm"
                      >
                        Defend
                      </Button>
                      <Button 
                        variant={playerDuty === 'Support' ? 'default' : 'outline'}
                        onClick={() => setPlayerDuty('Support')}
                        size="sm"
                      >
                        Support
                      </Button>
                      <Button 
                        variant={playerDuty === 'Attack' ? 'default' : 'outline'}
                        onClick={() => setPlayerDuty('Attack')}
                        size="sm"
                      >
                        Attack
                      </Button>
                    </div>
                  </div>
                  
                  <div className="rounded-md bg-muted p-4 text-sm">
                    <p className="font-medium mb-2">Role Description:</p>
                    <p className="text-muted-foreground">
                      {playerRole === 'CM' && 'Central midfielders connect defense and attack, contributing to both build-up play and defensive coverage.'}
                      {playerRole === 'ST' && 'Strikers focus on scoring goals, making runs behind the defense, and providing an attacking outlet.'}
                      {playerRole === 'CB' && 'Central defenders focus on defensive positioning, tackling, and heading to prevent opposition attacks.'}
                      {playerRole === 'GK' && 'Goalkeepers protect the goal, organize the defense, and start attacking moves with their distribution.'}
                      {playerRole === 'LB' || playerRole === 'RB' ? 'Full backs provide width in attack and defensive coverage on the flanks.' : ''}
                      {(playerRole === 'LM' || playerRole === 'RM') && 'Wide midfielders provide width, crosses, and support both attacking and defensive phases.'}
                      {(playerRole === 'LW' || playerRole === 'RW') && 'Wingers focus on beating defenders 1v1, creating chances, and providing width in attack.'}
                      {playerRole === 'CAM' && 'Advanced playmakers operate between the lines, creating chances and connecting midfield to attack.'}
                      {playerRole === 'CDM' && 'Defensive midfielders shield the defense, break up opposition attacks, and start build-up play.'}
                    </p>
                  </div>
                </div>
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
