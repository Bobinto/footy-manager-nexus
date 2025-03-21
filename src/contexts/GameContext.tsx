
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { initialGameState } from '@/data/initialState';

export type PlayerPosition = 'GK' | 'DEF' | 'MID' | 'FWD';
export type PlayerAttribute = 'pace' | 'shooting' | 'passing' | 'dribbling' | 'defending' | 'physical';

export interface Player {
  id: string;
  name: string;
  nationality: string;
  age: number;
  position: PlayerPosition;
  value: number;
  wage: number;
  attributes: Record<PlayerAttribute, number>;
  form: number;
  morale: number;
  fitness: number;
  potential: number;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  reputation: number;
  players: Player[];
  formation: string;
  tactics: {
    style: string;
    mentality: string;
    width: number;
    tempo: number;
    pressing: number;
  };
  budget: {
    transfer: number;
    wage: number;
  };
  colors: {
    primary: string;
    secondary: string;
  };
}

export interface Manager {
  name: string;
  nationality: string;
  age: number;
  reputation: number;
  favoriteFormation: string;
  style: string;
}

export interface TransferListing {
  id: string;
  player: Player;
  team: Team;
  askingPrice: number;
  negotiable: boolean;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  date: string;
  competition: string;
  played: boolean;
  result?: {
    homeScore: number;
    awayScore: number;
    scorers: {
      player: Player;
      minute: number;
      teamId: string;
    }[];
    stats: {
      possession: [number, number];
      shots: [number, number];
      shotsOnTarget: [number, number];
      corners: [number, number];
      fouls: [number, number];
      yellowCards: [number, number];
      redCards: [number, number];
    };
  };
}

export interface GameState {
  manager: Manager | null;
  currentTeam: Team | null;
  teams: Team[];
  transferListings: TransferListing[];
  upcomingMatches: Match[];
  playedMatches: Match[];
  date: string;
  gameStarted: boolean;
}

type Action =
  | { type: 'CREATE_MANAGER'; payload: Manager }
  | { type: 'SELECT_TEAM'; payload: string }
  | { type: 'UPDATE_TACTICS'; payload: { formation: string; tactics: Team['tactics'] } }
  | { type: 'UPDATE_TEAM'; payload: Team }
  | { type: 'SIMULATE_MATCH'; payload: Match }
  | { type: 'TRANSFER_PLAYER'; payload: { player: Player; fromTeam: string; toTeam: string; fee: number } }
  | { type: 'START_GAME' }
  | { type: 'ADVANCE_DAY' };

const gameReducer = (state: GameState, action: Action): GameState => {
  switch (action.type) {
    case 'CREATE_MANAGER':
      return {
        ...state,
        manager: action.payload
      };
    case 'SELECT_TEAM':
      return {
        ...state,
        currentTeam: state.teams.find(team => team.id === action.payload) || null
      };
    case 'UPDATE_TACTICS':
      if (!state.currentTeam) return state;
      return {
        ...state,
        currentTeam: {
          ...state.currentTeam,
          formation: action.payload.formation,
          tactics: action.payload.tactics
        },
        teams: state.teams.map(team => 
          team.id === state.currentTeam?.id 
            ? { ...team, formation: action.payload.formation, tactics: action.payload.tactics }
            : team
        )
      };
    case 'UPDATE_TEAM':
      return {
        ...state,
        currentTeam: state.currentTeam?.id === action.payload.id 
          ? action.payload 
          : state.currentTeam,
        teams: state.teams.map(team => 
          team.id === action.payload.id ? action.payload : team
        )
      };
    case 'SIMULATE_MATCH':
      const updatedMatch = action.payload;
      return {
        ...state,
        upcomingMatches: state.upcomingMatches.filter(match => match.id !== updatedMatch.id),
        playedMatches: [...state.playedMatches, updatedMatch]
      };
    case 'TRANSFER_PLAYER':
      const { player, fromTeam, toTeam, fee } = action.payload;
      return {
        ...state,
        teams: state.teams.map(team => {
          if (team.id === fromTeam) {
            return {
              ...team,
              players: team.players.filter(p => p.id !== player.id),
              budget: {
                ...team.budget,
                transfer: team.budget.transfer + fee
              }
            };
          }
          if (team.id === toTeam) {
            return {
              ...team,
              players: [...team.players, player],
              budget: {
                ...team.budget,
                transfer: team.budget.transfer - fee
              }
            };
          }
          return team;
        }),
        currentTeam: state.currentTeam?.id === fromTeam || state.currentTeam?.id === toTeam
          ? state.teams.find(team => team.id === state.currentTeam?.id) || null
          : state.currentTeam,
        transferListings: state.transferListings.filter(
          listing => listing.player.id !== player.id
        )
      };
    case 'START_GAME':
      return {
        ...state,
        gameStarted: true
      };
    case 'ADVANCE_DAY':
      // Here you would implement logic to advance the game by one day
      // Update player attributes, generate new matches, etc.
      return {
        ...state,
        date: new Date(new Date(state.date).getTime() + 86400000).toISOString().split('T')[0]
      };
    default:
      return state;
  }
};

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<Action>;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
