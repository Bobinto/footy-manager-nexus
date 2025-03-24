
import { GameState, Player, Team, TransferListing, Match, TableEntry, Message } from '@/contexts/GameContext';

// Real Premier League player data
const premierLeagueData = {
  'Manchester City': {
    shortName: 'MCI',
    players: [
      { name: 'Ederson', position: 'GK', age: 30, nationality: 'Brazil', attributes: { pace: 85, shooting: 55, passing: 87, dribbling: 70, defending: 50, physical: 82 } },
      { name: 'Kyle Walker', position: 'DEF', age: 33, nationality: 'England', attributes: { pace: 90, shooting: 60, passing: 78, dribbling: 75, defending: 82, physical: 80 } },
      { name: 'Ruben Dias', position: 'DEF', age: 27, nationality: 'Portugal', attributes: { pace: 75, shooting: 55, passing: 75, dribbling: 65, defending: 87, physical: 85 } },
      { name: 'John Stones', position: 'DEF', age: 30, nationality: 'England', attributes: { pace: 76, shooting: 60, passing: 82, dribbling: 78, defending: 85, physical: 80 } },
      { name: 'Josko Gvardiol', position: 'DEF', age: 22, nationality: 'Croatia', attributes: { pace: 81, shooting: 65, passing: 78, dribbling: 75, defending: 83, physical: 84 } },
      { name: 'Rodri', position: 'MID', age: 27, nationality: 'Spain', attributes: { pace: 70, shooting: 75, passing: 88, dribbling: 80, defending: 84, physical: 85 } },
      { name: 'Kevin De Bruyne', position: 'MID', age: 32, nationality: 'Belgium', attributes: { pace: 75, shooting: 86, passing: 94, dribbling: 86, defending: 65, physical: 78 } },
      { name: 'Bernardo Silva', position: 'MID', age: 29, nationality: 'Portugal', attributes: { pace: 78, shooting: 80, passing: 87, dribbling: 90, defending: 70, physical: 72 } },
      { name: 'Phil Foden', position: 'MID', age: 24, nationality: 'England', attributes: { pace: 83, shooting: 85, passing: 86, dribbling: 89, defending: 60, physical: 70 } },
      { name: 'Jack Grealish', position: 'MID', age: 28, nationality: 'England', attributes: { pace: 80, shooting: 79, passing: 84, dribbling: 88, defending: 55, physical: 75 } },
      { name: 'Erling Haaland', position: 'FWD', age: 23, nationality: 'Norway', attributes: { pace: 89, shooting: 93, passing: 75, dribbling: 80, defending: 45, physical: 92 } },
      { name: 'Julian Alvarez', position: 'FWD', age: 24, nationality: 'Argentina', attributes: { pace: 84, shooting: 85, passing: 78, dribbling: 85, defending: 50, physical: 75 } },
      { name: 'Matheus Nunes', position: 'MID', age: 25, nationality: 'Portugal', attributes: { pace: 79, shooting: 70, passing: 80, dribbling: 84, defending: 75, physical: 78 } },
      { name: 'Rico Lewis', position: 'DEF', age: 19, nationality: 'England', attributes: { pace: 80, shooting: 55, passing: 75, dribbling: 78, defending: 78, physical: 73 } },
      { name: 'Oscar Bobb', position: 'MID', age: 20, nationality: 'Norway', attributes: { pace: 82, shooting: 70, passing: 75, dribbling: 83, defending: 54, physical: 65 } },
      { name: 'Mateo Kovacic', position: 'MID', age: 30, nationality: 'Croatia', attributes: { pace: 75, shooting: 70, passing: 85, dribbling: 87, defending: 75, physical: 78 } },
      { name: 'Jeremy Doku', position: 'FWD', age: 22, nationality: 'Belgium', attributes: { pace: 93, shooting: 75, passing: 75, dribbling: 90, defending: 45, physical: 70 } },
      { name: 'Nathan Ake', position: 'DEF', age: 29, nationality: 'Netherlands', attributes: { pace: 78, shooting: 65, passing: 75, dribbling: 70, defending: 82, physical: 80 } },
      { name: 'Stefan Ortega', position: 'GK', age: 31, nationality: 'Germany', attributes: { pace: 50, shooting: 30, passing: 75, dribbling: 45, defending: 25, physical: 75 } },
      { name: 'Kalvin Phillips', position: 'MID', age: 28, nationality: 'England', attributes: { pace: 70, shooting: 70, passing: 80, dribbling: 75, defending: 81, physical: 83 } },
      { name: 'Scott Carson', position: 'GK', age: 38, nationality: 'England', attributes: { pace: 40, shooting: 25, passing: 62, dribbling: 35, defending: 20, physical: 70 } },
      { name: 'Savinho', position: 'FWD', age: 20, nationality: 'Brazil', attributes: { pace: 85, shooting: 75, passing: 75, dribbling: 85, defending: 40, physical: 65 } }
    ],
    colors: { primary: '#6CABDD', secondary: '#FFFFFF' }
  },
  'Arsenal': {
    shortName: 'ARS',
    players: [
      { name: 'Aaron Ramsdale', position: 'GK', age: 26, nationality: 'England', attributes: { pace: 75, shooting: 40, passing: 80, dribbling: 60, defending: 45, physical: 78 } },
      { name: 'Ben White', position: 'DEF', age: 26, nationality: 'England', attributes: { pace: 77, shooting: 62, passing: 78, dribbling: 75, defending: 82, physical: 75 } },
      { name: 'William Saliba', position: 'DEF', age: 23, nationality: 'France', attributes: { pace: 80, shooting: 50, passing: 75, dribbling: 70, defending: 85, physical: 83 } },
      { name: 'Gabriel', position: 'DEF', age: 26, nationality: 'Brazil', attributes: { pace: 75, shooting: 65, passing: 70, dribbling: 65, defending: 84, physical: 86 } },
      { name: 'Jurrien Timber', position: 'DEF', age: 23, nationality: 'Netherlands', attributes: { pace: 82, shooting: 60, passing: 78, dribbling: 75, defending: 82, physical: 78 } },
      { name: 'Thomas Partey', position: 'MID', age: 31, nationality: 'Ghana', attributes: { pace: 75, shooting: 78, passing: 83, dribbling: 80, defending: 82, physical: 85 } },
      { name: 'Martin Odegaard', position: 'MID', age: 25, nationality: 'Norway', attributes: { pace: 75, shooting: 81, passing: 88, dribbling: 87, defending: 70, physical: 72 } },
      { name: 'Declan Rice', position: 'MID', age: 25, nationality: 'England', attributes: { pace: 75, shooting: 75, passing: 85, dribbling: 80, defending: 85, physical: 85 } },
      { name: 'Bukayo Saka', position: 'MID', age: 22, nationality: 'England', attributes: { pace: 86, shooting: 83, passing: 84, dribbling: 88, defending: 65, physical: 75 } },
      { name: 'Gabriel Martinelli', position: 'FWD', age: 23, nationality: 'Brazil', attributes: { pace: 88, shooting: 82, passing: 78, dribbling: 85, defending: 55, physical: 75 } },
      { name: 'Kai Havertz', position: 'FWD', age: 25, nationality: 'Germany', attributes: { pace: 80, shooting: 84, passing: 80, dribbling: 82, defending: 70, physical: 78 } },
      { name: 'Gabriel Jesus', position: 'FWD', age: 27, nationality: 'Brazil', attributes: { pace: 84, shooting: 83, passing: 79, dribbling: 86, defending: 60, physical: 78 } },
      { name: 'Leandro Trossard', position: 'FWD', age: 29, nationality: 'Belgium', attributes: { pace: 82, shooting: 82, passing: 81, dribbling: 85, defending: 65, physical: 70 } },
      { name: 'Jorginho', position: 'MID', age: 32, nationality: 'Italy', attributes: { pace: 60, shooting: 70, passing: 88, dribbling: 82, defending: 77, physical: 70 } },
      { name: 'Oleksandr Zinchenko', position: 'DEF', age: 27, nationality: 'Ukraine', attributes: { pace: 75, shooting: 70, passing: 85, dribbling: 84, defending: 79, physical: 73 } }
    ],
    colors: { primary: '#EF0107', secondary: '#FFFFFF' }
  },
  'Liverpool': {
    shortName: 'LIV',
    players: [
      { name: 'Alisson', position: 'GK', age: 31, nationality: 'Brazil', attributes: { pace: 85, shooting: 40, passing: 85, dribbling: 65, defending: 50, physical: 80 } },
      { name: 'Trent Alexander-Arnold', position: 'DEF', age: 25, nationality: 'England', attributes: { pace: 78, shooting: 75, passing: 90, dribbling: 80, defending: 78, physical: 75 } },
      { name: 'Virgil van Dijk', position: 'DEF', age: 33, nationality: 'Netherlands', attributes: { pace: 80, shooting: 65, passing: 80, dribbling: 72, defending: 88, physical: 86 } },
      { name: 'Ibrahima Konate', position: 'DEF', age: 25, nationality: 'France', attributes: { pace: 82, shooting: 55, passing: 70, dribbling: 65, defending: 84, physical: 85 } },
      { name: 'Andy Robertson', position: 'DEF', age: 30, nationality: 'Scotland', attributes: { pace: 82, shooting: 70, passing: 83, dribbling: 80, defending: 82, physical: 80 } },
      { name: 'Alexis Mac Allister', position: 'MID', age: 25, nationality: 'Argentina', attributes: { pace: 75, shooting: 80, passing: 85, dribbling: 83, defending: 75, physical: 78 } },
      { name: 'Dominik Szoboszlai', position: 'MID', age: 23, nationality: 'Hungary', attributes: { pace: 81, shooting: 82, passing: 83, dribbling: 84, defending: 72, physical: 78 } },
      { name: 'Curtis Jones', position: 'MID', age: 23, nationality: 'England', attributes: { pace: 78, shooting: 75, passing: 78, dribbling: 84, defending: 70, physical: 75 } },
      { name: 'Mohamed Salah', position: 'FWD', age: 32, nationality: 'Egypt', attributes: { pace: 88, shooting: 89, passing: 83, dribbling: 88, defending: 60, physical: 78 } },
      { name: 'Luis Diaz', position: 'FWD', age: 27, nationality: 'Colombia', attributes: { pace: 88, shooting: 82, passing: 80, dribbling: 86, defending: 60, physical: 77 } },
      { name: 'Darwin Nunez', position: 'FWD', age: 25, nationality: 'Uruguay', attributes: { pace: 87, shooting: 85, passing: 75, dribbling: 80, defending: 55, physical: 85 } },
      { name: 'Diogo Jota', position: 'FWD', age: 27, nationality: 'Portugal', attributes: { pace: 83, shooting: 85, passing: 78, dribbling: 83, defending: 65, physical: 78 } },
      { name: 'Cody Gakpo', position: 'FWD', age: 25, nationality: 'Netherlands', attributes: { pace: 84, shooting: 83, passing: 81, dribbling: 84, defending: 60, physical: 80 } }
    ],
    colors: { primary: '#C8102E', secondary: '#FFFFFF' }
  },
  'Chelsea': {
    shortName: 'CHE',
    players: [
      { name: 'Robert Sanchez', position: 'GK', age: 26, nationality: 'Spain', attributes: { pace: 70, shooting: 30, passing: 75, dribbling: 55, defending: 45, physical: 80 } },
      { name: 'Reece James', position: 'DEF', age: 24, nationality: 'England', attributes: { pace: 82, shooting: 75, passing: 82, dribbling: 80, defending: 81, physical: 85 } },
      { name: 'Wesley Fofana', position: 'DEF', age: 23, nationality: 'France', attributes: { pace: 80, shooting: 55, passing: 70, dribbling: 70, defending: 82, physical: 80 } },
      { name: 'Levi Colwill', position: 'DEF', age: 21, nationality: 'England', attributes: { pace: 77, shooting: 50, passing: 70, dribbling: 68, defending: 80, physical: 78 } },
      { name: 'Marc Cucurella', position: 'DEF', age: 25, nationality: 'Spain', attributes: { pace: 79, shooting: 60, passing: 80, dribbling: 80, defending: 80, physical: 73 } },
      { name: 'Moises Caicedo', position: 'MID', age: 22, nationality: 'Ecuador', attributes: { pace: 78, shooting: 70, passing: 82, dribbling: 80, defending: 84, physical: 83 } },
      { name: 'Enzo Fernandez', position: 'MID', age: 23, nationality: 'Argentina', attributes: { pace: 75, shooting: 75, passing: 86, dribbling: 82, defending: 80, physical: 78 } },
      { name: 'Cole Palmer', position: 'MID', age: 22, nationality: 'England', attributes: { pace: 80, shooting: 85, passing: 85, dribbling: 86, defending: 65, physical: 75 } },
      { name: 'Conor Gallagher', position: 'MID', age: 24, nationality: 'England', attributes: { pace: 77, shooting: 75, passing: 78, dribbling: 78, defending: 78, physical: 80 } },
      { name: 'Nicolas Jackson', position: 'FWD', age: 23, nationality: 'Senegal', attributes: { pace: 88, shooting: 80, passing: 75, dribbling: 80, defending: 55, physical: 82 } },
      { name: 'Christopher Nkunku', position: 'FWD', age: 26, nationality: 'France', attributes: { pace: 85, shooting: 84, passing: 82, dribbling: 85, defending: 65, physical: 75 } }
    ],
    colors: { primary: '#034694', secondary: '#FFFFFF' }
  },
  'Manchester United': {
    shortName: 'MUN',
    players: [
      { name: 'Andre Onana', position: 'GK', age: 28, nationality: 'Cameroon', attributes: { pace: 80, shooting: 35, passing: 85, dribbling: 65, defending: 50, physical: 78 } },
      { name: 'Diogo Dalot', position: 'DEF', age: 25, nationality: 'Portugal', attributes: { pace: 80, shooting: 65, passing: 75, dribbling: 75, defending: 80, physical: 75 } },
      { name: 'Lisandro Martinez', position: 'DEF', age: 26, nationality: 'Argentina', attributes: { pace: 78, shooting: 60, passing: 80, dribbling: 75, defending: 85, physical: 84 } },
      { name: 'Matthijs de Ligt', position: 'DEF', age: 25, nationality: 'Netherlands', attributes: { pace: 75, shooting: 60, passing: 75, dribbling: 70, defending: 85, physical: 85 } },
      { name: 'Luke Shaw', position: 'DEF', age: 29, nationality: 'England', attributes: { pace: 78, shooting: 70, passing: 82, dribbling: 80, defending: 80, physical: 78 } },
      { name: 'Casemiro', position: 'MID', age: 32, nationality: 'Brazil', attributes: { pace: 70, shooting: 75, passing: 84, dribbling: 78, defending: 85, physical: 88 } },
      { name: 'Bruno Fernandes', position: 'MID', age: 29, nationality: 'Portugal', attributes: { pace: 75, shooting: 85, passing: 90, dribbling: 85, defending: 70, physical: 75 } },
      { name: 'Mason Mount', position: 'MID', age: 25, nationality: 'England', attributes: { pace: 78, shooting: 80, passing: 82, dribbling: 84, defending: 70, physical: 72 } },
      { name: 'Marcus Rashford', position: 'FWD', age: 26, nationality: 'England', attributes: { pace: 90, shooting: 85, passing: 80, dribbling: 84, defending: 55, physical: 80 } },
      { name: 'Alejandro Garnacho', position: 'FWD', age: 20, nationality: 'Argentina', attributes: { pace: 90, shooting: 78, passing: 75, dribbling: 85, defending: 50, physical: 70 } },
      { name: 'Rasmus Hojlund', position: 'FWD', age: 21, nationality: 'Denmark', attributes: { pace: 85, shooting: 82, passing: 72, dribbling: 80, defending: 50, physical: 84 } }
    ],
    colors: { primary: '#DA291C', secondary: '#FFFFFF' }
  },
  'Tottenham Hotspur': {
    shortName: 'TOT',
    players: [
      { name: 'Guglielmo Vicario', position: 'GK', age: 27, nationality: 'Italy', attributes: { pace: 75, shooting: 30, passing: 75, dribbling: 60, defending: 45, physical: 80 } },
      { name: 'Pedro Porro', position: 'DEF', age: 24, nationality: 'Spain', attributes: { pace: 80, shooting: 75, passing: 80, dribbling: 80, defending: 78, physical: 75 } },
      { name: 'Cristian Romero', position: 'DEF', age: 26, nationality: 'Argentina', attributes: { pace: 78, shooting: 60, passing: 75, dribbling: 70, defending: 85, physical: 85 } },
      { name: 'Micky van de Ven', position: 'DEF', age: 23, nationality: 'Netherlands', attributes: { pace: 90, shooting: 55, passing: 72, dribbling: 70, defending: 82, physical: 80 } },
      { name: 'Destiny Udogie', position: 'DEF', age: 21, nationality: 'Italy', attributes: { pace: 85, shooting: 65, passing: 75, dribbling: 80, defending: 80, physical: 78 } },
      { name: 'Yves Bissouma', position: 'MID', age: 27, nationality: 'Mali', attributes: { pace: 75, shooting: 70, passing: 80, dribbling: 82, defending: 82, physical: 82 } },
      { name: 'James Maddison', position: 'MID', age: 27, nationality: 'England', attributes: { pace: 70, shooting: 82, passing: 88, dribbling: 85, defending: 60, physical: 70 } },
      { name: 'Dejan Kulusevski', position: 'MID', age: 24, nationality: 'Sweden', attributes: { pace: 82, shooting: 78, passing: 82, dribbling: 85, defending: 70, physical: 79 } },
      { name: 'Son Heung-min', position: 'FWD', age: 32, nationality: 'South Korea', attributes: { pace: 88, shooting: 88, passing: 83, dribbling: 86, defending: 65, physical: 75 } },
      { name: 'Richarlison', position: 'FWD', age: 27, nationality: 'Brazil', attributes: { pace: 80, shooting: 83, passing: 75, dribbling: 80, defending: 65, physical: 82 } },
      { name: 'Brennan Johnson', position: 'FWD', age: 23, nationality: 'Wales', attributes: { pace: 86, shooting: 78, passing: 75, dribbling: 80, defending: 60, physical: 75 } }
    ],
    colors: { primary: '#FFFFFF', secondary: '#132257' }
  },
  'Newcastle United': {
    shortName: 'NEW',
    players: [
      { name: 'Nick Pope', position: 'GK', age: 32, nationality: 'England', attributes: { pace: 65, shooting: 30, passing: 70, dribbling: 55, defending: 45, physical: 85 } },
      { name: 'Kieran Trippier', position: 'DEF', age: 33, nationality: 'England', attributes: { pace: 75, shooting: 75, passing: 86, dribbling: 78, defending: 80, physical: 75 } },
      { name: 'Fabian Schar', position: 'DEF', age: 32, nationality: 'Switzerland', attributes: { pace: 70, shooting: 70, passing: 75, dribbling: 70, defending: 82, physical: 82 } },
      { name: 'Sven Botman', position: 'DEF', age: 24, nationality: 'Netherlands', attributes: { pace: 76, shooting: 55, passing: 75, dribbling: 70, defending: 84, physical: 85 } },
      { name: 'Dan Burn', position: 'DEF', age: 32, nationality: 'England', attributes: { pace: 65, shooting: 60, passing: 70, dribbling: 65, defending: 82, physical: 85 } },
      { name: 'Bruno Guimaraes', position: 'MID', age: 26, nationality: 'Brazil', attributes: { pace: 75, shooting: 78, passing: 85, dribbling: 85, defending: 80, physical: 82 } },
      { name: 'Joelinton', position: 'MID', age: 27, nationality: 'Brazil', attributes: { pace: 80, shooting: 75, passing: 75, dribbling: 80, defending: 75, physical: 88 } },
      { name: 'Joe Willock', position: 'MID', age: 24, nationality: 'England', attributes: { pace: 82, shooting: 78, passing: 75, dribbling: 80, defending: 70, physical: 75 } },
      { name: 'Anthony Gordon', position: 'FWD', age: 23, nationality: 'England', attributes: { pace: 88, shooting: 80, passing: 78, dribbling: 85, defending: 60, physical: 75 } },
      { name: 'Alexander Isak', position: 'FWD', age: 24, nationality: 'Sweden', attributes: { pace: 86, shooting: 85, passing: 75, dribbling: 83, defending: 55, physical: 80 } },
      { name: 'Harvey Barnes', position: 'FWD', age: 26, nationality: 'England', attributes: { pace: 85, shooting: 82, passing: 75, dribbling: 83, defending: 55, physical: 70 } }
    ],
    colors: { primary: '#241F20', secondary: '#FFFFFF' }
  },
  'Aston Villa': {
    shortName: 'AVL',
    players: [
      { name: 'Emiliano Martinez', position: 'GK', age: 31, nationality: 'Argentina', attributes: { pace: 65, shooting: 40, passing: 75, dribbling: 60, defending: 50, physical: 85 } },
      { name: 'Matty Cash', position: 'DEF', age: 26, nationality: 'Poland', attributes: { pace: 82, shooting: 70, passing: 75, dribbling: 75, defending: 80, physical: 80 } },
      { name: 'Ezri Konsa', position: 'DEF', age: 26, nationality: 'England', attributes: { pace: 78, shooting: 55, passing: 70, dribbling: 70, defending: 82, physical: 80 } },
      { name: 'Pau Torres', position: 'DEF', age: 27, nationality: 'Spain', attributes: { pace: 75, shooting: 60, passing: 82, dribbling: 75, defending: 82, physical: 75 } },
      { name: 'Lucas Digne', position: 'DEF', age: 31, nationality: 'France', attributes: { pace: 78, shooting: 70, passing: 82, dribbling: 78, defending: 80, physical: 75 } },
      { name: 'Douglas Luiz', position: 'MID', age: 26, nationality: 'Brazil', attributes: { pace: 70, shooting: 78, passing: 83, dribbling: 80, defending: 80, physical: 78 } },
      { name: 'Boubacar Kamara', position: 'MID', age: 24, nationality: 'France', attributes: { pace: 75, shooting: 70, passing: 80, dribbling: 78, defending: 82, physical: 82 } },
      { name: 'John McGinn', position: 'MID', age: 29, nationality: 'Scotland', attributes: { pace: 75, shooting: 80, passing: 82, dribbling: 80, defending: 75, physical: 85 } },
      { name: 'Jacob Ramsey', position: 'MID', age: 23, nationality: 'England', attributes: { pace: 80, shooting: 75, passing: 75, dribbling: 82, defending: 70, physical: 75 } },
      { name: 'Moussa Diaby', position: 'FWD', age: 25, nationality: 'France', attributes: { pace: 90, shooting: 80, passing: 78, dribbling: 85, defending: 55, physical: 70 } },
      { name: 'Ollie Watkins', position: 'FWD', age: 28, nationality: 'England', attributes: { pace: 85, shooting: 85, passing: 75, dribbling: 80, defending: 60, physical: 82 } }
    ],
    colors: { primary: '#95BFE5', secondary: '#670E36' }
  }
};

