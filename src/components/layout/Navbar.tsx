
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Users, LayoutGrid, DollarSign, Gamepad2 } from 'lucide-react';
import { useGame } from '@/contexts/GameContext';
import { ThemeToggle } from './ThemeToggle';

const Navbar = () => {
  const location = useLocation();
  const { state } = useGame();
  const { currentTeam, manager, date } = state;

  const isActive = (path: string) => location.pathname === path;

  if (!manager || !currentTeam) {
    return null; // Don't show navbar if game hasn't started
  }

  return (
    <div className="w-full bg-background border-b border-border backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold">{currentTeam.shortName}</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold">{currentTeam.name}</h1>
              <p className="text-xs text-muted-foreground">{manager.name} | {date}</p>
            </div>
          </div>
        </div>
        
        <nav className="flex items-center justify-center space-x-1">
          <Link to="/team" className={`nav-item flex items-center gap-2 ${isActive('/team') ? 'active' : ''}`}>
            <Users className="h-4 w-4" />
            <span>Team</span>
          </Link>
          <Link to="/tactics" className={`nav-item flex items-center gap-2 ${isActive('/tactics') ? 'active' : ''}`}>
            <LayoutGrid className="h-4 w-4" />
            <span>Tactics</span>
          </Link>
          <Link to="/match" className={`nav-item flex items-center gap-2 ${isActive('/match') ? 'active' : ''}`}>
            <Gamepad2 className="h-4 w-4" />
            <span>Match</span>
          </Link>
          <Link to="/transfers" className={`nav-item flex items-center gap-2 ${isActive('/transfers') ? 'active' : ''}`}>
            <DollarSign className="h-4 w-4" />
            <span>Transfers</span>
          </Link>
          <Link to="/calendar" className={`nav-item flex items-center gap-2 ${isActive('/calendar') ? 'active' : ''}`}>
            <Calendar className="h-4 w-4" />
            <span>Calendar</span>
          </Link>
        </nav>
        
        <div className="flex items-center space-x-2">
          <ThemeToggle />
          <div className="text-sm text-right">
            <div className="font-medium flex items-center gap-2">
              <span className="text-green-600 dark:text-green-400 font-mono">€{currentTeam.budget.transfer.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">Transfer</span>
            </div>
            <div className="font-medium flex items-center gap-2">
              <span className="text-blue-600 dark:text-blue-400 font-mono">€{currentTeam.budget.wage.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">Wage</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
