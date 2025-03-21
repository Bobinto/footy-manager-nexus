import { GameState, Player, Team, TransferListing, Match } from '@/contexts/GameContext';

const generatePlayer = (id: string, name: string, position: Player['position'], age: number, quality: number): Player => {
  const baseAttribute = Math.floor(quality * 30) + 40; // quality 0-1 = 40-70 rating
  const positionBonus = 15; // additional bonus for main attributes based on position
  
  const attributes = {
    pace: baseAttribute + (Math.random() * 10 - 5),
    shooting: baseAttribute + (Math.random() * 10 - 5),
    passing: baseAttribute + (Math.random() * 10 - 5),
    dribbling: baseAttribute + (Math.random() * 10 - 5),
    defending: baseAttribute + (Math.random() * 10 - 5),
    physical: baseAttribute + (Math.random() * 10 - 5)
  };
  
  // Position-specific boosts
  switch (position) {
    case 'GK':
      attributes.defending += positionBonus;
      break;
    case 'DEF':
      attributes.defending += positionBonus;
      attributes.physical += positionBonus / 2;
      break;
    case 'MID':
      attributes.passing += positionBonus;
      attributes.dribbling += positionBonus / 2;
      break;
    case 'FWD':
      attributes.shooting += positionBonus;
      attributes.pace += positionBonus / 2;
      break;
  }
  
  // Ensure values are between 40-99
  Object.keys(attributes).forEach(key => {
    const attr = key as keyof typeof attributes;
    attributes[attr] = Math.min(99, Math.max(40, Math.round(attributes[attr])));
  });
  
  // Value based on age and quality
  const peakAge = 27;
  const ageFactor = 1 - Math.abs(age - peakAge) / 15; // penalty for being away from peak age
  const value = Math.round(((baseAttribute * 1.5) * ageFactor) * 100000); // in euros
  
  return {
    id,
    name,
    nationality: 'England',
    age,
    position,
    value,
    wage: Math.round(value / 52 / 2), // approximate weekly wage
    attributes,
    form: 6 + Math.floor(Math.random() * 4), // 6-9
    morale: 6 + Math.floor(Math.random() * 4), // 6-9
    fitness: 85 + Math.floor(Math.random() * 15), // 85-99
    potential: age < 23 ? Math.min(99, baseAttribute + Math.floor(Math.random() * 20)) : baseAttribute
  };
};

const generateTeam = (id: string, name: string, shortName: string, reputation: number): Team => {
  // Generate a squad of players based on team reputation
  const playerCount = 22; // Fixed squad size for now
  const players: Player[] = [];
  
  const surnames = ['Smith', 'Jones', 'Williams', 'Brown', 'Taylor', 'Davies', 'Wilson', 'Evans', 'Thomas', 'Johnson',
    'Roberts', 'Walker', 'Wright', 'Thompson', 'White', 'Hughes', 'Edwards', 'Green', 'Hall', 'Lewis',
    'Harris', 'Clarke', 'Patel', 'Jackson', 'Wood', 'Turner', 'Martin', 'Cooper', 'Hill', 'Ward'];
    
  const firstNames = ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Charles',
    'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald', 'Steven', 'Paul', 'Andrew', 'Joshua', 'Kenneth',
    'Kevin', 'Brian', 'George', 'Timothy', 'Ronald', 'Jason', 'Edward', 'Jeffrey', 'Ryan', 'Jacob'];
  
  // Generate players for each position
  const generateNameAndAge = () => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const surname = surnames[Math.floor(Math.random() * surnames.length)];
    const age = Math.floor(Math.random() * 17) + 18; // 18-34
    return { name: `${firstName} ${surname}`, age };
  };
  
  // Generate goalkeepers (2)
  for (let i = 0; i < 2; i++) {
    const { name, age } = generateNameAndAge();
    players.push(generatePlayer(`${id}-p${players.length + 1}`, name, 'GK', age, reputation * 0.7 + Math.random() * 0.3));
  }
  
  // Generate defenders (7)
  for (let i = 0; i < 7; i++) {
    const { name, age } = generateNameAndAge();
    players.push(generatePlayer(`${id}-p${players.length + 1}`, name, 'DEF', age, reputation * 0.7 + Math.random() * 0.3));
  }
  
  // Generate midfielders (8)
  for (let i = 0; i < 8; i++) {
    const { name, age } = generateNameAndAge();
    players.push(generatePlayer(`${id}-p${players.length + 1}`, name, 'MID', age, reputation * 0.7 + Math.random() * 0.3));
  }
  
  // Generate forwards (5)
  for (let i = 0; i < 5; i++) {
    const { name, age } = generateNameAndAge();
    players.push(generatePlayer(`${id}-p${players.length + 1}`, name, 'FWD', age, reputation * 0.7 + Math.random() * 0.3));
  }
  
  // Set team budget based on reputation
  const transferBudget = Math.round((reputation * 50 + Math.random() * 10) * 1000000); // 0-60M based on reputation
  
  return {
    id,
    name,
    shortName,
    logo: `/placeholder.svg`, // Placeholder for now
    reputation,
    players,
    formation: '4-4-2',
    tactics: {
      style: 'Balanced',
      mentality: 'Balanced',
      width: 50,
      tempo: 50,
      pressing: 50
    },
    budget: {
      transfer: transferBudget,
      wage: Math.round(transferBudget * 0.05) // 5% of transfer budget as weekly wage budget
    },
    colors: {
      primary: `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`,
      secondary: `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`
    }
  };
};