const generatePlayer = (id: string, playerData: any, position: 'GK' | 'DEF' | 'MID' | 'FWD', teamQuality: number): Player => {
  // Generate player based on template data
  const { name, age, nationality, attributes } = playerData;
  
  // Adjust attributes based on team quality
  const adjustedAttributes = Object.entries(attributes).reduce((acc, [key, value]) => {
    const attr = key as keyof typeof attributes;
    acc[attr] = Math.min(99, Math.max(50, Math.round(Number(value) * (0.9 + teamQuality * 0.2))));
    return acc;
  }, {} as Record<PlayerAttribute, number>);
  
  // Calculate value based on attributes and age
  const avgAttribute = Object.values(adjustedAttributes).reduce((sum, val) => sum + val, 0) / Object.values(adjustedAttributes).length;
  const peakAge = position === 'GK' ? 32 : 27;
  const ageFactor = 1 - Math.abs(age - peakAge) / 15;
  const value = Math.round(((avgAttribute * 1.5) * ageFactor * teamQuality) * 100000);
  
  return {
    id,
    name,
    nationality,
    age,
    position,
    value,
    wage: Math.round(value / 52 / 2), // approximate weekly wage
    attributes: adjustedAttributes as Record<PlayerAttribute, number>,
    form: 6 + Math.floor(Math.random() * 4), // 6-9
    morale: 6 + Math.floor(Math.random() * 4), // 6-9
    fitness: 85 + Math.floor(Math.random() * 15), // 85-99
    potential: age < 23 ? Math.min(99, Math.round(avgAttribute + Math.floor(Math.random() * 20))) : Math.round(avgAttribute)
  };
};

