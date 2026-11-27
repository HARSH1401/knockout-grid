import { ITournament, IFixture, IStanding, ITeam, IPlayer, INewsArticle } from '../../types/sports';

export const BASKETBALL_TOURNAMENTS: ITournament[] = [
  {
    id: 'nba-2025',
    sport: 'basketball',
    name: 'National Basketball Association (NBA)',
    shortName: 'NBA',
    logo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'USA / Canada',
    flag: '🇺🇸',
    season: '2024-2025',
    type: 'League',
    tier: 'Premier',
    teamsCount: 30,
    currentStage: 'Regular Season',
    isFeatured: true,
    description: 'The premier professional basketball league in the world, showcasing elite athletic power, high-octane 3-point shooting, and championship pedigree.'
  },
  {
    id: 'euroleague-2025',
    sport: 'basketball',
    name: 'Turkish Airlines EuroLeague',
    shortName: 'EuroLeague',
    logo: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'Europe',
    flag: '🇪🇺',
    season: '2024-2025',
    type: 'League',
    tier: 'International',
    teamsCount: 18,
    currentStage: 'Round 29',
    isFeatured: true,
    description: 'The highest tier and most prestigious professional club basketball competition in Europe, featuring intense tactical half-court execution.'
  },
  {
    id: 'fiba-2025',
    sport: 'basketball',
    name: 'FIBA World Cup Qualifiers',
    shortName: 'FIBA',
    logo: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'International',
    flag: '🌐',
    season: '2025',
    type: 'Championship',
    tier: 'International',
    teamsCount: 32,
    currentStage: 'Group Stage',
    isFeatured: false,
    description: 'Global national teams battling for continental dominance and international world championship glory.'
  }
];

export const BASKETBALL_FIXTURES: IFixture[] = [
  {
    id: 'b-fix-1',
    sport: 'basketball',
    tournamentId: 'nba-2025',
    tournamentName: 'NBA Regular Season',
    tournamentLogo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'Rivalry Week',
    date: 'Today',
    time: 'Q4 3:12 LIVE',
    status: 'LIVE',
    liveStatusText: '4th Quarter 3:12',
    venue: 'TD Garden',
    city: 'Boston',
    homeTeam: {
      id: 'celtics',
      name: 'Boston Celtics',
      logo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'BOS',
      record: '45-12',
      odds: '1.65'
    },
    awayTeam: {
      id: 'lakers',
      name: 'Los Angeles Lakers',
      logo: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'LAL',
      record: '34-21',
      odds: '2.30'
    },
    score: {
      home: 108,
      away: 104,
      quarters: { q1: '28-26', q2: '31-29', q3: '27-28', q4: '22-21' }
    },
    keyEvents: [
      { minute: 'Q4 4:10', team: 'home', type: 'basket', player: 'Jayson Tatum', description: 'Stepback 28-foot three-pointer over Anthony Davis' },
      { minute: 'Q4 3:45', team: 'away', type: 'basket', player: 'LeBron James', description: 'Driving left-handed powerhouse dunk plus the foul' },
      { minute: 'Q4 3:12', team: 'home', type: 'basket', player: 'Jaylen Brown', description: 'Fastbreak baseline reverse layup' }
    ]
  },
  {
    id: 'b-fix-2',
    sport: 'basketball',
    tournamentId: 'nba-2025',
    tournamentName: 'NBA Regular Season',
    tournamentLogo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'Western Conference Clash',
    date: 'Tomorrow',
    time: '22:30 EST',
    status: 'UPCOMING',
    venue: 'Ball Arena',
    city: 'Denver',
    homeTeam: {
      id: 'nuggets',
      name: 'Denver Nuggets',
      logo: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'DEN',
      record: '40-18',
      odds: '1.80'
    },
    awayTeam: {
      id: 'warriors',
      name: 'Golden State Warriors',
      logo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'GSW',
      record: '36-22',
      odds: '2.05'
    },
    score: {
      home: '-',
      away: '-'
    }
  },
  {
    id: 'b-fix-3',
    sport: 'basketball',
    tournamentId: 'nba-2025',
    tournamentName: 'NBA Regular Season',
    tournamentLogo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'Regular Season',
    date: '23 Aug 2026',
    time: 'Final',
    status: 'FINISHED',
    venue: 'Paycom Center',
    city: 'Oklahoma City',
    homeTeam: {
      id: 'thunder',
      name: 'Oklahoma City Thunder',
      logo: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'OKC'
    },
    awayTeam: {
      id: 'mavericks',
      name: 'Dallas Mavericks',
      logo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'DAL'
    },
    score: {
      home: 119,
      away: 112,
      quarters: { q1: '32-28', q2: '29-30', q3: '30-24', q4: '28-30' }
    },
    keyEvents: [
      { minute: 'Q4 0:45', team: 'home', type: 'basket', player: 'Shai Gilgeous-Alexander', description: 'Midrange pull-up jumper to ice the game' },
      { minute: 'Q4 1:20', team: 'away', type: 'basket', player: 'Luka Dončić', description: 'Deep 30ft stepback three-pointer' }
    ]
  }
];

