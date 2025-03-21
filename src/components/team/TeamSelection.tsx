
import React from 'react';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const TeamSelection = () => {
  const { state, dispatch } = useGame();
  const { teams } = state;
  
  const handleSelectTeam = (teamId: string) => {
    dispatch({ type: 'SELECT_TEAM', payload: teamId });
    dispatch({ type: 'START_GAME' });
    toast.success('Team selected! Your journey begins now.');
  };
  
  // Added a console log to check if teams data is available
  console.log('Teams data:', teams);
  
  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Choose Your Team</h2>
      <p className="text-center text-muted-foreground mb-8">Select a team to manage and begin your journey to glory</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-on-load">
        {teams.map((team) => (
          <Card key={team.id} className="hover:shadow-md transition-all hover:-translate-y-0.5 glass-card overflow-hidden">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div className="h-12 w-12 bg-primary/10 rounded-md flex items-center justify-center">
                  <span className="text-primary font-bold">{team.shortName}</span>
                </div>
                <div className="bg-background border border-border px-2 py-1 rounded-full">
                  <span className="text-xs font-medium">
                    {team.reputation >= 0.85 ? 'Top Tier' : 
                      team.reputation >= 0.7 ? 'Mid Tier' : 'Lower Tier'}
                  </span>
                </div>
              </div>
              <CardTitle className="text-xl">{team.name}</CardTitle>
              <CardDescription>
                Players: {team.players.length} | Formation: {team.formation}
              </CardDescription>
            </CardHeader>
            <CardContent className="pb-2">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <div className="text-muted-foreground">Transfer Budget</div>
                  <div className="font-mono font-medium">€{team.budget.transfer.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Wage Budget</div>
                  <div className="font-mono font-medium">€{team.budget.wage.toLocaleString()}/week</div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full mt-2" 
                onClick={() => handleSelectTeam(team.id)}
                variant="outline"
              >
                Select {team.name}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TeamSelection;
