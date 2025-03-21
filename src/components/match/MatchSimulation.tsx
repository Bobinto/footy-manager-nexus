
import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Pause, SkipForward, MessageSquare, ArrowUp, ArrowDown, Clipboard, Users, RefreshCw } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

interface MatchEvent {
  id: string;
  minute: number;
  type: 'goal' | 'shot' | 'card' | 'sub' | 'info' | 'throw-in' | 'corner' | 'free-kick' | 'penalty';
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
  name?: string;
  hasBall?: boolean;
}

interface Ball {
  x: number;
  y: number;
  possessionTeam: 'home' | 'away' | null;
  possessionPlayer: string | null;
  inPlay: boolean;
}

const initialPositions: PlayerPosition[] = [
  // Home team (4-4-2)
  { id: 'h1', x: 50, y: 85, team: 'home', number: 1, name: 'GK' }, // GK
  { id: 'h2', x: 20, y: 70, team: 'home', number: 2, name: 'LB' }, // LB
  { id: 'h3', x: 40, y: 70, team: 'home', number: 3, name: 'CB' }, // CB
  { id: 'h4', x: 60, y: 70, team: 'home', number: 4, name: 'CB' }, // CB
  { id: 'h5', x: 80, y: 70, team: 'home', number: 5, name: 'RB' }, // RB
  { id: 'h6', x: 20, y: 50, team: 'home', number: 6, name: 'LM' }, // LM
  { id: 'h7', x: 40, y: 50, team: 'home', number: 7, name: 'CM' }, // CM
  { id: 'h8', x: 60, y: 50, team: 'home', number: 8, name: 'CM' }, // CM
  { id: 'h9', x: 80, y: 50, team: 'home', number: 9, name: 'RM' }, // RM
  { id: 'h10', x: 40, y: 30, team: 'home', number: 10, name: 'ST' }, // ST
  { id: 'h11', x: 60, y: 30, team: 'home', number: 11, name: 'ST' }, // ST
  
  // Away team (4-4-2, flipped)
  { id: 'a1', x: 50, y: 15, team: 'away', number: 1, name: 'GK' }, // GK
  { id: 'a2', x: 20, y: 30, team: 'away', number: 2, name: 'LB' }, // LB
  { id: 'a3', x: 40, y: 30, team: 'away', number: 3, name: 'CB' }, // CB
  { id: 'a4', x: 60, y: 30, team: 'away', number: 4, name: 'CB' }, // CB
  { id: 'a5', x: 80, y: 30, team: 'away', number: 5, name: 'RB' }, // RB
  { id: 'a6', x: 20, y: 50, team: 'away', number: 6, name: 'LM' }, // LM
  { id: 'a7', x: 40, y: 50, team: 'away', number: 7, name: 'CM' }, // CM
  { id: 'a8', x: 60, y: 50, team: 'away', number: 8, name: 'CM' }, // CM
  { id: 'a9', x: 80, y: 50, team: 'away', number: 9, name: 'RM' }, // RM
  { id: 'a10', x: 40, y: 70, team: 'away', number: 10, name: 'ST' }, // ST
  { id: 'a11', x: 60, y: 70, team: 'away', number: 11, name: 'ST' }, // ST
];

const initialBall: Ball = {
  x: 50,
  y: 50,
  possessionTeam: null,
  possessionPlayer: null,
  inPlay: false
};

// Define substitutes
const createSubstitutes = (team: 'home' | 'away'): PlayerPosition[] => {
  const startNumber = team === 'home' ? 12 : 12;
  return [
    { id: `${team[0]}${startNumber}`, x: 0, y: 0, team, number: startNumber, name: 'SUB GK' },
    { id: `${team[0]}${startNumber+1}`, x: 0, y: 0, team, number: startNumber+1, name: 'SUB DEF' },
    { id: `${team[0]}${startNumber+2}`, x: 0, y: 0, team, number: startNumber+2, name: 'SUB MID' },
    { id: `${team[0]}${startNumber+3}`, x: 0, y: 0, team, number: startNumber+3, name: 'SUB MID' },
    { id: `${team[0]}${startNumber+4}`, x: 0, y: 0, team, number: startNumber+4, name: 'SUB FWD' }
  ];
};