export const BASKETBALL_STANDINGS: IStanding[] = [
  // Eastern Conference
  { rank: 1, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'cavaliers', teamName: 'Cleveland Cavaliers', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/cle.png', played: 58, won: 48, lost: 10, points: 96, conference: 'East', form: ['W', 'W', 'W', 'W', 'L'] },
  { rank: 2, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'celtics', teamName: 'Boston Celtics', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/bos.png', played: 59, won: 43, lost: 16, points: 86, conference: 'East', form: ['W', 'W', 'L', 'W', 'W'] },
  { rank: 3, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'knicks', teamName: 'New York Knicks', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/ny.png', played: 57, won: 37, lost: 20, points: 74, conference: 'East', form: ['W', 'L', 'W', 'W', 'W'] },
  { rank: 4, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'pacers', teamName: 'Indiana Pacers', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/ind.png', played: 57, won: 33, lost: 24, points: 66, conference: 'East', form: ['L', 'W', 'W', 'L', 'W'] },
  { rank: 5, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'bucks', teamName: 'Milwaukee Bucks', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/mil.png', played: 57, won: 32, lost: 25, points: 64, conference: 'East', form: ['W', 'W', 'L', 'W', 'L'] },
  { rank: 6, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'pistons', teamName: 'Detroit Pistons', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/det.png', played: 58, won: 29, lost: 29, points: 58, conference: 'East', form: ['W', 'L', 'L', 'W', 'W'] },
  
  // Western Conference
  { rank: 1, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'thunder', teamName: 'Oklahoma City Thunder', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/okc.png', played: 58, won: 47, lost: 11, points: 94, conference: 'West', form: ['W', 'W', 'W', 'W', 'W'] },
  { rank: 2, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'nuggets', teamName: 'Denver Nuggets', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/den.png', played: 58, won: 38, lost: 20, points: 76, conference: 'West', form: ['W', 'W', 'L', 'W', 'W'] },
  { rank: 3, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'rockets', teamName: 'Houston Rockets', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/hou.png', played: 58, won: 37, lost: 21, points: 74, conference: 'West', form: ['W', 'L', 'W', 'W', 'L'] },
  { rank: 4, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'lakers', teamName: 'Los Angeles Lakers', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/lal.png', played: 57, won: 35, lost: 22, points: 70, conference: 'West', form: ['W', 'W', 'W', 'L', 'W'] },
  { rank: 5, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'timberwolves', teamName: 'Minnesota Timberwolves', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/min.png', played: 58, won: 33, lost: 25, points: 66, conference: 'West', form: ['L', 'W', 'W', 'L', 'W'] },
  { rank: 6, sport: 'basketball', tournamentId: 'nba-2025', teamId: 'warriors', teamName: 'Golden State Warriors', teamLogo: 'https://a.espncdn.com/i/teamlogos/nba/500/gs.png', played: 58, won: 32, lost: 26, points: 64, conference: 'West', form: ['W', 'W', 'L', 'W', 'L'] }
];

export const BASKETBALL_PLAYERS: IPlayer[] = [
  {
    id: 'b-p-1',
    sport: 'basketball',
    teamId: 'nuggets',
    teamName: 'Denver Nuggets',
    name: 'Nikola Jokić',
    nickname: 'The Joker',
    number: 15,
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'Center / Point Center',
    nationality: 'Serbia',
    flag: '🇷🇸',
    age: 30,
    height: '211 cm (6ft 11in)',
    weight: '129 kg',
    stats: {
      'Points (PPG)': '29.7',
      'Rebounds (RPG)': '13.2',
      'Assists (APG)': '10.8',
      'Field Goal %': '58.4%',
      '3-Point %': '44.1%',
      'Triple-Doubles': 22,
      'PER (Efficiency)': '32.6'
    },
    bio: 'A 3-time NBA MVP and Finals MVP whose visionary court vision, Sombor Shuffle, and effortless triple-doubles have redefined the center position.',
    careerHighlights: [
      'NBA Champion & Finals MVP (2023)',
      '3x NBA Most Valuable Player (2021, 2022, 2024)',
      '6x NBA All-Star First Team',
      'Olympic Bronze Medalist (2024)'
    ],
    recentForm: '👑 Averaging 32/14/12 triple-double in last 7 games'
  },
  {
    id: 'b-p-2',
    sport: 'basketball',
    teamId: 'celtics',
    teamName: 'Boston Celtics',
    name: 'Jayson Tatum',
    nickname: 'JT / Deuce Dad',
    number: 0,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'Forward',
    nationality: 'USA',
    flag: '🇺🇸',
    age: 26,
    height: '203 cm (6ft 8in)',
    weight: '95 kg',
    stats: {
      'Points (PPG)': '28.4',
      'Rebounds (RPG)': '8.6',
      'Assists (APG)': '5.9',
      'True Shooting %': '61.2%',
      'Plus/Minus': '+9.4',
      'Clutch Points': 142
    },
    bio: 'Reigning NBA Champion wing known for his lethal perimeter shot creation, elite two-way lockdown defense, and championship leadership.',
    careerHighlights: [
      'NBA Champion (2024)',
      '3x All-NBA First Team (2022, 2023, 2024)',
      '2x Olympic Gold Medalist (2020, 2024)'
    ]
  },
  {
    id: 'b-p-3',
    sport: 'basketball',
    teamId: 'warriors',
    teamName: 'Golden State Warriors',
    name: 'Stephen Curry',
    nickname: 'Chef Curry',
    number: 30,
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'Point Guard',
    nationality: 'USA',
    flag: '🇺🇸',
    age: 36,
    height: '188 cm (6ft 2in)',
    weight: '84 kg',
    stats: {
      'Points (PPG)': '26.8',
      '3-Pointers Made': 248,
      '3-Point %': '42.8%',
      'Free Throw %': '92.6%',
      'Off-Ball Gravity': '99th %'
    },
    bio: 'The greatest shooter in basketball history, single-handedly revolutionizing modern offensive spacing with limitless range.',
    careerHighlights: [
      '4x NBA Champion (2015, 2017, 2018, 2022)',
      '2x NBA MVP (2015, 2016 - Only Unanimous MVP)',
      'NBA Finals MVP (2022)',
      'All-Time NBA 3-Point Leader (3,700+ 3PM)'
    ]
  }
];

export const BASKETBALL_TEAMS: ITeam[] = [
  {
    id: 'celtics',
    sport: 'basketball',
    name: 'Boston Celtics',
    shortName: 'Celtics',
    logo: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=120&h=120&q=80',
    city: 'Boston, MA',
    country: 'USA',
    stadium: 'TD Garden (19,156)',
    founded: 1946,
    manager: 'Joe Mazzulla',
    championships: 18,
    roster: [BASKETBALL_PLAYERS[1]]
  },
  {
    id: 'nuggets',
    sport: 'basketball',
    name: 'Denver Nuggets',
    shortName: 'Nuggets',
    logo: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=120&h=120&q=80',
    city: 'Denver, CO',
    country: 'USA',
    stadium: 'Ball Arena (19,520)',
    founded: 1967,
    manager: 'Michael Malone',
    championships: 1,
    roster: [BASKETBALL_PLAYERS[0]]
  }
];

export const BASKETBALL_NEWS: INewsArticle[] = [
  {
    id: 'b-news-1',
    sport: 'basketball',
    title: 'MVP Race Snapshot: Jokić Leads Triple-Double Masterclass Ahead of Shai and Giannis',
    summary: 'The Serbian maestro is averaging a 30-point triple double with historically efficient shooting splits.',
    content: 'Nikola Jokić continues to bend basketball physics to his will. Through 58 games, the Nuggets center is posting numbers never before seen in NBA annals. His unselfish passing and mastery of offensive angles have Denver positioned firmly for another deep playoff surge.',
    author: 'Zach Lowe',
    authorRole: 'Senior NBA Analyst',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    publishedAt: '1 hour ago',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80',
    tags: ['NBA', 'Nikola Jokic', 'MVP Race', 'Denver Nuggets'],
    isBreaking: true
  }
];
