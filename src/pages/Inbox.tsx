
import React from 'react';
import { useGame } from '@/contexts/GameContext';
import MessageCenter from '@/components/inbox/MessageCenter';
import Navbar from '@/components/layout/Navbar';

const Inbox = () => {
  const { state } = useGame();
  const { currentTeam } = state;
  
  if (!currentTeam) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>No team selected. Please return to the home page to select a team.</p>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto py-8 px-4">
        <MessageCenter />
      </main>
    </div>
  );
};

export default Inbox;
