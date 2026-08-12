export interface Team {
  id: string;
  name: string;
  shortName: string;
  code: string;
  logo: string;
  primaryColor: string;
  stadium: string;
  capacity: number;
}

export interface JerseyProduct {
  id: string;
  teamId: string;
  name: string;
  price: number;
  type: 'Home' | 'Away' | 'Third' | 'Goalkeeper';
  image: string;
  description: string;
  sizes: string[];
  inStock: boolean;
}

export interface Match {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  date: string;
  time: string;
  stadium: string;
  ticketPrice: number;
  status: 'Upcoming' | 'Live' | 'Finished';
  homeScore?: number;
  awayScore?: number;
  round: number;
}

export interface StandingEntry {
  position: number;
  teamId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export interface PlayerStats {
  id: string;
  name: string;
  teamId: string;
  goals: number;
  assists: number;
  cleanSheets?: number;
  appearances: number;
}

export const TEAMS: Team[] = [
  { id: 'mci', name: 'Manchester City', shortName: 'Man City', code: 'MCI', logo: '⚽', primaryColor: '#6CABDD', stadium: 'Etihad Stadium', capacity: 53400 },
  { id: 'ars', name: 'Arsenal', shortName: 'Arsenal', code: 'ARS', logo: '🔴', primaryColor: '#EF0107', stadium: 'Emirates Stadium', capacity: 60700 },
  { id: 'liv', name: 'Liverpool', shortName: 'Liverpool', code: 'LIV', logo: '🔺', primaryColor: '#C8102E', stadium: 'Anfield', capacity: 61200 },
  { id: 'avl', name: 'Aston Villa', shortName: 'Aston Villa', code: 'AVL', logo: '🦁', primaryColor: '#95BFE5', stadium: 'Villa Park', capacity: 42640 },
  { id: 'tot', name: 'Tottenham Hotspur', shortName: 'Tottenham', code: 'TOT', logo: '⚪', primaryColor: '#132257', stadium: 'Tottenham Hotspur Stadium', capacity: 62850 },
  { id: 'che', name: 'Chelsea', shortName: 'Chelsea', code: 'CHE', logo: '🔵', primaryColor: '#034694', stadium: 'Stamford Bridge', capacity: 40341 },
  { id: 'mun', name: 'Manchester United', shortName: 'Man Utd', code: 'MUN', logo: '👹', primaryColor: '#DA291C', stadium: 'Old Trafford', capacity: 74310 },
  { id: 'new', name: 'Newcastle United', shortName: 'Newcastle', code: 'NEW', logo: '🦓', primaryColor: '#241F20', stadium: "St James' Park", capacity: 52305 },
  { id: 'whu', name: 'West Ham United', shortName: 'West Ham', code: 'WHU', logo: '⚒️', primaryColor: '#7A263A', stadium: 'London Stadium', capacity: 62500 },
  { id: 'cry', name: 'Crystal Palace', shortName: 'Crystal Palace', code: 'CRY', logo: '🦅', primaryColor: '#1B458F', stadium: 'Selhurst Park', capacity: 25486 },
  { id: 'bha', name: 'Brighton & Hove Albion', shortName: 'Brighton', code: 'BHA', logo: ' Seagull', primaryColor: '#0057B8', stadium: 'Amex Stadium', capacity: 31876 },
  { id: 'bou', name: 'Bournemouth', shortName: 'Bournemouth', code: 'BOU', logo: '🍒', primaryColor: '#B50E12', stadium: 'Vitality Stadium', capacity: 11364 },
  { id: 'wol', name: 'Wolverhampton Wanderers', shortName: 'Wolves', code: 'WOL', logo: '🐺', primaryColor: '#FDB913', stadium: 'Molineux Stadium', capacity: 32050 },
  { id: 'ful', name: 'Fulham', shortName: 'Fulham', code: 'FUL', logo: '🏳️', primaryColor: '#000000', stadium: 'Craven Cottage', capacity: 29600 },
  { id: 'eve', name: 'Everton', shortName: 'Everton', code: 'EVE', logo: '🛡️', primaryColor: '#003399', stadium: 'Goodison Park', capacity: 39572 },
  { id: 'bre', name: 'Brentford', shortName: 'Brentford', code: 'BRE', logo: '🐝', primaryColor: '#E30613', stadium: 'Gtech Community Stadium', capacity: 17250 },
  { id: 'nfo', name: 'Nottingham Forest', shortName: "Nott'm Forest", code: 'NFO', logo: '🌳', primaryColor: '#DD0000', stadium: 'The City Ground', capacity: 30445 },
  { id: 'lei', name: 'Leicester City', shortName: 'Leicester', code: 'LEI', logo: '🦊', primaryColor: '#003090', stadium: 'King Power Stadium', capacity: 32261 },
  { id: 'ips', name: 'Ipswich Town', shortName: 'Ipswich', code: 'IPS', logo: '🐴', primaryColor: '#0000FF', stadium: 'Portman Road', capacity: 29673 },
  { id: 'sou', name: 'Southampton', shortName: 'Southampton', code: 'SOU', logo: '😇', primaryColor: '#D71920', stadium: "St Mary's Stadium", capacity: 32384 }
];

export const PRODUCTS: JerseyProduct[] = TEAMS.flatMap((team) => [
  {
    id: `${team.id}-home`,
    teamId: team.id,
    name: `${team.name} Home Jersey 2026/27`,
    price: 85.00,
    type: 'Home',
    image: `👕`,
    description: `Official ${team.name} home kit featuring the traditional primary club color, built with premium breathable dry-fit technology for maximum performance and fan comfort. Custom name printing available.`,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true
  },
  {
    id: `${team.id}-away`,
    teamId: team.id,
    name: `${team.name} Away Jersey 2026/27`,
    price: 85.00,
    type: 'Away',
    image: `👕`,
    description: `The brand new official away kit of ${team.name} showcasing a modern sleek secondary aesthetic for away travels. Modern ergonomic panels for excellent range of motion.`,
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true
  }
]);

export const MATCHES: Match[] = [
  { id: 'm1', homeTeamId: 'ars', awayTeamId: 'mci', date: '2026-08-22', time: '17:30', stadium: 'Emirates Stadium', ticketPrice: 95.0, status: 'Upcoming', round: 1 },
  { id: 'm2', homeTeamId: 'che', awayTeamId: 'liv', date: '2026-08-23', time: '16:00', stadium: 'Stamford Bridge', ticketPrice: 85.0, status: 'Upcoming', round: 1 },
  { id: 'm3', homeTeamId: 'mun', awayTeamId: 'tot', date: '2026-08-29', time: '15:00', stadium: 'Old Trafford', ticketPrice: 80.0, status: 'Upcoming', round: 2 },
  { id: 'm4', homeTeamId: 'avl', awayTeamId: 'new', date: '2026-08-30', time: '14:00', stadium: 'Villa Park', ticketPrice: 65.0, status: 'Upcoming', round: 2 },
  { id: 'm5', homeTeamId: 'mci', awayTeamId: 'che', date: '2026-09-12', time: '17:30', stadium: 'Etihad Stadium', ticketPrice: 110.0, status: 'Upcoming', round: 3 },
  { id: 'm6', homeTeamId: 'liv', awayTeamId: 'ars', date: '2026-09-13', time: '16:30', stadium: 'Anfield', ticketPrice: 105.0, status: 'Upcoming', round: 3 }
];

export const STANDINGS: StandingEntry[] = [
  { position: 1, teamId: 'mci', played: 38, won: 28, drawn: 7, lost: 3, goalsFor: 96, goalsAgainst: 34, goalDifference: 62, points: 91 },
  { position: 2, teamId: 'ars', played: 38, won: 28, drawn: 5, lost: 5, goalsFor: 91, goalsAgainst: 29, goalDifference: 62, points: 89 },
  { position: 3, teamId: 'liv', played: 38, won: 24, drawn: 10, lost: 4, goalsFor: 86, goalsAgainst: 41, goalDifference: 45, points: 82 },
  { position: 4, teamId: 'avl', played: 38, won: 20, drawn: 8, lost: 10, goalsFor: 76, goalsAgainst: 61, goalDifference: 15, points: 68 },
  { position: 5, teamId: 'tot', played: 38, won: 20, drawn: 6, lost: 12, goalsFor: 74, goalsAgainst: 61, goalDifference: 13, points: 66 },
  { position: 6, teamId: 'che', played: 38, won: 18, drawn: 9, lost: 11, goalsFor: 77, goalsAgainst: 63, goalDifference: 14, points: 63 },
  { position: 7, teamId: 'mun', played: 38, won: 18, drawn: 6, lost: 14, goalsFor: 57, goalsAgainst: 58, goalDifference: -1, points: 60 },
  { position: 8, teamId: 'new', played: 38, won: 18, drawn: 6, lost: 14, goalsFor: 85, goalsAgainst: 62, goalDifference: 23, points: 60 }
];

export const TOP_SCORERS: PlayerStats[] = [
  { id: 'p1', name: 'Erling Haaland', teamId: 'mci', goals: 27, assists: 5, appearances: 31 },
  { id: 'p2', name: 'Cole Palmer', teamId: 'che', goals: 22, assists: 11, appearances: 34 },
  { id: 'p3', name: 'Alexander Isak', teamId: 'new', goals: 21, assists: 2, appearances: 30 },
  { id: 'p4', name: 'Phil Foden', teamId: 'mci', goals: 19, assists: 8, appearances: 35 },
  { id: 'p5', name: 'Dominic Solanke', teamId: 'bou', goals: 19, assists: 3, appearances: 38 },
  { id: 'p6', name: 'Ollie Watkins', teamId: 'avl', goals: 19, assists: 13, appearances: 37 },
  { id: 'p7', name: 'Mohamed Salah', teamId: 'liv', goals: 18, assists: 10, appearances: 32 },
  { id: 'p8', name: 'Bukayo Saka', teamId: 'ars', goals: 16, assists: 9, appearances: 35 }
];

export const TOP_ASSISTS: PlayerStats[] = [
  { id: 'p6', name: 'Ollie Watkins', teamId: 'avl', goals: 19, assists: 13, appearances: 37 },
  { id: 'p2', name: 'Cole Palmer', teamId: 'che', goals: 22, assists: 11, appearances: 34 },
  { id: 'p9', name: 'Kevin De Bruyne', teamId: 'mci', goals: 4, assists: 10, appearances: 18 },
  { id: 'p7', name: 'Mohamed Salah', teamId: 'liv', goals: 18, assists: 10, appearances: 32 },
  { id: 'p8', name: 'Bukayo Saka', teamId: 'ars', goals: 16, assists: 9, appearances: 35 }
];