const createRealTeam = (id: string, name: string, data: any, reputation: number): Team => {
  const players: Player[] = [];
  const teamData = data[name];
  
  if (!teamData) {
    return generateTeam(id, name, name.substring(0, 3).toUpperCase(), reputation);
  }
  
  // Process player data
  teamData.players.forEach((playerData: any, index: number) => {
    const position = playerData.position === 'GK' ? 'GK' : 
                    playerData.position === 'DEF' ? 'DEF' : 
                    playerData.position === 'MID' ? 'MID' : 'FWD';
    
    players.push(generatePlayer(`${id}-p${index + 1}`, playerData, position, reputation));
  });
  
  // Create team with real data
  return {
    id,
    name,
    shortName: teamData.shortName || name.substring(0, 3).toUpperCase(),
    logo: `logos/${name.toLowerCase().replace(/\s+/g, '-')}.png`,
    reputation,
    players,
    formation: '4-4-2',
    tactics: {
      style: 'balanced',
      mentality: 'balanced',
      width: 50,
      tempo: 50,
      pressing: 50
    },
    budget: {
      transfer: Math.round(10000000 + (40000000 * reputation)), // 10M to 50M based on reputation
      wage: Math.round(500000 + (1500000 * reputation)) // 500K to 2M per week based on reputation
    },
    colors: teamData.colors || { primary: '#0000FF', secondary: '#FFFFFF' }
  };
};

