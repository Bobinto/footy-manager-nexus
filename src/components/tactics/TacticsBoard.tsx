
import React, { useState } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface Position {
  x: number;
  y: number;
}

interface PlayerPosition {
  id: string;
  position: Position;
  role: string;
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
  ]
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
  
  if (!currentTeam) {
    return <div>No team selected</div>;
  }
  
  const positions = formationPositions[formation] || formationPositions['4-4-2'];
  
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
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="formation">Formation</TabsTrigger>
              <TabsTrigger value="instructions">Team Instructions</TabsTrigger>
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
                    {positions.map((pos, index) => (
                      <div 
                        key={pos.id}
                        className="player-dot team-home animate-pulse-subtle"
                        style={{
                          left: `${pos.position.x}%`,
                          top: `${pos.position.y}%`,
                          transform: 'translate(-50%, -50%)',
                          '--move-x': `${Math.sin(index) * 10}px`,
                          '--move-y': `${Math.cos(index) * 10}px`
                        } as React.CSSProperties}
                      >
                        {index + 1}
                      </div>
                    ))}
                  </div>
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
                        <SelectItem value="Balanced">Balanced</SelectItem>
                        <SelectItem value="Attacking">Attacking</SelectItem>
                        <SelectItem value="Very Attacking">Very Attacking</SelectItem>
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
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default TacticsBoard;