// Generate sample teams
const teams: Team[] = [
  generateTeam('team1', 'London FC', 'LFC', 0.8),
  generateTeam('team2', 'Manchester United', 'MUN', 0.9),
  generateTeam('team3', 'Liverpool FC', 'LIV', 0.85),
  generateTeam('team4', 'Arsenal', 'ARS', 0.8),
  generateTeam('team5', 'Chelsea', 'CHE', 0.85),
  generateTeam('team6', 'Tottenham Hotspur', 'TOT', 0.8),
  generateTeam('team7', 'Manchester City', 'MCI', 0.9),
  generateTeam('team8', 'Everton', 'EVE', 0.7),
];

// Generate transfer listings
const transferListings: TransferListing[] = teams.flatMap(team => {
  // List 1-2 random players from each team for transfer
  const listedPlayers: Player[] = [];
  const playerCount = 1 + Math.floor(Math.random() * 2);
  
  for (let i = 0; i < playerCount; i++) {
    const randomIndex = Math.floor(Math.random() * team.players.length);
    listedPlayers.push(team.players[randomIndex]);
  }
  
  return listedPlayers.map(player => ({
    id: `transfer-${player.id}`,
    player,
    team,
    askingPrice: Math.round(player.value * (1.2 + Math.random() * 0.4)), // 120-160% of value
    negotiable: Math.random() > 0.3 // 70% chance of being negotiable
  }));
});

// Generate upcoming matches
const upcomingMatches: Match[] = [];

// Create fixtures between all teams (basic round-robin)
for (let i = 0; i < teams.length; i++) {
  for (let j = i + 1; j < teams.length; j++) {
    // Add home and away fixtures
    const dateHome = new Date();
    dateHome.setDate(dateHome.getDate() + 7 + Math.floor(Math.random() * 30));
    
    const dateAway = new Date();
    dateAway.setDate(dateAway.getDate() + 40 + Math.floor(Math.random() * 30));
    
    upcomingMatches.push({
      id: `match-${i}-${j}`,
      homeTeam: teams[i],
      awayTeam: teams[j],
      date: dateHome.toISOString().split('T')[0],
      competition: 'Premier League',
      played: false
    });
    
    upcomingMatches.push({
      id: `match-${j}-${i}`,
      homeTeam: teams[j],
      awayTeam: teams[i],
      date: dateAway.toISOString().split('T')[0],
      competition: 'Premier League',
      played: false
    });
  }
}

export const initialGameState: GameState = {
  manager: null,
  currentTeam: null,
  teams,
  transferListings,
  upcomingMatches,
  playedMatches: [],
  date: new Date().toISOString().split('T')[0],
  gameStarted: false
};