// Generate random team if needed
const generateTeam = (id: string, name: string, shortName: string, reputation: number): Team => {
  // Simple team generation logic
  const players: Player[] = [];
  
  // Generate a GK
  players.push({
    id: `${id}-p1`,
    name: `GK ${shortName}`,
    nationality: 'England',
    age: 25 + Math.floor(Math.random() * 10),
    position: 'GK',
    value: Math.round(1000000 + (9000000 * reputation)),
    wage: Math.round((1000000 + (9000000 * reputation)) / 52),
    attributes: {
      pace: 50 + Math.floor(Math.random() * 30),
      shooting: 30 + Math.floor(Math.random() * 30),
      passing: 60 + Math.floor(Math.random() * 30),
      dribbling: 40 + Math.floor(Math.random() * 30),
      defending: 30 + Math.floor(Math.random() * 30),
      physical: 70 + Math.floor(Math.random() * 30)
    },
    form: 6 + Math.floor(Math.random() * 4),
    morale: 6 + Math.floor(Math.random() * 4),
    fitness: 85 + Math.floor(Math.random() * 15),
    potential: 70 + Math.floor(Math.random() * 30)
  });
  
  // Generate 4 DEF
  for (let i = 0; i < 4; i++) {
    players.push({
      id: `${id}-p${i + 2}`,
      name: `DEF ${i + 1} ${shortName}`,
      nationality: 'England',
      age: 20 + Math.floor(Math.random() * 15),
      position: 'DEF',
      value: Math.round(500000 + (7500000 * reputation)),
      wage: Math.round((500000 + (7500000 * reputation)) / 52),
      attributes: {
        pace: 60 + Math.floor(Math.random() * 30),
        shooting: 40 + Math.floor(Math.random() * 30),
        passing: 50 + Math.floor(Math.random() * 30),
        dribbling: 50 + Math.floor(Math.random() * 30),
        defending: 70 + Math.floor(Math.random() * 30),
        physical: 70 + Math.floor(Math.random() * 30)
      },
      form: 6 + Math.floor(Math.random() * 4),
      morale: 6 + Math.floor(Math.random() * 4),
      fitness: 85 + Math.floor(Math.random() * 15),
      potential: 70 + Math.floor(Math.random() * 30)
    });
  }
  
  // Generate 4 MID
  for (let i = 0; i < 4; i++) {
    players.push({
      id: `${id}-p${i + 6}`,
      name: `MID ${i + 1} ${shortName}`,
      nationality: 'England',
      age: 20 + Math.floor(Math.random() * 15),
      position: 'MID',
      value: Math.round(700000 + (8300000 * reputation)),
      wage: Math.round((700000 + (8300000 * reputation)) / 52),
      attributes: {
        pace: 60 + Math.floor(Math.random() * 30),
        shooting: 60 + Math.floor(Math.random() * 30),
        passing: 70 + Math.floor(Math.random() * 30),
        dribbling: 70 + Math.floor(Math.random() * 30),
        defending: 60 + Math.floor(Math.random() * 30),
        physical: 60 + Math.floor(Math.random() * 30)
      },
      form: 6 + Math.floor(Math.random() * 4),
      morale: 6 + Math.floor(Math.random() * 4),
      fitness: 85 + Math.floor(Math.random() * 15),
      potential: 70 + Math.floor(Math.random() * 30)
    });
  }
  
  // Generate 2 FWD
  for (let i = 0; i < 2; i++) {
    players.push({
      id: `${id}-p${i + 10}`,
      name: `FWD ${i + 1} ${shortName}`,
      nationality: 'England',
      age: 20 + Math.floor(Math.random() * 15),
      position: 'FWD',
      value: Math.round(1000000 + (14000000 * reputation)),
      wage: Math.round((1000000 + (14000000 * reputation)) / 52),
      attributes: {
        pace: 70 + Math.floor(Math.random() * 30),
        shooting: 70 + Math.floor(Math.random() * 30),
        passing: 60 + Math.floor(Math.random() * 30),
        dribbling: 70 + Math.floor(Math.random() * 30),
        defending: 30 + Math.floor(Math.random() * 30),
        physical: 60 + Math.floor(Math.random() * 30)
      },
      form: 6 + Math.floor(Math.random() * 4),
      morale: 6 + Math.floor(Math.random() * 4),
      fitness: 85 + Math.floor(Math.random() * 15),
      potential: 70 + Math.floor(Math.random() * 30)
    });
  }
  
  return {
    id,
    name,
    shortName,
    logo: `logos/default.png`,
    reputation,
    players,
    formation: '4-4-2',
    tactics: {
      style: 'balanced',
      mentality: 'balanced',
      width: 50,
      tempo: 50,
      pressing: 50
    },
    budget: {
      transfer: Math.round(5000000 + (25000000 * reputation)),
      wage: Math.round(300000 + (1200000 * reputation))
    },
    colors: { primary: '#0000FF', secondary: '#FFFFFF' }
  };
};

