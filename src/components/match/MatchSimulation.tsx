import React, { useState, useEffect } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Pause, SkipForward, MessageSquare, ArrowUp, ArrowDown, Clipboard } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

interface MatchEvent {
  id: string;
  minute: number;
  type: 'goal' | 'shot' | 'card' | 'sub' | 'info';
  team: 'home' | 'away';
  text: string;
}

interface PlayerPosition {
  id: string;
  x: number;
  y: number;
  team: 'home' | 'away';
  number: number;
  highlight?: boolean;
}

const initialPositions: PlayerPosition[] = [
  // Home team (4-4-2)
  { id: 'h1', x: 50, y: 85, team: 'home', number: 1 }, // GK
  { id: 'h2', x: 20, y: 70, team: 'home', number: 2 }, // LB
  { id: 'h3', x: 40, y: 70, team: 'home', number: 3 }, // CB
  { id: 'h4', x: 60, y: 70, team: 'home', number: 4 }, // CB
  { id: 'h5', x: 80, y: 70, team: 'home', number: 5 }, // RB
  { id: 'h6', x: 20, y: 50, team: 'home', number: 6 }, // LM
  { id: 'h7', x: 40, y: 50, team: 'home', number: 7 }, // CM
  { id: 'h8', x: 60, y: 50, team: 'home', number: 8 }, // CM
  { id: 'h9', x: 80, y: 50, team: 'home', number: 9 }, // RM
  { id: 'h10', x: 40, y: 30, team: 'home', number: 10 }, // ST
  { id: 'h11', x: 60, y: 30, team: 'home', number: 11 }, // ST
  
  // Away team (4-4-2, flipped)
  { id: 'a1', x: 50, y: 15, team: 'away', number: 1 }, // GK
  { id: 'a2', x: 20, y: 30, team: 'away', number: 2 }, // LB
  { id: 'a3', x: 40, y: 30, team: 'away', number: 3 }, // CB
  { id: 'a4', x: 60, y: 30, team: 'away', number: 4 }, // CB
  { id: 'a5', x: 80, y: 30, team: 'away', number: 5 }, // RB
  { id: 'a6', x: 20, y: 50, team: 'away', number: 6 }, // LM
  { id: 'a7', x: 40, y: 50, team: 'away', number: 7 }, // CM
  { id: 'a8', x: 60, y: 50, team: 'away', number: 8 }, // CM
  { id: 'a9', x: 80, y: 50, team: 'away', number: 9 }, // RM
  { id: 'a10', x: 40, y: 70, team: 'away', number: 10 }, // ST
  { id: 'a11', x: 60, y: 70, team: 'away', number: 11 }, // ST
];

