
import React from 'react';
import { useGame } from '@/contexts/GameContext';
import Navbar from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarIcon, ArrowRight, TrophyIcon } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

const Calendar = () => {
  const { state, dispatch } = useGame();
  const { currentTeam, upcomingMatches, playedMatches, date } = state;
  
  if (!currentTeam) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>No team selected. Please return to the home page to select a team.</p>
      </div>
    );
  }
  
  const advanceDay = () => {
    dispatch({ type: 'ADVANCE_DAY' });
    toast.success("Advanced to next day");
  };
  
  // Group upcoming matches by month
  const groupedMatches: Record<string, typeof upcomingMatches> = {};
  
  upcomingMatches.forEach(match => {
    const matchDate = new Date(match.date);
    const monthYear = matchDate.toLocaleString('default', { month: 'long', year: 'numeric' });
    
    if (!groupedMatches[monthYear]) {
      groupedMatches[monthYear] = [];
    }
    
    groupedMatches[monthYear].push(match);
  });
  
  // Sort matches by date in each group
  Object.keys(groupedMatches).forEach(month => {
    groupedMatches[month].sort((a, b) => {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });
  });
  
  // Get sorted months
  const sortedMonths = Object.keys(groupedMatches).sort((a, b) => {
    const dateA = new Date(groupedMatches[a][0].date);
    const dateB = new Date(groupedMatches[b][0].date);
    return dateA.getTime() - dateB.getTime();
  });
  
  const isTeamInMatch = (match: typeof upcomingMatches[0]) => {
    return match.homeTeam.id === currentTeam.id || match.awayTeam.id === currentTeam.id;
  };
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto py-8 px-4">
        <div className="space-y-6 animate-fade-in">
          <Card className="glass-card">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-bold">Calendar & Fixtures</CardTitle>
                <p className="text-muted-foreground">Current Date: {date}</p>
              </div>
              <Button onClick={advanceDay} className="gap-2">
                <CalendarIcon className="h-4 w-4" />
                Advance Day
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {sortedMonths.map(month => (
                  <div key={month}>
                    <h3 className="text-lg font-semibold mb-4">{month}</h3>
                    <div className="space-y-2">
                      {groupedMatches[month].map(match => {
                        const matchDate = new Date(match.date);
                        const isTeamMatch = isTeamInMatch(match);
                        
                        return (
                          <div 
                            key={match.id} 
                            className={`
                              p-4 rounded-lg border border-border/30 
                              ${isTeamMatch ? 'bg-primary/5' : 'bg-background/50'}
                              hover:shadow-sm transition-shadow
                            `}
                          >
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2">
                                {isTeamMatch && (
                                  <TrophyIcon className="h-4 w-4 text-primary" />
                                )}
                                <span className="text-sm font-medium">
                                  {matchDate.toLocaleDateString('default', { weekday: 'short', day: 'numeric' })}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {match.competition}
                                </span>
                              </div>
                              {isTeamMatch && (
                                <Button variant="outline" size="sm">
                                  Preview
                                </Button>
                              )}
                            </div>
                            
                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="h-8 w-8 bg-primary/10 rounded flex items-center justify-center">
                                  <span className="text-primary text-xs font-bold">{match.homeTeam.shortName}</span>
                                </div>
                                <span className="font-medium">{match.homeTeam.name}</span>
                              </div>
                              
                              <ArrowRight className="h-4 w-4 text-muted-foreground mx-2" />
                              
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{match.awayTeam.name}</span>
                                <div className="h-8 w-8 bg-accent/10 rounded flex items-center justify-center">
                                  <span className="text-accent text-xs font-bold">{match.awayTeam.shortName}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
                
                {sortedMonths.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    No matches scheduled.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          
          {playedMatches.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Recent Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {playedMatches.slice(0, 5).map(match => (
                    <div key={match.id} className="p-4 rounded-lg border border-border/30 bg-background/50">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">
                          {new Date(match.date).toLocaleDateString('default', { weekday: 'short', day: 'numeric', month: 'short' })}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {match.competition}
                        </span>
                      </div>
                      
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 bg-primary/10 rounded flex items-center justify-center">
                            <span className="text-primary text-xs font-bold">{match.homeTeam.shortName}</span>
                          </div>
                          <span className="font-medium">{match.homeTeam.name}</span>
                        </div>
                        
                        {match.result ? (
                          <div className="text-center mx-2">
                            <div className="text-lg font-bold">
                              {match.result.homeScore} - {match.result.awayScore}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              FT
                            </div>
                          </div>
                        ) : (
                          <ArrowRight className="h-4 w-4 text-muted-foreground mx-2" />
                        )}
                        
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{match.awayTeam.name}</span>
                          <div className="h-8 w-8 bg-accent/10 rounded flex items-center justify-center">
                            <span className="text-accent text-xs font-bold">{match.awayTeam.shortName}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Calendar;