// Create initial teams
const createTeams = (): Team[] => {
  const teams: Team[] = [];
  
  // Premier League teams
  const premierLeagueTeams = [
    { name: 'Manchester City', reputation: 0.95 },
    { name: 'Arsenal', reputation: 0.90 },
    { name: 'Liverpool', reputation: 0.90 },
    { name: 'Chelsea', reputation: 0.85 },
    { name: 'Manchester United', reputation: 0.85 },
    { name: 'Tottenham Hotspur', reputation: 0.85 },
    { name: 'Newcastle United', reputation: 0.80 },
    { name: 'Aston Villa', reputation: 0.80 }
  ];
  
  premierLeagueTeams.forEach(({ name, reputation }, index) => {
    teams.push(createRealTeam(`team-${index + 1}`, name, premierLeagueData, reputation));
  });
  
  return teams;
};

// Create initial transfer listings
const createTransferListings = (teams: Team[]): TransferListing[] => {
  const listings: TransferListing[] = [];
  
  teams.forEach(team => {
    // List 1-3 random players for transfer from each team
    const numListings = Math.floor(Math.random() * 3) + 1;
    const teamPlayers = [...team.players];
    
    for (let i = 0; i < numListings; i++) {
      if (teamPlayers.length === 0) break;
      
      const randomIndex = Math.floor(Math.random() * teamPlayers.length);
      const player = teamPlayers.splice(randomIndex, 1)[0];
      
      // Don't list key players (high value)
      if (player.value > 25000000) continue;
      
      listings.push({
        id: `listing-${listings.length + 1}`,
        player,
        team,
        askingPrice: Math.round(player.value * (1.1 + Math.random() * 0.5)), // 1.1-1.6x value
        negotiable: Math.random() > 0.3 // 70% chance of being negotiable
      });
    }
  });
  
  return listings;
};