const MatchSimulation = () => {
  const { state } = useGame();
  const { currentTeam, upcomingMatches } = state;
  
  const [score, setScore] = useState({ home: 0, away: 0 });
  const [minute, setMinute] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [matchEvents, setMatchEvents] = useState<MatchEvent[]>([]);
  const [positions, setPositions] = useState<PlayerPosition[]>(initialPositions);
  const [stats, setStats] = useState({
    possession: [50, 50],
    shots: [0, 0],
    shotsOnTarget: [0, 0],
    corners: [0, 0],
    fouls: [0, 0]
  });
  
  const nextMatch = upcomingMatches?.[0] || null;
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying && minute < 90) {
      interval = setInterval(() => {
        // Advance match time
        setMinute(prev => {
          const newMinute = prev + 1;
          if (newMinute >= 90) {
            setIsPlaying(false);
            toast("Match finished!", {
              description: `Final Score: ${nextMatch?.homeTeam.name} ${score.home} - ${score.away} ${nextMatch?.awayTeam.name}`
            });
          }
          return newMinute;
        });
        
        // Random events based on probabilities
        const eventChance = Math.random();
        
        // Move players randomly
        setPositions(prevPositions => {
          return prevPositions.map(pos => {
            const xOffset = (Math.random() - 0.5) * 5; // Random movement -2.5 to 2.5
            const yOffset = (Math.random() - 0.5) * 5;
            
            // Add boundaries to keep players on the pitch
            const newX = Math.max(5, Math.min(95, pos.x + xOffset));
            const newY = Math.max(5, Math.min(95, pos.y + yOffset));
            
            return {
              ...pos,
              x: newX,
              y: newY,
              highlight: false // Reset highlights
            };
          });
        });
        
        // Shot event (10% chance per minute)
        if (eventChance < 0.10) {
          const team = Math.random() > 0.5 ? 'home' : 'away';
          const isOnTarget = Math.random() > 0.6; // 40% on target
          const isGoal = isOnTarget && Math.random() > 0.7; // 30% of on-target shots are goals
          
          // Update stats
          setStats(prev => {
            const newStats = { ...prev };
            newStats.shots[team === 'home' ? 0 : 1]++;
            if (isOnTarget) newStats.shotsOnTarget[team === 'home' ? 0 : 1]++;
            return newStats;
          });
          
          // Highlight players involved
          setPositions(prevPositions => {
            const teamPositions = prevPositions.filter(p => p.team === team);
            const shooterIndex = Math.floor(Math.random() * teamPositions.length);
            const shooter = teamPositions[shooterIndex];
            
            return prevPositions.map(pos => ({
              ...pos,
              highlight: pos.id === shooter.id
            }));
          });
          
          // Add event and potentially update score
          if (isGoal) {
            setScore(prev => ({
              ...prev,
              [team]: prev[team] + 1
            }));
            
            setMatchEvents(prev => [...prev, {
              id: `event-${prev.length}`,
              minute,
              type: 'goal',
              team,
              text: `GOAL! ${team === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name} scores!`
            }]);
            
            // Show toast for goal
            toast("GOAL!", {
              description: `${team === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name} scores in the ${minute}th minute!`
            });
          } else if (isOnTarget) {
            setMatchEvents(prev => [...prev, {
              id: `event-${prev.length}`,
              minute,
              type: 'shot',
              team,
              text: `Shot on target by ${team === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name}`
            }]);
          } else {
            setMatchEvents(prev => [...prev, {
              id: `event-${prev.length}`,
              minute,
              type: 'shot',
              team,
              text: `Shot off target by ${team === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name}`
            }]);
          }
        }
        
        // Other random events (card, corner, etc.)
        if (eventChance > 0.90 && eventChance < 0.95) {
          const team = Math.random() > 0.5 ? 'home' : 'away';
          setStats(prev => {
            const newStats = { ...prev };
            newStats.fouls[team === 'home' ? 0 : 1]++;
            return newStats;
          });
          
          setMatchEvents(prev => [...prev, {
            id: `event-${prev.length}`,
            minute,
            type: 'card',
            team,
            text: `Yellow card for ${team === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name} player`
          }]);
        }
        
        // Corner
        if (eventChance > 0.95) {
          const team = Math.random() > 0.5 ? 'home' : 'away';
          setStats(prev => {
            const newStats = { ...prev };
            newStats.corners[team === 'home' ? 0 : 1]++;
            return newStats;
          });
          
          setMatchEvents(prev => [...prev, {
            id: `event-${prev.length}`,
            minute,
            type: 'info',
            team,
            text: `Corner for ${team === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name}`
          }]);
        }
        
        // Possession updates
        if (minute % 5 === 0) {
          setStats(prev => {
            const possession = prev.possession;
            const randomShift = (Math.random() - 0.5) * 10; // -5 to +5
            let homePoss = possession[0] + randomShift;
            if (homePoss < 30) homePoss = 30;
            if (homePoss > 70) homePoss = 70;
            return {
              ...prev,
              possession: [Math.round(homePoss), Math.round(100 - homePoss)]
            };
          });
        }
      }, 1000); // 1 second per minute for fast simulation
    }
    
    return () => clearInterval(interval);
  }, [isPlaying, minute, nextMatch, score]);
  
  if (!currentTeam || !nextMatch) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">No upcoming matches scheduled.</p>
      </div>
    );
  }
  
  const isHomeTeam = currentTeam.id === nextMatch.homeTeam.id;
  
  const togglePlay = () => {
    if (minute >= 90) {
      // Reset match if finished
      setMinute(0);
      setScore({ home: 0, away: 0 });
      setMatchEvents([]);
      setPositions(initialPositions);
      setStats({
        possession: [50, 50],
        shots: [0, 0],
        shotsOnTarget: [0, 0],
        corners: [0, 0],
        fouls: [0, 0]
      });
    }
    setIsPlaying(!isPlaying);
  };
  
  const skipAhead = () => {
    const newMinute = Math.min(90, minute + 15);
    setMinute(newMinute);
    
    if (newMinute === 90) {
      setIsPlaying(false);
      toast("Match finished!", {
        description: `Final Score: ${nextMatch.homeTeam.name} ${score.home} - ${score.away} ${nextMatch.awayTeam.name}`
      });
    }
    
    // Simulate some random events during the skipped time
    const numberOfEvents = getRandomInt(1, 3);
    for (let i = 0; i < numberOfEvents; i++) {
      const eventMinute = getRandomInt(minute, newMinute);
      const team = Math.random() > 0.5 ? 'home' : 'away';
      const eventType = Math.random();
      
      if (eventType < 0.3) {
        // Goal
        setScore(prev => ({
          ...prev,
          [team]: prev[team] + 1
        }));
        
        setMatchEvents(prev => [...prev, {
          id: `event-${prev.length}`,
          minute: eventMinute,
          type: 'goal',
          team,
          text: `GOAL! ${team === 'home' ? nextMatch.homeTeam.name : nextMatch.awayTeam.name} scores!`
        }]);
      } else if (eventType < 0.7) {
        // Shot
        setStats(prev => {
          const newStats = { ...prev };
          newStats.shots[team === 'home' ? 0 : 1]++;
          newStats.shotsOnTarget[team === 'home' ? 0 : 1]++;
          return newStats;
        });
        
        setMatchEvents(prev => [...prev, {
          id: `event-${prev.length}`,
          minute: eventMinute,
          type: 'shot',
          team,
          text: `Shot on target by ${team === 'home' ? nextMatch.homeTeam.name : nextMatch.awayTeam.name}`
        }]);
      } else {
        // Card or corner
        const isCard = Math.random() > 0.5;
        
        if (isCard) {
          setStats(prev => {
            const newStats = { ...prev };
            newStats.fouls[team === 'home' ? 0 : 1]++;
            return newStats;
          });
          
          setMatchEvents(prev => [...prev, {
            id: `event-${prev.length}`,
            minute: eventMinute,
            type: 'card',
            team,
            text: `Yellow card for ${team === 'home' ? nextMatch.homeTeam.name : nextMatch.awayTeam.name} player`
          }]);
        } else {
          setStats(prev => {
            const newStats = { ...prev };
            newStats.corners[team === 'home' ? 0 : 1]++;
            return newStats;
          });
          
          setMatchEvents(prev => [...prev, {
            id: `event-${prev.length}`,
            minute: eventMinute,
            type: 'info',
            team,
            text: `Corner for ${team === 'home' ? nextMatch.homeTeam.name : nextMatch.awayTeam.name}`
          }]);
        }
      }
    }
    
    // Update possession
    setStats(prev => {
      const possession = prev.possession;
      const randomShift = (Math.random() - 0.5) * 20; // -10 to +10
      let homePoss = possession[0] + randomShift;
      if (homePoss < 30) homePoss = 30;
      if (homePoss > 70) homePoss = 70;
      return {
        ...prev,
        possession: [Math.round(homePoss), Math.round(100 - homePoss)]
      };
    });
  };
  
  const handleTeamTalk = () => {
    toast("Team Talk", {
      description: "You encouraged the team to maintain focus and keep pushing for a result."
    });
    
    // Add an event
    setMatchEvents(prev => [...prev, {
      id: `event-${prev.length}`,
      minute,
      type: 'info',
      team: isHomeTeam ? 'home' : 'away',
      text: `Manager gives team talk to ${isHomeTeam ? nextMatch.homeTeam.name : nextMatch.awayTeam.name}`
    }]);
  };
  
  const handleTacticalChange = (change: 'attacking' | 'defensive') => {
    const message = change === 'attacking' 
      ? "You switched to a more attacking approach." 
      : "You switched to a more defensive approach.";
      
    toast("Tactical Change", {
      description: message
    });
    
    // Add an event
    setMatchEvents(prev => [...prev, {
      id: `event-${prev.length}`,
      minute,
      type: 'info',
      team: isHomeTeam ? 'home' : 'away',
      text: `${isHomeTeam ? nextMatch.homeTeam.name : nextMatch.awayTeam.name} makes a tactical change: ${change === 'attacking' ? 'More attacking' : 'More defensive'}`
    }]);
  };
  
  return (
    <div className="space-y-6 animate-fade-in">
      <Card className="glass-card">
        <CardHeader className="pb-2">
          <CardTitle className="text-2xl font-bold">Match Day</CardTitle>
          <p className="text-muted-foreground">
            {nextMatch.competition} | {nextMatch.date}
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-background/50 rounded-lg p-4 border border-border/30 space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-md flex items-center justify-center">
                    <span className="text-primary font-bold">{nextMatch.homeTeam.shortName}</span>
                  </div>
                  <span className="text-lg font-semibold">{nextMatch.homeTeam.name}</span>
                </div>
                <div className="text-3xl font-bold">{score.home}</div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-accent/10 rounded-md flex items-center justify-center">
                    <span className="text-accent font-bold">{nextMatch.awayTeam.shortName}</span>
                  </div>
                  <span className="text-lg font-semibold">{nextMatch.awayTeam.name}</span>
                </div>
                <div className="text-3xl font-bold">{score.away}</div>
              </div>
              
              <div className="flex justify-center items-center mt-2">
                <div className="bg-primary/10 text-primary font-bold rounded-full px-4 py-1 text-sm">
                  {minute >= 90 ? 'FT' : minute === 0 ? 'Pre-Match' : `${minute}'`}
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={togglePlay}
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={skipAhead}
                disabled={minute >= 90}
              >
                <SkipForward className="h-4 w-4" />
              </Button>
              <Button 
                variant="outline" 
                className="ml-4"
                onClick={handleTeamTalk}
                disabled={!isHomeTeam}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Team Talk
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleTacticalChange('attacking')}
                disabled={!isHomeTeam}
              >
                <ArrowUp className="h-4 w-4 mr-2" />
                More Attacking
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleTacticalChange('defensive')}
                disabled={!isHomeTeam}
              >
                <ArrowDown className="h-4 w-4 mr-2" />
                More Defensive
              </Button>
            </div>
            
            <Tabs defaultValue="pitch">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="pitch">Match View</TabsTrigger>
                <TabsTrigger value="events">Commentary</TabsTrigger>
                <TabsTrigger value="stats">Stats</TabsTrigger>
              </TabsList>
              
              <TabsContent value="pitch" className="pt-4 animate-fade-in">
                <div 
                  className="w-full h-[400px] bg-pitch relative rounded-lg overflow-hidden border border-border"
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
                  {positions.map((player) => (
                    <div 
                      key={player.id}
                      className={`player-dot ${player.team === 'home' ? 'team-home' : 'team-away'} ${player.highlight ? 'ring-2 ring-yellow-400 scale-125' : ''}`}
                      style={{
                        left: `${player.x}%`,
                        top: `${player.y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    >
                      {player.number}
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="events" className="pt-4 animate-fade-in">
                <div className="bg-background/50 rounded-lg border border-border/30 h-[400px] overflow-y-auto p-4">
                  {matchEvents.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-muted-foreground">The match hasn't started yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {[...matchEvents].reverse().map((event) => (
                        <div key={event.id} className="flex items-start gap-3 pb-2 border-b border-border/20 last:border-0">
                          <div className="font-mono text-sm font-medium w-8">{event.minute}'</div>
                          <div className={`w-2 h-2 rounded-full mt-1.5 ${
                            event.type === 'goal' ? 'bg-red-500' : 
                            event.type === 'card' ? 'bg-yellow-500' :
                            event.type === 'shot' ? 'bg-blue-500' : 'bg-gray-500'
                          }`}></div>
                          <div className="flex-1">
                            <p>{event.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="stats" className="pt-4 animate-fade-in">
                <div className="bg-background/50 rounded-lg border border-border/30 h-[400px] overflow-y-auto p-4">
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <div className="font-semibold">{stats.possession[0]}%</div>
                        <div className="text-sm font-medium text-center">Possession</div>
                        <div className="font-semibold">{stats.possession[1]}%</div>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${stats.possession[0]}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <div className="font-semibold">{stats.shots[0]}</div>
                        <div className="text-sm font-medium text-center">Shots</div>
                        <div className="font-semibold">{stats.shots[1]}</div>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${stats.shots[0] === 0 && stats.shots[1] === 0 ? 50 : (stats.shots[0] / (stats.shots[0] + stats.shots[1])) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <div className="font-semibold">{stats.shotsOnTarget[0]}</div>
                        <div className="text-sm font-medium text-center">Shots on Target</div>
                        <div className="font-semibold">{stats.shotsOnTarget[1]}</div>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${stats.shotsOnTarget[0] === 0 && stats.shotsOnTarget[1] === 0 ? 50 : (stats.shotsOnTarget[0] / (stats.shotsOnTarget[0] + stats.shotsOnTarget[1])) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <div className="font-semibold">{stats.corners[0]}</div>
                        <div className="text-sm font-medium text-center">Corners</div>
                        <div className="font-semibold">{stats.corners[1]}</div>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${stats.corners[0] === 0 && stats.corners[1] === 0 ? 50 : (stats.corners[0] / (stats.corners[0] + stats.corners[1])) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <div className="font-semibold">{stats.fouls[0]}</div>
                        <div className="text-sm font-medium text-center">Fouls</div>
                        <div className="font-semibold">{stats.fouls[1]}</div>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${stats.fouls[0] === 0 && stats.fouls[1] === 0 ? 50 : (stats.fouls[0] / (stats.fouls[0] + stats.fouls[1])) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MatchSimulation;
