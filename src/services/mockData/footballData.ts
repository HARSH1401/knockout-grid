import { ITournament, IFixture, IStanding, ITeam, IPlayer, INewsArticle } from '../../types/sports';

export const FOOTBALL_TOURNAMENTS: ITournament[] = [
  {
    id: 'pl-2025',
    sport: 'football',
    name: 'Premier League',
    shortName: 'PL',
    logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'England',
    flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    season: '2024/2025',
    type: 'League',
    tier: 'Premier',
    teamsCount: 20,
    currentStage: 'Matchday 28',
    isFeatured: true,
    description: 'The most watched football league in the world, featuring 20 top-tier English clubs fighting for the title and European football.'
  },
  {
    id: 'ucl-2025',
    sport: 'football',
    name: 'UEFA Champions League',
    shortName: 'UCL',
    logo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'Europe',
    flag: '🇪🇺',
    season: '2024/2025',
    type: 'Cup',
    tier: 'International',
    teamsCount: 36,
    currentStage: 'Round of 16',
    isFeatured: true,
    description: 'Europe premier club football tournament featuring the single 36-team Swiss model league phase and knockout stages.'
  },
  {
    id: 'laliga-2025',
    sport: 'football',
    name: 'La Liga EA SPORTS',
    shortName: 'La Liga',
    logo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'Spain',
    flag: '🇪🇸',
    season: '2024/2025',
    type: 'League',
    tier: 'Premier',
    teamsCount: 20,
    currentStage: 'Matchday 27',
    isFeatured: true,
    description: 'Spains top flight featuring powerhouse clubs Real Madrid, FC Barcelona, Atletico Madrid and world-class technical football.'
  },
  {
    id: 'seriea-2025',
    sport: 'football',
    name: 'Serie A TIM',
    shortName: 'Serie A',
    logo: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'Italy',
    flag: '🇮🇹',
    season: '2024/2025',
    type: 'League',
    tier: 'Premier',
    teamsCount: 20,
    currentStage: 'Matchday 27',
    isFeatured: false,
    description: 'The pinnacle of Italian tactical football, Scudetto battles, and historic European powerhouses.'
  },
  {
    id: 'worldcup-2026',
    sport: 'football',
    name: 'FIFA World Cup 2026',
    shortName: 'World Cup',
    logo: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'USA / Canada / Mexico',
    flag: '🌎',
    season: '2026',
    type: 'Championship',
    tier: 'International',
    teamsCount: 48,
    currentStage: 'Qualifying Stage',
    isFeatured: true,
    description: 'The biggest global spectacle in sports history with 48 nations competing across North America.'
  }
];

