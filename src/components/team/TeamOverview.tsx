
import React, { useState } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { PlayerPosition } from '@/contexts/GameContext';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const formatValue = (num: number) => {
  if (num >= 1000000) {
    return `€${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `€${(num / 1000).toFixed(0)}K`;
  }
  return `€${num}`;
};

const getAttributeColor = (value: number) => {
  if (value >= 85) return 'bg-green-500';
  if (value >= 70) return 'bg-blue-500';
  if (value >= 60) return 'bg-yellow-500';
  return 'bg-red-500';
};

const TeamOverview = () => {
  const { state } = useGame();
  const { currentTeam } = state;
  const [selectedPosition, setSelectedPosition] = useState<PlayerPosition | 'ALL'>('ALL');
  const navigate = useNavigate();
  
  if (!currentTeam) {
    return <div>No team selected</div>;
  }
  
  const filteredPlayers = selectedPosition === 'ALL' 
    ? currentTeam.players 
    : currentTeam.players.filter(player => player.position === selectedPosition);
  
  const positionCounts = {
    GK: currentTeam.players.filter(p => p.position === 'GK').length,
    DEF: currentTeam.players.filter(p => p.position === 'DEF').length,
    MID: currentTeam.players.filter(p => p.position === 'MID').length,
    FWD: currentTeam.players.filter(p => p.position === 'FWD').length,
  };
  
  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="glass-card">
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-bold">{currentTeam.name}</CardTitle>
            <p className="text-muted-foreground">{currentTeam.formation} | Style: {currentTeam.tactics.style}</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={() => navigate('/tactics')}
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <span>Tactics</span>
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={() => navigate('/match')}
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <Trophy className="w-4 h-4" />
              </div>
              <span>Next Match</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-background/50 p-3 rounded-lg border border-border/30">
              <div className="text-sm text-muted-foreground">Players</div>
              <div className="text-2xl font-bold">{currentTeam.players.length}</div>
            </div>
            <div className="bg-background/50 p-3 rounded-lg border border-border/30">
              <div className="text-sm text-muted-foreground">Transfer Budget</div>
              <div className="text-2xl font-bold">{formatValue(currentTeam.budget.transfer)}</div>
            </div>
            <div className="bg-background/50 p-3 rounded-lg border border-border/30">
              <div className="text-sm text-muted-foreground">Wage Budget</div>
              <div className="text-2xl font-bold">{formatValue(currentTeam.budget.wage)}/week</div>
            </div>
            <div className="bg-background/50 p-3 rounded-lg border border-border/30">
              <div className="text-sm text-muted-foreground">Board Confidence</div>
              <div className="text-2xl font-bold">Good</div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="space-y-4">
        <Tabs defaultValue="squad">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="squad">Squad</TabsTrigger>
            <TabsTrigger value="stats">Team Stats</TabsTrigger>
          </TabsList>
          
          <TabsContent value="squad" className="pt-4 animate-fade-in">
            <div className="flex flex-wrap gap-2 mb-4">
              <Button 
                variant={selectedPosition === 'ALL' ? 'default' : 'outline'} 
                size="sm" 
                onClick={() => setSelectedPosition('ALL')}
              >
                All ({currentTeam.players.length})
              </Button>
              <Button 
                variant={selectedPosition === 'GK' ? 'default' : 'outline'} 
                size="sm" 
                onClick={() => setSelectedPosition('GK')}
              >
                GK ({positionCounts.GK})
              </Button>
              <Button 
                variant={selectedPosition === 'DEF' ? 'default' : 'outline'} 
                size="sm" 
                onClick={() => setSelectedPosition('DEF')}
              >
                DEF ({positionCounts.DEF})
              </Button>
              <Button 
                variant={selectedPosition === 'MID' ? 'default' : 'outline'} 
                size="sm" 
                onClick={() => setSelectedPosition('MID')}
              >
                MID ({positionCounts.MID})
              </Button>
              <Button 
                variant={selectedPosition === 'FWD' ? 'default' : 'outline'} 
                size="sm" 
                onClick={() => setSelectedPosition('FWD')}
              >
                FWD ({positionCounts.FWD})
              </Button>
            </div>
            
            <div className="bg-background/50 rounded-lg border border-border/30 overflow-hidden">
              <div className="grid grid-cols-12 text-xs font-medium p-3 bg-secondary">
                <div className="col-span-4">Name</div>
                <div className="col-span-1 text-center">Age</div>
                <div className="col-span-1 text-center">Pos</div>
                <div className="col-span-3">Rating</div>
                <div className="col-span-2">Value</div>
                <div className="col-span-1 text-right"></div>
              </div>
              <Separator />
              
              <div className="max-h-[400px] overflow-y-auto">
                {filteredPlayers.map((player) => {
                  // Calculate overall rating (simple average of attributes)
                  const overallRating = Math.round(
                    Object.values(player.attributes).reduce((sum, val) => sum + val, 0) / 
                    Object.values(player.attributes).length
                  );
                  
                  return (
                    <div key={player.id} className="group">
                      <div className="grid grid-cols-12 items-center p-3 hover:bg-secondary/50 transition-colors">
                        <div className="col-span-4 font-medium">{player.name}</div>
                        <div className="col-span-1 text-center">{player.age}</div>
                        <div className="col-span-1 text-center font-mono text-xs">
                          <span className={`
                            px-1.5 py-0.5 rounded 
                            ${player.position === 'GK' ? 'bg-yellow-500/10 text-yellow-600' : ''}
                            ${player.position === 'DEF' ? 'bg-blue-500/10 text-blue-600' : ''}
                            ${player.position === 'MID' ? 'bg-green-500/10 text-green-600' : ''}
                            ${player.position === 'FWD' ? 'bg-red-500/10 text-red-600' : ''}
                          `}>
                            {player.position}
                          </span>
                        </div>
                        <div className="col-span-3">
                          <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${getAttributeColor(overallRating)}`}>
                              {overallRating}
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 h-1 rounded-full">
                              <div 
                                className={`h-full rounded-full ${getAttributeColor(overallRating)}`} 
                                style={{ width: `${overallRating}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                        <div className="col-span-2 font-mono text-sm">
                          {formatValue(player.value)}
                        </div>
                        <div className="col-span-1 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <Separator />
                    </div>
                  );
                })}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="stats" className="pt-4 animate-fade-in">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-4">Team Attributes</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Attack</span>
                        <span className="text-sm font-medium">78</span>
                      </div>
                      <div className="stat-bar">
                        <div className="stat-bar-fill bg-red-500" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Midfield</span>
                        <span className="text-sm font-medium">82</span>
                      </div>
                      <div className="stat-bar">
                        <div className="stat-bar-fill bg-green-500" style={{ width: '82%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Defense</span>
                        <span className="text-sm font-medium">74</span>
                      </div>
                      <div className="stat-bar">
                        <div className="stat-bar-fill bg-blue-500" style={{ width: '74%' }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Team Chemistry</span>
                        <span className="text-sm font-medium">85</span>
                      </div>
                      <div className="stat-bar">
                        <div className="stat-bar-fill bg-purple-500" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Team Morale</span>
                        <span className="text-sm font-medium">79</span>
                      </div>
                      <div className="stat-bar">
                        <div className="stat-bar-fill bg-yellow-500" style={{ width: '79%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Board Confidence</span>
                        <span className="text-sm font-medium">70</span>
                      </div>
                      <div className="stat-bar">
                        <div className="stat-bar-fill bg-orange-500" style={{ width: '70%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TeamOverview;