// Create league table
const createLeagueTable = (teams: Team[]): TableEntry[] => {
  return teams.map(team => ({
    teamId: team.id,
    teamName: team.name,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    points: 0
  }));
};

// Create fixtures/matches
const createFixtures = (teams: Team[]): Match[] => {
  const matches: Match[] = [];
  
  // Create a list of matchdays (each team plays each other team twice)
  const teamCount = teams.length;
  const matchesPerTeam = (teamCount - 1) * 2; // Home and away
  
  // Start date for season (August 1st)
  const startDate = new Date('2023-08-01');
  
  // Simple round-robin tournament
  teams.forEach((homeTeam, homeIndex) => {
    teams.forEach((awayTeam, awayIndex) => {
      if (homeIndex !== awayIndex) {
        // Calculate date - spread matches throughout the season
        const matchIndex = matches.length;
        const daysToAdd = Math.floor(matchIndex / (teamCount / 2)) * 7; // One matchday per week
        const matchDate = new Date(startDate);
        matchDate.setDate(matchDate.getDate() + daysToAdd);
        
        matches.push({
          id: `match-${matches.length + 1}`,
          homeTeam,
          awayTeam,
          date: matchDate.toISOString().split('T')[0],
          competition: 'Premier League',
          played: false
        });
      }
    });
  });
  
  // Sort matches by date
  matches.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  return matches;
};

// Initial welcome messages
const createInitialMessages = (): Message[] => {
  return [
    {
      id: 'message-1',
      date: '2023-08-01',
      subject: 'Welcome to the Premier League',
      content: 'Welcome to the Premier League. Your journey as a manager begins today. Good luck with the upcoming season!',
      read: false,
      important: true
    },
    {
      id: 'message-2',
      date: '2023-08-01',
      subject: 'Transfer Window Open',
      content: 'The summer transfer window is now open. You can negotiate deals for new players until August 31st.',
      read: false,
      important: true
    }
  ];
};

// Create the initial game state
export const initialGameState: GameState = {
  manager: null,
  currentTeam: null,
  teams: createTeams(),
  transferListings: [],
  upcomingMatches: [],
  playedMatches: [],
  date: '2023-08-01',
  gameStarted: false,
  leagueTable: [],
  messages: createInitialMessages(),
  transferWindowOpen: true
};

// Initialize transfer listings and matches after teams are created
initialGameState.transferListings = createTransferListings(initialGameState.teams);
initialGameState.upcomingMatches = createFixtures(initialGameState.teams);
initialGameState.leagueTable = createLeagueTable(initialGameState.teams);
