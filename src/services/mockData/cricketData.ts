import { ITournament, IFixture, IStanding, ITeam, IPlayer, INewsArticle } from '../../types/sports';

export const CRICKET_TOURNAMENTS: ITournament[] = [
  {
    id: 'ipl-2025',
    sport: 'cricket',
    name: 'TATA Indian Premier League (IPL)',
    shortName: 'IPL',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'India',
    flag: '🇮🇳',
    season: '2025',
    type: 'League',
    tier: 'Premier',
    teamsCount: 10,
    currentStage: 'League Stage',
    isFeatured: true,
    description: 'The worlds richest and most competitive franchise T20 cricket tournament featuring explosive batting and world-class bowling.'
  },
  {
    id: 't20-wc-2026',
    sport: 'cricket',
    name: 'ICC Men\'s T20 World Cup',
    shortName: 'T20 World Cup',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'International',
    flag: '🌐',
    season: '2026',
    type: 'Championship',
    tier: 'International',
    teamsCount: 20,
    currentStage: 'Super 8s',
    isFeatured: true,
    description: 'Twenty nations fighting for the ultimate crown in 20-over international cricket.'
  },
  {
    id: 'ashes-2025',
    sport: 'cricket',
    name: 'The Ashes Test Series',
    shortName: 'The Ashes',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'England / Australia',
    flag: '🏏',
    season: '2025/2026',
    type: 'Championship',
    tier: 'Premier',
    teamsCount: 2,
    currentStage: '5-Test Series',
    isFeatured: false,
    description: 'The oldest, fiercest traditional Test cricket rivalry dating back to 1882.'
  }
];

export const CRICKET_FIXTURES: IFixture[] = [
  {
    id: 'c-fix-1',
    sport: 'cricket',
    tournamentId: 'ipl-2025',
    tournamentName: 'Indian Premier League',
    tournamentLogo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'El Clásico of IPL — Match 32',
    date: 'Today',
    time: '18.2 OVERS LIVE',
    status: 'LIVE',
    liveStatusText: '2nd Innings — 18.2 Ov (Target: 194)',
    venue: 'Wankhede Stadium',
    city: 'Mumbai',
    homeTeam: {
      id: 'csk',
      name: 'Chennai Super Kings',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'CSK',
      record: '7-3',
      odds: '1.75'
    },
    awayTeam: {
      id: 'mi',
      name: 'Mumbai Indians',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'MI',
      record: '6-4',
      odds: '2.10'
    },
    score: {
      overs: {
        homeOvers: '20.0 Ov (193/6)',
        awayOvers: '18.2 Ov (181/4)',
        homeWickets: 6,
        awayWickets: 4,
        target: 194,
        rrr: '6.50 RPO (13 needed in 10 balls)'
      }
    },
    keyEvents: [
      { minute: '17.4 Ov', team: 'away', type: 'basket', player: 'Rohit Sharma', description: 'Massive 98-meter pull shot into the top tier for SIX' },
      { minute: '16.1 Ov', team: 'home', type: 'wicket', player: 'Matheesha Pathirana', description: 'Toe-crushing 149 km/h yorker uproots middle stump' },
      { minute: '14.3 Ov', team: 'away', type: 'basket', player: 'Suryakumar Yadav', description: 'Trademark 360-degree scoop over fine leg for SIX' }
    ]
  },
  {
    id: 'c-fix-2',
    sport: 'cricket',
    tournamentId: 't20-wc-2026',
    tournamentName: 'ICC T20 World Cup',
    tournamentLogo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'Super 8s — Group 1',
    date: 'Tomorrow',
    time: '14:30 GMT',
    status: 'UPCOMING',
    venue: 'Melbourne Cricket Ground (MCG)',
    city: 'Melbourne',
    homeTeam: {
      id: 'india',
      name: 'India',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'IND',
      odds: '1.60'
    },
    awayTeam: {
      id: 'australia',
      name: 'Australia',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=80&h=80&q=80',
      code: 'AUS',
      odds: '2.35'
    },
    score: {}
  }
];

