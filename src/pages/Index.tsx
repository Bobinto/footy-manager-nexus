
import React from 'react';
import { useGame } from '@/contexts/GameContext';
import ManagerCreation from '@/components/manager/ManagerCreation';
import TeamSelection from '@/components/team/TeamSelection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const { state } = useGame();
  const { manager, currentTeam, gameStarted } = state;
  const navigate = useNavigate();
  
  // Redirect to team page if game has already started
  if (gameStarted && currentTeam) {
    navigate('/team');
    return null;
  }
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-background border-b border-border py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center">Footy Manager Nexus</h1>
        </div>
      </header>
      
      <main className="flex-1 container mx-auto py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {!manager ? (
            <div className="space-y-8">
              <div className="text-center space-y-4 max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-bold">Begin Your Managerial Journey</h2>
                <p className="text-muted-foreground">
                  Create your manager profile and lead a team to glory. Make tactical decisions, 
                  sign new talent, and compete for trophies in the world's most competitive leagues.
                </p>
              </div>
              
              <ManagerCreation />
            </div>
          ) : (
            <div className="space-y-8 animate-fade-in">
              <div className="text-center space-y-2 max-w-2xl mx-auto mb-8">
                <div className="mb-4 inline-block bg-primary/10 text-primary font-medium px-3 py-1 rounded-full text-sm">
                  Manager: {manager.name} | {manager.nationality}
                </div>
                <h2 className="text-3xl font-bold">Choose Your Club</h2>
                <p className="text-muted-foreground">
                  Select a team to manage and begin your journey to glory.
                </p>
              </div>
              
              <TeamSelection />
            </div>
          )}
        </div>
      </main>
      
      <footer className="bg-background border-t border-border py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Footy Manager Nexus &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