export const FOOTBALL_FIXTURES: IFixture[] = [
  {
    id: 'f-fix-1',
    sport: 'football',
    tournamentId: 'pl-2025',
    tournamentName: 'Premier League',
    tournamentLogo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'Matchday 28',
    date: 'Today',
    time: '78\' LIVE',
    status: 'LIVE',
    liveStatusText: '2nd Half 78\'',
    venue: 'Emirates Stadium',
    city: 'London',
    homeTeam: {
      id: 'arsenal',
      name: 'Arsenal FC',
      logo: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'ARS',
      record: '18-6-3',
      odds: '2.10'
    },
    awayTeam: {
      id: 'mancity',
      name: 'Manchester City',
      logo: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'MCI',
      record: '19-5-3',
      odds: '2.45'
    },
    score: {
      home: 2,
      away: 1
    },
    keyEvents: [
      { minute: '19\'', team: 'home', type: 'goal', player: 'Bukayo Saka', description: 'Curled left-footed strike into the top corner after Odegaard pass' },
      { minute: '41\'', team: 'away', type: 'goal', player: 'Erling Haaland', description: 'Header from De Bruyne pinpoint cross' },
      { minute: '67\'', team: 'home', type: 'goal', player: 'Kai Havertz', description: 'Poachers tap-in from rebound off Ederson' }
    ]
  },
  {
    id: 'f-fix-2',
    sport: 'football',
    tournamentId: 'laliga-2025',
    tournamentName: 'La Liga EA SPORTS',
    tournamentLogo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'El Clásico - Matchday 27',
    date: 'Tomorrow',
    time: '20:00 GMT',
    status: 'UPCOMING',
    venue: 'Santiago Bernabéu',
    city: 'Madrid',
    homeTeam: {
      id: 'realmadrid',
      name: 'Real Madrid',
      logo: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'RMA',
      record: '20-4-2',
      odds: '1.95'
    },
    awayTeam: {
      id: 'barcelona',
      name: 'FC Barcelona',
      logo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'BAR',
      record: '20-2-4',
      odds: '3.10'
    },
    score: {
      home: '-',
      away: '-'
    }
  },
  {
    id: 'f-fix-3',
    sport: 'football',
    tournamentId: 'ucl-2025',
    tournamentName: 'UEFA Champions League',
    tournamentLogo: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'Round of 16 - 2nd Leg',
    date: 'Wed, 27 Aug',
    time: '20:00 GMT',
    status: 'UPCOMING',
    venue: 'Anfield',
    city: 'Liverpool',
    homeTeam: {
      id: 'liverpool',
      name: 'Liverpool FC',
      logo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'LIV',
      record: 'Agg (2-1)',
      odds: '1.80'
    },
    awayTeam: {
      id: 'inter',
      name: 'Inter Milan',
      logo: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'INT',
      record: 'Agg (1-2)',
      odds: '3.90'
    },
    score: {
      home: '-',
      away: '-'
    }
  },
  {
    id: 'f-fix-4',
    sport: 'football',
    tournamentId: 'pl-2025',
    tournamentName: 'Premier League',
    tournamentLogo: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'Matchday 27',
    date: '23 Aug 2026',
    time: 'Full Time',
    status: 'FINISHED',
    venue: 'Stamford Bridge',
    city: 'London',
    homeTeam: {
      id: 'chelsea',
      name: 'Chelsea FC',
      logo: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'CHE'
    },
    awayTeam: {
      id: 'astonvilla',
      name: 'Aston Villa',
      logo: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'AVL'
    },
    score: {
      home: 3,
      away: 1
    },
    keyEvents: [
      { minute: '12\'', team: 'home', type: 'goal', player: 'Cole Palmer', description: 'Penalty kick scored into bottom right' },
      { minute: '34\'', team: 'away', type: 'goal', player: 'Ollie Watkins', description: 'Counter-attack finish' },
      { minute: '58\'', team: 'home', type: 'goal', player: 'Nicolas Jackson', description: 'Header from corner' },
      { minute: '84\'', team: 'home', type: 'goal', player: 'Cole Palmer', description: 'Sensational 25-yard chip' }
    ]
  }
];

