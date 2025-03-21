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

export interface TableEntry {
  teamId: string;
  teamName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
}

export interface Message {
  id: string;
  date: string;
  subject: string;
  content: string;
  read: boolean;
  important: boolean;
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
  leagueTable: TableEntry[];
  messages: Message[];
  transferWindowOpen: boolean;
}

type Action =
  | { type: 'CREATE_MANAGER'; payload: Manager }
  | { type: 'SELECT_TEAM'; payload: string }
  | { type: 'UPDATE_TACTICS'; payload: { formation: string; tactics: Team['tactics'] } }
  | { type: 'UPDATE_TEAM'; payload: Team }
  | { type: 'SIMULATE_MATCH'; payload: Match }
  | { type: 'TRANSFER_PLAYER'; payload: { player: Player; fromTeam: string; toTeam: string; fee: number } }
  | { type: 'START_GAME' }
  | { type: 'ADVANCE_DAY' }
  | { type: 'UPDATE_TABLE'; payload: TableEntry[] }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'MARK_MESSAGE_READ'; payload: string }
  | { type: 'SET_TRANSFER_WINDOW'; payload: boolean };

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
      
      let newTable = [...state.leagueTable];
      
      if (updatedMatch.result) {
        const { homeScore, awayScore } = updatedMatch.result;
        const homeTeamIndex = newTable.findIndex(entry => entry.teamId === updatedMatch.homeTeam.id);
        const awayTeamIndex = newTable.findIndex(entry => entry.teamId === updatedMatch.awayTeam.id);
        
        if (homeTeamIndex >= 0 && awayTeamIndex >= 0) {
          newTable[homeTeamIndex] = {
            ...newTable[homeTeamIndex],
            played: newTable[homeTeamIndex].played + 1,
            won: homeScore > awayScore ? newTable[homeTeamIndex].won + 1 : newTable[homeTeamIndex].won,
            drawn: homeScore === awayScore ? newTable[homeTeamIndex].drawn + 1 : newTable[homeTeamIndex].drawn,
            lost: homeScore < awayScore ? newTable[homeTeamIndex].lost + 1 : newTable[homeTeamIndex].lost,
            goalsFor: newTable[homeTeamIndex].goalsFor + homeScore,
            goalsAgainst: newTable[homeTeamIndex].goalsAgainst + awayScore,
            points: newTable[homeTeamIndex].points + (homeScore > awayScore ? 3 : (homeScore === awayScore ? 1 : 0))
          };
          
          newTable[awayTeamIndex] = {
            ...newTable[awayTeamIndex],
            played: newTable[awayTeamIndex].played + 1,
            won: awayScore > homeScore ? newTable[awayTeamIndex].won + 1 : newTable[awayTeamIndex].won,
            drawn: homeScore === awayScore ? newTable[awayTeamIndex].drawn + 1 : newTable[awayTeamIndex].drawn,
            lost: awayScore < homeScore ? newTable[awayTeamIndex].lost + 1 : newTable[awayTeamIndex].lost,
            goalsFor: newTable[awayTeamIndex].goalsFor + awayScore,
            goalsAgainst: newTable[awayTeamIndex].goalsAgainst + homeScore,
            points: newTable[awayTeamIndex].points + (awayScore > homeScore ? 3 : (homeScore === awayScore ? 1 : 0))
          };
        }
        
        newTable.sort((a, b) => {
          if (a.points !== b.points) return b.points - a.points;
          const aGD = a.goalsFor - a.goalsAgainst;
          const bGD = b.goalsFor - b.goalsAgainst;
          if (aGD !== bGD) return bGD - aGD;
          return b.goalsFor - a.goalsFor;
        });
      }
      
      return {
        ...state,
        upcomingMatches: state.upcomingMatches.filter(match => match.id !== updatedMatch.id),
        playedMatches: [...state.playedMatches, updatedMatch],
        leagueTable: newTable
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
    case 'ADVANCE_DAY': {
      const newDate = new Date(new Date(state.date).getTime() + 86400000);
      const formattedDate = newDate.toISOString().split('T')[0];
      
      const month = newDate.getMonth();
      const day = newDate.getDate();
      
      let transferWindowOpen = state.transferWindowOpen;
      
      if ((month === 5 && day === 10) || (month === 0 && day === 1)) {
        transferWindowOpen = true;
        
        const windowType = month === 5 ? "Summer" : "Winter";
        const message: Message = {
          id: `message-${Date.now()}`,
          date: formattedDate,
          subject: `${windowType} Transfer Window Now Open`,
          content: `The ${windowType} transfer window is now open. You can negotiate deals for new players until ${month === 5 ? "August 31st" : "January 31st"}.`,
          read: false,
          important: true
        };
        
        return {
          ...state,
          date: formattedDate,
          transferWindowOpen,
          messages: [...state.messages, message]
        };
      } else if ((month === 7 && day === 31) || (month === 0 && day === 31)) {
        transferWindowOpen = false;
        
        const windowType = month === 7 ? "Summer" : "Winter";
        const message: Message = {
          id: `message-${Date.now()}`,
          date: formattedDate,
          subject: `${windowType} Transfer Window Closed`,
          content: `The ${windowType} transfer window has now closed. No further transfers can be made until the next window opens.`,
          read: false,
          important: true
        };
        
        return {
          ...state,
          date: formattedDate,
          transferWindowOpen,
          messages: [...state.messages, message]
        };
      }
      
      return {
        ...state,
        date: formattedDate
      };
    }
    case 'UPDATE_TABLE':
      return {
        ...state,
        leagueTable: action.payload
      };
    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload]
      };
    case 'MARK_MESSAGE_READ':
      return {
        ...state,
        messages: state.messages.map(message => 
          message.id === action.payload ? { ...message, read: true } : message
        )
      };
    case 'SET_TRANSFER_WINDOW':
      return {
        ...state,
        transferWindowOpen: action.payload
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