export const CRICKET_STANDINGS: IStanding[] = [
  { rank: 1, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'kkr', teamName: 'Kolkata Knight Riders', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/335971.png', played: 14, won: 9, lost: 3, points: 20, nrr: 1.428, isChampion: true, form: ['W', 'W', 'W', 'W', 'W'] },
  { rank: 2, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'srh', teamName: 'Sunrisers Hyderabad', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/628333.png', played: 14, won: 8, lost: 5, points: 17, nrr: 0.414, form: ['W', 'W', 'L', 'W', 'W'] },
  { rank: 3, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'rr', teamName: 'Rajasthan Royals', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/335974.png', played: 14, won: 8, lost: 5, points: 17, nrr: 0.273, form: ['L', 'L', 'L', 'L', 'W'] },
  { rank: 4, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'rcb', teamName: 'Royal Challengers Bengaluru', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/335970.png', played: 14, won: 7, lost: 7, points: 14, nrr: 0.459, form: ['W', 'W', 'W', 'W', 'W'] },
  { rank: 5, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'csk', teamName: 'Chennai Super Kings', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/335973.png', played: 14, won: 7, lost: 7, points: 14, nrr: 0.392, form: ['L', 'W', 'L', 'W', 'L'] },
  { rank: 6, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'dc', teamName: 'Delhi Capitals', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/335975.png', played: 14, won: 7, lost: 7, points: 14, nrr: -0.377, form: ['W', 'L', 'W', 'W', 'L'] },
  { rank: 7, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'lsg', teamName: 'Lucknow Super Giants', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/1298768.png', played: 14, won: 7, lost: 7, points: 14, nrr: -0.667, form: ['W', 'L', 'L', 'L', 'W'] },
  { rank: 8, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'gt', teamName: 'Gujarat Titans', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/1298769.png', played: 14, won: 5, lost: 7, points: 12, nrr: -1.063, form: ['W', 'L', 'L', 'W', 'L'] },
  { rank: 9, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'pbks', teamName: 'Punjab Kings', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/335972.png', played: 14, won: 5, lost: 9, points: 10, nrr: -0.353, form: ['L', 'W', 'L', 'L', 'W'] },
  { rank: 10, sport: 'cricket', tournamentId: 'ipl-2025', teamId: 'mi', teamName: 'Mumbai Indians', teamLogo: 'https://a.espncdn.com/i/teamlogos/cricket/500/335977.png', played: 14, won: 4, lost: 10, points: 8, nrr: -0.318, form: ['L', 'L', 'L', 'W', 'L'] }
];

export const CRICKET_PLAYERS: IPlayer[] = [
  {
    id: 'c-p-1',
    sport: 'cricket',
    teamId: 'india',
    teamName: 'India / Royal Challengers Bengaluru',
    name: 'Virat Kohli',
    nickname: 'King Kohli / Chase Master',
    number: 18,
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'Top-Order Batter',
    nationality: 'India',
    flag: '🇮🇳',
    age: 36,
    height: '175 cm',
    weight: '70 kg',
    stats: {
      'International Runs': '26,900+',
      'Batting Average (ODI)': '58.18',
      'T20 Strike Rate': '138.4',
      'International 100s': 80,
      'International 50s': 140,
      'IPL All-Time Runs': '8,000+'
    },
    bio: 'Widely regarded as the premier master of white-ball run chases in cricket history, holding the record for the most ODI centuries (50) and Orange Caps in IPL.',
    careerHighlights: [
      'ICC Men\'s ODI Cricketer of the Decade (2011–2020)',
      'ICC T20 World Cup Champion (2024)',
      'ICC ODI World Cup Champion (2011)',
      'Player of the Tournament (2014 & 2016 T20 World Cups, 2023 ODI World Cup)'
    ],
    recentForm: '🔥 Match-winning 76 in T20 World Cup Final'
  },
  {
    id: 'c-p-2',
    sport: 'cricket',
    teamId: 'india',
    teamName: 'India / Mumbai Indians',
    name: 'Jasprit Bumrah',
    nickname: 'Boom Boom Bumrah',
    number: 93,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'Right-Arm Fast Bowler',
    nationality: 'India',
    flag: '🇮🇳',
    age: 31,
    height: '178 cm',
    weight: '72 kg',
    stats: {
      'Bowling Economy (T20)': '4.17',
      'Bowling Average': '17.8',
      'International Wickets': '420+',
      'Top Bowling Speed': '153.2 km/h',
      'Dot Ball %': '62.4%'
    },
    bio: 'Generational pace bowler whose hyper-accurate yorkers, deceptive slower balls, and hyperextended release make him virtually unhittable at the death.',
    careerHighlights: [
      'ICC T20 World Cup Player of the Tournament (2024)',
      'No.1 Ranked Test & T20 Bowler in World Cricket',
      '5x IPL Champion with Mumbai Indians'
    ]
  }
];

export const CRICKET_TEAMS: ITeam[] = [
  {
    id: 'india',
    sport: 'cricket',
    name: 'India National Cricket Team',
    shortName: 'India',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=120&h=120&q=80',
    city: 'Mumbai',
    country: 'India',
    stadium: 'Wankhede Stadium / Narendra Modi Stadium (132,000)',
    founded: 1932,
    manager: 'Gautam Gambhir',
    championships: 6,
    roster: [CRICKET_PLAYERS[0], CRICKET_PLAYERS[1]]
  }
];

export const CRICKET_NEWS: INewsArticle[] = [
  {
    id: 'c-news-1',
    sport: 'cricket',
    title: 'Wankhede Thriller: 13 Needed Off 10 Balls in Heart-Stopping MI vs CSK Climax',
    summary: 'Rohit Sharma and MS Dhoni trade fireworks under the Mumbai night sky in front of a capacity crowd.',
    content: 'The IPL has delivered another classic at Wankhede. With Matheesha Pathiranas toe-crushing yorkers testing the Mumbai middle order, the match hangs on a razor edge with tens of millions watching globally.',
    author: 'Harsha Bhogle',
    authorRole: 'Voice of Cricket',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80',
    publishedAt: '15 mins ago',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
    tags: ['IPL 2025', 'CSK', 'Mumbai Indians', 'Rohit Sharma'],
    isBreaking: true
  }
];