export const FOOTBALL_STANDINGS: IStanding[] = [
  { rank: 1, sport: 'football', tournamentId: 'pl-2025', teamId: 'liverpool', teamName: 'Liverpool FC', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/364.png', played: 28, won: 20, drawn: 7, lost: 1, points: 67, form: ['W', 'W', 'W', 'D', 'W'], goalsFor: 67, goalsAgainst: 24, goalDiff: 43 },
  { rank: 2, sport: 'football', tournamentId: 'pl-2025', teamId: 'arsenal', teamName: 'Arsenal FC', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/359.png', played: 28, won: 16, drawn: 9, lost: 3, points: 57, form: ['W', 'W', 'D', 'W', 'W'], goalsFor: 53, goalsAgainst: 23, goalDiff: 30 },
  { rank: 3, sport: 'football', tournamentId: 'pl-2025', teamId: 'nottingham', teamName: 'Nottingham Forest', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/393.png', played: 28, won: 14, drawn: 6, lost: 8, points: 48, form: ['W', 'D', 'W', 'L', 'W'], goalsFor: 42, goalsAgainst: 33, goalDiff: 9 },
  { rank: 4, sport: 'football', tournamentId: 'pl-2025', teamId: 'mancity', teamName: 'Manchester City', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/382.png', played: 28, won: 14, drawn: 5, lost: 9, points: 47, form: ['W', 'L', 'W', 'W', 'D'], goalsFor: 53, goalsAgainst: 37, goalDiff: 16 },
  { rank: 5, sport: 'football', tournamentId: 'pl-2025', teamId: 'chelsea', teamName: 'Chelsea FC', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/363.png', played: 28, won: 13, drawn: 8, lost: 7, points: 47, form: ['W', 'W', 'L', 'W', 'D'], goalsFor: 51, goalsAgainst: 36, goalDiff: 15 },
  { rank: 6, sport: 'football', tournamentId: 'pl-2025', teamId: 'newcastle', teamName: 'Newcastle United', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/361.png', played: 28, won: 13, drawn: 5, lost: 10, points: 44, form: ['L', 'W', 'W', 'L', 'W'], goalsFor: 44, goalsAgainst: 38, goalDiff: 6 },
  { rank: 7, sport: 'football', tournamentId: 'pl-2025', teamId: 'brighton', teamName: 'Brighton & Hove Albion', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/331.png', played: 28, won: 11, drawn: 10, lost: 7, points: 43, form: ['D', 'W', 'L', 'W', 'D'], goalsFor: 44, goalsAgainst: 40, goalDiff: 4 },
  { rank: 8, sport: 'football', tournamentId: 'pl-2025', teamId: 'astonvilla', teamName: 'Aston Villa', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/362.png', played: 28, won: 12, drawn: 6, lost: 10, points: 42, form: ['L', 'W', 'W', 'D', 'L'], goalsFor: 41, goalsAgainst: 43, goalDiff: -2 },
  { rank: 9, sport: 'football', tournamentId: 'pl-2025', teamId: 'tottenham', teamName: 'Tottenham Hotspur', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/367.png', played: 28, won: 11, drawn: 4, lost: 13, points: 37, form: ['W', 'L', 'L', 'W', 'L'], goalsFor: 54, goalsAgainst: 42, goalDiff: 12 },
  { rank: 10, sport: 'football', tournamentId: 'pl-2025', teamId: 'manunited', teamName: 'Manchester United', teamLogo: 'https://a.espncdn.com/i/teamlogos/soccer/500/360.png', played: 28, won: 9, drawn: 6, lost: 13, points: 33, form: ['L', 'D', 'L', 'W', 'D'], goalsFor: 33, goalsAgainst: 39, goalDiff: -6 }
];

export const FOOTBALL_PLAYERS: IPlayer[] = [
  {
    id: 'f-p-1',
    sport: 'football',
    teamId: 'mancity',
    teamName: 'Manchester City',
    name: 'Erling Haaland',
    nickname: 'The Terminator',
    number: 9,
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'Striker / Center Forward',
    nationality: 'Norway',
    flag: '🇳🇴',
    age: 24,
    height: '194 cm',
    weight: '88 kg',
    stats: {
      'Goals (Season)': 23,
      'Assists': 4,
      'Expected Goals (xG)': '21.4',
      'Shots on Target': 68,
      'Conversion Rate': '28.5%',
      'Minutes per Goal': '96 min',
      'Hat-tricks': 2
    },
    bio: 'Widely regarded as one of the most lethal pure goalscorers of modern football, Haaland blends superhuman sprint speeds with clinical penalty-box finishing.',
    careerHighlights: [
      'Premier League Golden Boot (2022/23, 2023/24)',
      'UEFA Champions League Winner (2023)',
      'UEFA Men Player of the Year (2023)',
      'All-Time Premier League Single-Season Goal Record (36 goals)'
    ],
    recentForm: '🔥 6 goals in last 5 matches'
  },
  {
    id: 'f-p-2',
    sport: 'football',
    teamId: 'arsenal',
    teamName: 'Arsenal FC',
    name: 'Bukayo Saka',
    nickname: 'Starboy',
    number: 7,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'Right Winger',
    nationality: 'England',
    flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    age: 23,
    height: '178 cm',
    weight: '73 kg',
    stats: {
      'Goals (Season)': 12,
      'Assists': 14,
      'Key Passes': 62,
      'Dribbles Succeeded': '64%',
      'Chances Created': 76,
      'Cross Accuracy': '39%'
    },
    bio: 'Arsenals talismanic homegrown winger, renowned for his balance, 1v1 isolation dominance, and unmatched football IQ in key moments.',
    careerHighlights: [
      'England Men Player of the Year (2022, 2023)',
      'PFA Young Player of the Year (2023)',
      'Arsenal Player of the Season (2021, 2022)'
    ],
    recentForm: '⚡ 4 assists and 2 goals in last 3 games'
  },
  {
    id: 'f-p-3',
    sport: 'football',
    teamId: 'realmadrid',
    teamName: 'Real Madrid',
    name: 'Jude Bellingham',
    nickname: 'Belligol',
    number: 5,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'Attacking Midfielder',
    nationality: 'England',
    flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    age: 21,
    height: '186 cm',
    weight: '77 kg',
    stats: {
      'Goals (Season)': 15,
      'Assists': 9,
      'Duels Won': '68%',
      'Tackles/Game': 2.4,
      'Pass Completion': '89.2%',
      'Distance Run/Game': '11.8 km'
    },
    bio: 'A generational box-to-box midfielder with Zidane-esque composure, clutch late goalscoring instincts, and ferocious defensive work-rate.',
    careerHighlights: [
      'UEFA Champions League Winner (2024)',
      'La Liga Player of the Season (2023/24)',
      'Golden Boy Award Winner (2023)',
      'Kopa Trophy Winner (2023)'
    ],
    recentForm: '🎯 Man of the Match in last 3 Champions League ties'
  },
  {
    id: 'f-p-4',
    sport: 'football',
    teamId: 'realmadrid',
    teamName: 'Real Madrid',
    name: 'Kylian Mbappé',
    nickname: 'Donatello',
    number: 9,
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'Forward / Winger',
    nationality: 'France',
    flag: '🇫🇷',
    age: 25,
    height: '178 cm',
    weight: '75 kg',
    stats: {
      'Goals (Season)': 19,
      'Assists': 7,
      'Top Sprint Speed': '36.5 km/h',
      'Shots Inside Box': 71,
      'Dribbles Completed': 84
    },
    bio: 'Electrifying French superstar possessing game-breaking explosive pace, surgical finishing, and World Cup final hat-trick pedigree.',
    careerHighlights: [
      'FIFA World Cup Champion (2018)',
      'FIFA World Cup Golden Boot (2022)',
      '6x Ligue 1 Top Scorer',
      'All-Time PSG Top Goalscorer (256 goals)'
    ]
  }
];

export const FOOTBALL_TEAMS: ITeam[] = [
  {
    id: 'arsenal',
    sport: 'football',
    name: 'Arsenal FC',
    shortName: 'Arsenal',
    logo: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=120&h=120&q=80',
    city: 'London',
    country: 'England',
    stadium: 'Emirates Stadium (60,704)',
    founded: 1886,
    manager: 'Mikel Arteta',
    championships: 13,
    roster: [FOOTBALL_PLAYERS[1]]
  },
  {
    id: 'mancity',
    sport: 'football',
    name: 'Manchester City',
    shortName: 'Man City',
    logo: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=120&h=120&q=80',
    city: 'Manchester',
    country: 'England',
    stadium: 'Etihad Stadium (53,400)',
    founded: 1894,
    manager: 'Pep Guardiola',
    championships: 10,
    roster: [FOOTBALL_PLAYERS[0]]
  },
  {
    id: 'realmadrid',
    sport: 'football',
    name: 'Real Madrid CF',
    shortName: 'Real Madrid',
    logo: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=120&h=120&q=80',
    city: 'Madrid',
    country: 'Spain',
    stadium: 'Santiago Bernabéu (84,000)',
    founded: 1902,
    manager: 'Carlo Ancelotti',
    championships: 36,
    roster: [FOOTBALL_PLAYERS[2], FOOTBALL_PLAYERS[3]]
  }
];

export const FOOTBALL_NEWS: INewsArticle[] = [
  {
    id: 'f-news-1',
    sport: 'football',
    title: 'Title Race Boiling: Arsenal Edges Man City in Dramatic Emirates Encounter',
    summary: 'A 78th minute breakthrough keeps the Gunners neck-and-neck with Liverpool as the Premier League title race heats up.',
    content: 'In one of the most tactically intense showdowns of the season, Mikel Artetas Arsenal maintained their relentless home momentum against Pep Guardiolas defending champions. Bukayo Sakas opening stunner set the tempo before Haaland restored parity. It was Kai Havertz who sealed the decisive goal in front of 60,000 roaring fans.',
    author: 'David Ornstein',
    authorRole: 'Chief Football Correspondent',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80',
    publishedAt: '25 mins ago',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
    tags: ['Premier League', 'Arsenal', 'Man City', 'Title Race'],
    isBreaking: true,
    relatedTournament: 'pl-2025'
  },
  {
    id: 'f-news-2',
    sport: 'football',
    title: 'Champions League Quarter-Final Draw: Blockbuster Ties Confirmed',
    summary: 'European giants collide as Real Madrid is drawn against Bayern Munich, with Liverpool facing Paris Saint-Germain.',
    content: 'The UEFA Champions League draw in Nyon has set up a mouthwatering roadmap to the final in Munich. Fans across the globe will witness historic rivalries renewed in April.',
    author: 'Guillem Balague',
    authorRole: 'European Football Analyst',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    publishedAt: '3 hours ago',
    readTime: '3 min read',
    imageUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80',
    tags: ['UCL', 'Champions League', 'Real Madrid', 'Liverpool']
  }
];