const MatchSimulation = () => {
  const { state } = useGame();
  const { currentTeam, upcomingMatches } = state;
  
  const [score, setScore] = useState({ home: 0, away: 0 });
  const [minute, setMinute] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [matchEvents, setMatchEvents] = useState<MatchEvent[]>([]);
  const [positions, setPositions] = useState<PlayerPosition[]>([]);
  const [substitutes, setSubstitutes] = useState<{home: PlayerPosition[], away: PlayerPosition[]}>({
    home: createSubstitutes('home'),
    away: createSubstitutes('away')
  });
  const [ball, setBall] = useState<Ball>(initialBall);
  const [stats, setStats] = useState({
    possession: [50, 50],
    shots: [0, 0],
    shotsOnTarget: [0, 0],
    corners: [0, 0],
    fouls: [0, 0],
    throwIns: [0, 0],
    freeKicks: [0, 0]
  });
  const [gameSpeed, setGameSpeed] = useState<number>(1);
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [selectedSubstitute, setSelectedSubstitute] = useState<string | null>(null);
  const simulationInterval = useRef<NodeJS.Timeout | null>(null);
  
  const nextMatch = upcomingMatches?.[0] || null;
  
  // Initialize players with real data
  useEffect(() => {
    if (currentTeam && nextMatch) {
      // Map our players to positions
      const enhancedPositions = initialPositions.map(pos => {
        // For home team positions, find matching players from current team
        if (pos.team === 'home' && currentTeam.id === nextMatch.homeTeam.id) {
          const playerIndex = pos.number - 1; // 0-based index
          const player = currentTeam.players[playerIndex % currentTeam.players.length];
          if (player) {
            return {
              ...pos,
              name: player.name.split(' ').pop() || pos.name // Use last name or fallback
            };
          }
        }
        
        // For away team, use the opponent team data
        if (pos.team === 'away') {
          const awayTeam = nextMatch.awayTeam;
          const playerIndex = pos.number - 1;
          const player = awayTeam.players ? awayTeam.players[playerIndex % awayTeam.players.length] : null;
          if (player) {
            return {
              ...pos,
              name: player.name.split(' ').pop() || pos.name
            };
          }
        }
        
        return pos;
      });
      
      setPositions(enhancedPositions);
    } else {
      setPositions(initialPositions);
    }
  }, [currentTeam, nextMatch]);
  
  useEffect(() => {
    // Clear any existing interval when component unmounts or when play state changes
    return () => {
      if (simulationInterval.current) {
        clearInterval(simulationInterval.current);
      }
    };
  }, []);
  
  useEffect(() => {
    if (simulationInterval.current) {
      clearInterval(simulationInterval.current);
      simulationInterval.current = null;
    }
    
    if (isPlaying && minute < 90) {
      // Use different intervals based on game speed
      const intervalTime = 1000 / gameSpeed;
      
      simulationInterval.current = setInterval(() => {
        updateMatchSimulation();
      }, intervalTime);
    }
    
    return () => {
      if (simulationInterval.current) {
        clearInterval(simulationInterval.current);
      }
    };
  }, [isPlaying, gameSpeed, minute]);
  
  const updateMatchSimulation = () => {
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
    
    // Ball movement logic
    setBall(prevBall => {
      let newBall = { ...prevBall };
      
      // If the ball is in play, move it
      if (newBall.inPlay) {
        if (newBall.possessionPlayer) {
          // Find the player with the ball
          const playerWithBall = positions.find(p => p.id === newBall.possessionPlayer);
          if (playerWithBall) {
            // Move the ball with the player
            newBall.x = playerWithBall.x;
            newBall.y = playerWithBall.y;
            
            // Random chance to pass or lose the ball
            const eventChance = Math.random();
            if (eventChance < 0.2) { // 20% chance to lose possession or pass
              // Find a random player from the same team to pass to
              const teamPlayers = positions.filter(p => p.team === playerWithBall.team && p.id !== playerWithBall.id);
              const targetPlayer = teamPlayers[Math.floor(Math.random() * teamPlayers.length)];
              
              if (eventChance < 0.05) { // 5% chance to lose possession
                // Find a random player from the opposite team
                const oppositeTeam = playerWithBall.team === 'home' ? 'away' : 'home';
                const oppositeTeamPlayers = positions.filter(p => p.team === oppositeTeam);
                const newPossessor = oppositeTeamPlayers[Math.floor(Math.random() * oppositeTeamPlayers.length)];
                
                newBall.possessionTeam = oppositeTeam;
                newBall.possessionPlayer = newPossessor.id;
                
                // Update match events with the transition
                setMatchEvents(prev => [...prev, {
                  id: `event-${Date.now()}`,
                  minute,
                  type: 'info',
                  team: oppositeTeam,
                  text: `${newPossessor.name} intercepts the ball from ${playerWithBall.name}.`
                }]);
              } else if (targetPlayer) {
                // Pass the ball to a teammate
                newBall.possessionPlayer = targetPlayer.id;
                
                // Update match events with the pass
                if (Math.random() < 0.3) { // Only log some passes to avoid too many events
                  setMatchEvents(prev => [...prev, {
                    id: `event-${Date.now()}`,
                    minute,
                    type: 'info',
                    team: playerWithBall.team,
                    text: `${playerWithBall.name} passes to ${targetPlayer.name}.`
                  }]);
                }
              }
            }
          }
        } else {
          // Ball is in play but no one has possession - move it randomly
          const randomX = Math.random() * 3 - 1.5; // -1.5 to 1.5
          const randomY = Math.random() * 3 - 1.5; // -1.5 to 1.5
          
          // Keep ball in bounds
          newBall.x = Math.max(5, Math.min(95, newBall.x + randomX));
          newBall.y = Math.max(5, Math.min(95, newBall.y + randomY));
          
          // Random chance for a player to get the ball
          if (Math.random() < 0.3) {
            // Find the closest player to the ball
            let closestPlayer: PlayerPosition | null = null;
            let minDistance = Infinity;
            
            positions.forEach(player => {
              const distance = Math.sqrt(
                Math.pow(player.x - newBall.x, 2) + 
                Math.pow(player.y - newBall.y, 2)
              );
              
              if (distance < minDistance) {
                minDistance = distance;
                closestPlayer = player;
              }
            });
            
            if (closestPlayer && minDistance < 10) { // Only if close enough
              newBall.possessionTeam = closestPlayer.team;
              newBall.possessionPlayer = closestPlayer.id;
              
              setMatchEvents(prev => [...prev, {
                id: `event-${Date.now()}`,
                minute,
                type: 'info',
                team: closestPlayer.team,
                text: `${closestPlayer.name} takes possession of the ball.`
              }]);
            }
          }
        }
        
        // Check if ball goes out of bounds
        if ((newBall.x <= 5 || newBall.x >= 95) && newBall.inPlay) {
          // Side lines - throw in
          newBall.inPlay = false;
          const throwInTeam = newBall.possessionTeam === 'home' ? 'away' : 'home';
          
          setStats(prev => {
            const newStats = { ...prev };
            newStats.throwIns[throwInTeam === 'home' ? 0 : 1]++;
            return newStats;
          });
          
          setMatchEvents(prev => [...prev, {
            id: `event-${Date.now()}`,
            minute,
            type: 'throw-in',
            team: throwInTeam,
            text: `Ball out for a throw-in to ${throwInTeam === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name}.`
          }]);
          
          // The ball will be put back in play in the next tick
          setTimeout(() => {
            setBall(prevBall => {
              const closestPlayer = positions.find(p => p.team === throwInTeam && 
                (p.x > 80 || p.x < 20) && // Side players
                Math.abs(p.y - prevBall.y) < 20); // Close to where the ball went out
                
              return {
                ...prevBall,
                inPlay: true,
                possessionTeam: throwInTeam,
                possessionPlayer: closestPlayer?.id || null
              };
            });
          }, 2000);
        } else if ((newBall.y <= 5 || newBall.y >= 95) && newBall.inPlay) {
          // Goal lines
          newBall.inPlay = false;
          
          if (newBall.x > 35 && newBall.x < 65) {
            // Potential goal
            const scoringTeam = newBall.y <= 5 ? 'home' : 'away';
            const goalkeeper = positions.find(p => 
              p.team !== scoringTeam && 
              ((scoringTeam === 'home' && p.y < 20) || (scoringTeam === 'away' && p.y > 80))
            );
            
            // Check if it's a goal (70% chance if there's a shot)
            if (newBall.possessionTeam === scoringTeam && Math.random() < 0.7) {
              // Goal!
              setScore(prev => ({
                ...prev,
                [scoringTeam]: prev[scoringTeam] + 1
              }));
              
              const scorer = positions.find(p => p.id === newBall.possessionPlayer);
              
              setMatchEvents(prev => [...prev, {
                id: `event-${Date.now()}`,
                minute,
                type: 'goal',
                team: scoringTeam,
                text: `GOAL! ${scorer?.name || 'Unknown player'} scores for ${scoringTeam === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name}!`
              }]);
              
              // Show toast for goal
              toast("GOAL!", {
                description: `${scorer?.name || 'Unknown player'} scores for ${scoringTeam === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name} in the ${minute}th minute!`
              });
              
              // Reset ball to center
              setTimeout(() => {
                setBall({
                  x: 50,
                  y: 50,
                  possessionTeam: scoringTeam === 'home' ? 'away' : 'home',
                  possessionPlayer: null,
                  inPlay: true
                });
              }, 3000);
            } else {
              // Saved or missed
              setStats(prev => {
                const newStats = { ...prev };
                newStats.shots[scoringTeam === 'home' ? 0 : 1]++;
                if (Math.random() < 0.6) newStats.shotsOnTarget[scoringTeam === 'home' ? 0 : 1]++;
                return newStats;
              });
              
              const shotTaker = positions.find(p => p.id === newBall.possessionPlayer);
              
              if (Math.random() < 0.5) {
                // Saved
                setMatchEvents(prev => [...prev, {
                  id: `event-${Date.now()}`,
                  minute,
                  type: 'shot',
                  team: scoringTeam,
                  text: `${shotTaker?.name || 'Unknown player'}'s shot is saved by ${goalkeeper?.name || 'the goalkeeper'}!`
                }]);
              } else {
                // Missed
                setMatchEvents(prev => [...prev, {
                  id: `event-${Date.now()}`,
                  minute,
                  type: 'shot',
                  team: scoringTeam,
                  text: `${shotTaker?.name || 'Unknown player'}'s shot goes wide!`
                }]);
              }
              
              // Goal kick
              setTimeout(() => {
                setBall({
                  x: 50,
                  y: scoringTeam === 'home' ? 85 : 15,
                  possessionTeam: scoringTeam === 'home' ? 'away' : 'home',
                  possessionPlayer: goalkeeper?.id || null,
                  inPlay: true
                });
              }, 2000);
            }
          } else {
            // Corner
            const cornerTeam = newBall.y <= 5 ? 'home' : 'away';
            
            setStats(prev => {
              const newStats = { ...prev };
              newStats.corners[cornerTeam === 'home' ? 0 : 1]++;
              return newStats;
            });
            
            setMatchEvents(prev => [...prev, {
              id: `event-${Date.now()}`,
              minute,
              type: 'corner',
              team: cornerTeam,
              text: `Corner for ${cornerTeam === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name}.`
            }]);
            
            // Setup for corner
            setTimeout(() => {
              setBall({
                x: newBall.x < 50 ? 5 : 95,
                y: cornerTeam === 'home' ? 5 : 95,
                possessionTeam: cornerTeam,
                possessionPlayer: positions.find(p => p.team === cornerTeam && p.number > 5)?.id || null,
                inPlay: true
              });
            }, 2000);
          }
        }
      } else if (!newBall.inPlay && Math.random() < 0.3) {
        // Put ball back in play if it's out
        newBall.inPlay = true;
        
        // If no one has possession, find someone
        if (!newBall.possessionTeam) {
          newBall.possessionTeam = Math.random() < 0.5 ? 'home' : 'away';
          const teamPlayers = positions.filter(p => p.team === newBall.possessionTeam);
          newBall.possessionPlayer = teamPlayers[Math.floor(Math.random() * teamPlayers.length)].id;
        }
      }
      
      return newBall;
    });
    
    // Move players based on tactics, ball position, and randomness
    setPositions(prevPositions => {
      return prevPositions.map(player => {
        // Base movement with randomness
        let xMovement = (Math.random() - 0.5) * 3; // Random movement in x direction
        let yMovement = (Math.random() - 0.5) * 3; // Random movement in y direction
        
        // Add attraction to ball
        const ballAttractionStrength = 0.3;
        if (ball.inPlay) {
          // Players move toward the ball, especially if it's near
          const distanceToBall = Math.sqrt(
            Math.pow(player.x - ball.x, 2) + 
            Math.pow(player.y - ball.y, 2)
          );
          
          if (distanceToBall < 20) {
            // Players close to the ball are more attracted to it
            xMovement += (ball.x - player.x) * ballAttractionStrength;
            yMovement += (ball.y - player.y) * ballAttractionStrength;
          }
        }
        
        // Add team formation maintenance
        // Keepers stay near their goal
        if (player.number === 1) {
          const homeKeeper = player.team === 'home';
          const targetY = homeKeeper ? 85 : 15;
          const targetX = 50;
          
          // Strong pull back to position for keepers
          xMovement = (targetX - player.x) * 0.1 + xMovement * 0.1;
          yMovement = (targetY - player.y) * 0.1 + yMovement * 0.1;
        } else {
          // Outfield players maintain general formation
          // Defenders stay back
          if (player.number < 6) {
            const defendingHalf = player.team === 'home' ? 70 : 30;
            if ((player.team === 'home' && player.y < defendingHalf) || 
                (player.team === 'away' && player.y > defendingHalf)) {
              yMovement += player.team === 'home' ? 1 : -1; // Pull back to defensive positions
            }
          }
          
          // Attackers stay forward
          if (player.number > 9) {
            const attackingHalf = player.team === 'home' ? 30 : 70;
            if ((player.team === 'home' && player.y > attackingHalf) || 
                (player.team === 'away' && player.y < attackingHalf)) {
              yMovement += player.team === 'home' ? -1 : 1; // Pull forward to attacking positions
            }
          }
        }
        
        // Calculate new position with constraints to keep players on the pitch
        let newX = Math.max(5, Math.min(95, player.x + xMovement));
        let newY = Math.max(5, Math.min(95, player.y + yMovement));
        
        // Check if player has the ball
        const hasBall = ball.possessionPlayer === player.id;
        
        return {
          ...player,
          x: newX,
          y: newY,
          hasBall,
          highlight: hasBall // Highlight player with the ball
        };
      });
    });
    
    // Random match events
    const eventChance = Math.random();
    
    // Foul event (5% chance per minute)
    if (eventChance > 0.93 && eventChance < 0.98) {
      const foulTeam = ball.possessionTeam === 'home' ? 'away' : 'home';
      const oppositeTeam = foulTeam === 'home' ? 'away' : 'home';
      
      // Find players involved
      const fouler = positions.find(p => p.team === foulTeam && p.id !== ball.possessionPlayer);
      const fouled = positions.find(p => p.id === ball.possessionPlayer);
      
      if (fouler && fouled) {
        // Update stats
        setStats(prev => {
          const newStats = { ...prev };
          newStats.fouls[foulTeam === 'home' ? 0 : 1]++;
          newStats.freeKicks[oppositeTeam === 'home' ? 0 : 1]++;
          return newStats;
        });
        
        // Add event
        if (Math.random() < 0.3) {
          // Yellow card
          setMatchEvents(prev => [...prev, {
            id: `event-${Date.now()}`,
            minute,
            type: 'card',
            team: foulTeam,
            text: `Yellow card for ${fouler.name} for a foul on ${fouled.name}.`
          }]);
        } else {
          // Regular foul
          setMatchEvents(prev => [...prev, {
            id: `event-${Date.now()}`,
            minute,
            type: 'free-kick',
            team: oppositeTeam,
            text: `${fouled.name} is fouled by ${fouler.name}. Free kick to ${oppositeTeam === 'home' ? nextMatch?.homeTeam.name : nextMatch?.awayTeam.name}.`
          }]);
        }
        
        // Stop the ball for free kick
        setBall(prev => ({
          ...prev,
          inPlay: false,
          possessionTeam: oppositeTeam,
          possessionPlayer: fouled.id
        }));
        
        // Resume play after a delay
        setTimeout(() => {
          setBall(prev => ({
            ...prev,
            inPlay: true
          }));
        }, 2000);
      }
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
  };
  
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
      setPositions(initialPositions.map(pos => {
        // Update with player names from teams
        if (pos.team === 'home' && currentTeam.id === nextMatch.homeTeam.id) {
          const playerIndex = pos.number - 1;
          const player = currentTeam.players[playerIndex % currentTeam.players.length];
          if (player) {
            return {
              ...pos,
              name: player.name.split(' ').pop() || pos.name
            };
          }
        }
        
        if (pos.team === 'away') {
          const awayTeam = nextMatch.awayTeam;
          const playerIndex = pos.number - 1;
          const player = awayTeam.players ? awayTeam.players[playerIndex % awayTeam.players.length] : null;
          if (player) {
            return {
              ...pos,
              name: player.name.split(' ').pop() || pos.name
            };
          }
        }
        
        return pos;
      }));
      setBall(initialBall);
      setStats({
        possession: [50, 50],
        shots: [0, 0],
        shotsOnTarget: [0, 0],
        corners: [0, 0],
        fouls: [0, 0],
        throwIns: [0, 0],
        freeKicks: [0, 0]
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
            type: 'corner',
            team,
            text: `Corner for ${team === 'home' ? nextMatch.homeTeam.name : nextMatch.awayTeam.name}`
          }]);
        }
      }
    }
  };
  
  // Render functions
  const renderPitch = () => {
    return (
      <div className="relative w-full h-[60vh] bg-emerald-800 border-2 border-white rounded-md overflow-hidden">
        {/* Field markings */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[80%] h-[90%] border-2 border-white" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 border-2 border-white rounded-full" />
        </div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[30%] h-[15%] border-b-2 border-x-2 border-white" />
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[30%] h-[15%] border-t-2 border-x-2 border-white" />
        
        {/* Render players */}
        {positions.map(player => (
          <div 
            key={player.id}
            className={`absolute w-4 h-4 rounded-full flex items-center justify-center text-[8px] transform -translate-x-1/2 -translate-y-1/2 font-bold
              ${player.team === 'home' ? 'bg-blue-500' : 'bg-red-500'}
              ${player.highlight ? 'ring-2 ring-yellow-300' : ''}
              ${player.hasBall ? 'ring-2 ring-white' : ''}
            `}
            style={{
              left: `${player.x}%`,
              top: `${player.y}%`,
            }}
            onClick={() => setSelectedPlayer(player.id)}
          >
            {player.number}
            <div className="absolute -bottom-4 text-white text-[6px] whitespace-nowrap">
              {player.name}
            </div>
          </div>
        ))}
        
        {/* Render ball */}
        {ball && (
          <div 
            className="absolute w-2 h-2 bg-white rounded-full transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${ball.x}%`,
              top: `${ball.y}%`,
              boxShadow: '0 0 2px rgba(0,0,0,0.5)'
            }}
          />
        )}
      </div>
    );
  };
  
  const renderControls = () => (
    <div className="flex items-center gap-2 my-4">
      <Button
        variant={isPlaying ? "destructive" : "default"}
        size="sm"
        onClick={togglePlay}
      >
        {isPlaying ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
        {isPlaying ? "Pause" : minute >= 90 ? "Restart" : "Play"}
      </Button>
      
      <Button 
        variant="outline"
        size="sm"
        onClick={skipAhead}
        disabled={minute >= 90 || isPlaying}
      >
        <SkipForward className="w-4 h-4 mr-1" />
        +15 min
      </Button>
      
      <Select
        value={gameSpeed.toString()}
        onValueChange={(value) => setGameSpeed(Number(value))}
        disabled={!isPlaying}
      >
        <SelectTrigger className="w-28 h-8">
          <SelectValue placeholder="Speed" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="0.5">0.5x Speed</SelectItem>
          <SelectItem value="1">1x Speed</SelectItem>
          <SelectItem value="2">2x Speed</SelectItem>
          <SelectItem value="3">3x Speed</SelectItem>
        </SelectContent>
      </Select>
      
      <div className="ml-auto text-sm font-medium">
        {minute}′
      </div>
    </div>
  );
  
  const renderMatchInfo = () => (
    <div className="grid grid-cols-3 gap-4 mb-4">
      <div className="text-right">
        <div className="font-bold">{isHomeTeam ? nextMatch.homeTeam.name : nextMatch.awayTeam.name}</div>
        <div className="text-xs text-muted-foreground">Your Team</div>
      </div>
      <div className="text-center text-xl font-bold">
        {score.home} - {score.away}
      </div>
      <div className="text-left">
        <div className="font-bold">{isHomeTeam ? nextMatch.awayTeam.name : nextMatch.homeTeam.name}</div>
        <div className="text-xs text-muted-foreground">Opponent</div>
      </div>
    </div>
  );
  
  const renderMatchStats = () => (
    <Card className="mt-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Match Stats</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="grid grid-cols-3 items-center">
            <div className="text-right">{stats.possession[0]}%</div>
            <div className="text-center text-xs text-muted-foreground">Possession</div>
            <div className="text-left">{stats.possession[1]}%</div>
          </div>
          <div className="grid grid-cols-3 items-center">
            <div className="text-right">{stats.shots[0]}</div>
            <div className="text-center text-xs text-muted-foreground">Shots</div>
            <div className="text-left">{stats.shots[1]}</div>
          </div>
          <div className="grid grid-cols-3 items-center">
            <div className="text-right">{stats.shotsOnTarget[0]}</div>
            <div className="text-center text-xs text-muted-foreground">Shots on Target</div>
            <div className="text-left">{stats.shotsOnTarget[1]}</div>
          </div>
          <div className="grid grid-cols-3 items-center">
            <div className="text-right">{stats.corners[0]}</div>
            <div className="text-center text-xs text-muted-foreground">Corners</div>
            <div className="text-left">{stats.corners[1]}</div>
          </div>
          <div className="grid grid-cols-3 items-center">
            <div className="text-right">{stats.fouls[0]}</div>
            <div className="text-center text-xs text-muted-foreground">Fouls</div>
            <div className="text-left">{stats.fouls[1]}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
  
  const renderMatchEvents = () => (
    <Card className="mt-4">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center">
          <MessageSquare className="w-4 h-4 mr-2" />
          Match Events
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[20vh] overflow-y-auto space-y-2">
          {matchEvents.length === 0 && (
            <p className="text-muted-foreground text-sm italic">No events yet.</p>
          )}
          
          {matchEvents
            .slice()
            .reverse()
            .map(event => (
              <div
                key={event.id}
                className={`text-sm p-2 border-l-2 ${
                  event.type === 'goal' ? 'border-yellow-400 bg-yellow-400/10' : 
                  event.type === 'card' ? 'border-red-400 bg-red-400/10' : 
                  'border-gray-400 bg-gray-400/10'
                }`}
              >
                <span className="font-mono text-xs mr-2">{event.minute}′</span>
                {event.text}
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-4">
        {renderMatchInfo()}
        {renderControls()}
        {renderPitch()}
      </div>
      
      <div className="space-y-4">
        <Tabs defaultValue="events">
          <TabsList className="w-full">
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="stats">Stats</TabsTrigger>
            <TabsTrigger value="tactics">Tactics</TabsTrigger>
          </TabsList>
          
          <TabsContent value="events">
            {renderMatchEvents()}
          </TabsContent>
          
          <TabsContent value="stats">
            {renderMatchStats()}
          </TabsContent>
          
          <TabsContent value="tactics">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Team Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="grid grid-cols-3 gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <ArrowUp className="h-4 w-4 mr-1" />
                      Attack
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Clipboard className="h-4 w-4 mr-1" />
                      Balanced
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <ArrowDown className="h-4 w-4 mr-1" />
                      Defend
                    </Button>
                  </div>
                  
                  <div className="space-y-1">
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Counter Attack
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start">
                      <Users className="h-4 w-4 mr-2" />
                      Team Talk
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-4">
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
                      {positions
                        .filter(p => p.team === (isHomeTeam ? 'home' : 'away'))
                        .map(player => (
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
                      {substitutes[isHomeTeam ? 'home' : 'away'].map(sub => (
                        <SelectItem key={sub.id} value={sub.id}>
                          #{sub.number} {sub.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Button 
                    className="w-full"
                    disabled={!selectedPlayer || !selectedSubstitute || isPlaying}
                    onClick={() => {
                      if (selectedPlayer && selectedSubstitute) {
                        // Find the selected player and substitute
                        const playerToRemove = positions.find(p => p.id === selectedPlayer);
                        const subToAdd = substitutes[isHomeTeam ? 'home' : 'away'].find(s => s.id === selectedSubstitute);
                        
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
                          
                          toast("Substitution made", {
                            description: `${subToAdd.name} has replaced ${playerToRemove.name}`
                          });
                        }
                      }
                    }}
                  >
                    Make Substitution
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MatchSimulation;
