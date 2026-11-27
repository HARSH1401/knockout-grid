import { ITournament, IFixture, IStanding, ITeam, IPlayer, INewsArticle } from '../../types/sports';

export const F1_CONSTRUCTOR_COLORS: Record<string, string> = {
  mercedes: '#27F4D2',
  ferrari: '#E8002D',
  mclaren: '#FF8000',
  red_bull: '#3671C6',
  redbull: '#3671C6',
  rb: '#6692FF',
  racing_bulls: '#6692FF',
  alpine: '#0093CC',
  haas: '#B6BABD',
  audi: '#C4001A',
  sauber: '#52E252',
  williams: '#64C4FF',
  aston_martin: '#229971',
  astonmartin: '#229971',
  cadillac: '#D4AF37'
};

export const F1_TOURNAMENTS: ITournament[] = [
  {
    id: 'f1-2026',
    sport: 'formula1',
    name: 'FIA Formula One World Championship',
    shortName: 'F1 Season',
    logo: 'https://media.formula1.com/d_default_fallback_image.png',
    country: '24 Global Grands Prix',
    flag: '🏁',
    season: '2026 Championship',
    type: 'Grand Prix',
    tier: 'International',
    teamsCount: 10,
    currentStage: 'Round 16: Monza',
    isFeatured: true,
    description: 'The pinnacle of global motorsport engineering featuring 10 elite constructors and 20 world-class drivers competing across 24 iconic circuits.'
  },
  {
    id: 'f1-monza',
    sport: 'formula1',
    name: 'Formula 1 Pirelli Gran Premio d\'Italia 2026',
    shortName: 'Italian GP (Monza)',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    country: 'Italy',
    flag: '🇮🇹',
    season: '2026',
    type: 'Grand Prix',
    tier: 'Premier',
    teamsCount: 20,
    currentStage: 'Race Weekend Active',
    isFeatured: true,
    description: 'The Temple of Speed. Historic high-velocity Monza circuit featuring slipstreaming, Curva Grande, and the Ascari chicane.'
  },
  {
    id: 'f1-monaco',
    sport: 'formula1',
    name: 'Formula 1 Grand Prix de Monaco 2026',
    shortName: 'Monaco GP',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    country: 'Monaco',
    flag: '🇲🇨',
    season: '2026',
    type: 'Grand Prix',
    tier: 'Premier',
    teamsCount: 20,
    currentStage: 'Crown Jewel',
    isFeatured: true,
    description: 'The world\'s most prestigious street race winding past Casino Square, the Fairmont Hairpin, and the superyacht harbor.'
  },
  {
    id: 'f1-silverstone',
    sport: 'formula1',
    name: 'Formula 1 Qatar Airways British Grand Prix 2026',
    shortName: 'British GP',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    country: 'Great Britain',
    flag: '🇬🇧',
    season: '2026',
    type: 'Grand Prix',
    tier: 'Premier',
    teamsCount: 20,
    currentStage: 'Historic Circuit',
    isFeatured: true,
    description: 'The birthplace of Formula 1. Ultra-high-speed corners through Maggotts, Becketts, and Chapel.'
  },
  {
    id: 'f1-spa',
    sport: 'formula1',
    name: 'Formula 1 Rolex Belgian Grand Prix 2026',
    shortName: 'Belgian GP (Spa)',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    country: 'Belgium',
    flag: '🇧🇪',
    season: '2026',
    type: 'Grand Prix',
    tier: 'Premier',
    teamsCount: 20,
    currentStage: 'Ardennes Rollercoaster',
    isFeatured: true,
    description: 'Spa-Francorchamps legendary 7.004 km rollercoaster with the world-famous Eau Rouge and Raidillon complex.'
  },
  {
    id: 'f1-vegas',
    sport: 'formula1',
    name: 'Formula 1 Heineken Silver Las Vegas Grand Prix 2026',
    shortName: 'Las Vegas GP',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    country: 'United States',
    flag: '🇺🇸',
    season: '2026',
    type: 'Grand Prix',
    tier: 'Premier',
    teamsCount: 20,
    currentStage: 'Night Spectacle',
    isFeatured: true,
    description: 'Saturday night high-speed racing down the world-famous Las Vegas Strip with speeds exceeding 350 km/h.'
  }
];

export const F1_FIXTURES: IFixture[] = [
  {
    id: 'f1-gp-monza',
    sport: 'formula1',
    tournamentId: 'f1-2026',
    tournamentName: 'FORMULA 1 GRAN PREMIO D\'ITALIA',
    tournamentLogo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    round: 'Round 16 • Temple of Speed',
    date: 'Today',
    time: 'LAP 48/53 LIVE',
    status: 'LIVE',
    liveStatusText: '🟢 LAP 48/53 — DRS ACTIVE',
    venue: 'Autodromo Nazionale Monza',
    city: 'Monza, Italy',
    homeTeam: {
      id: 'mclaren',
      name: 'Lando Norris (MCL)',
      logo: 'https://media.formula1.com/d_driver_fallback_image.png',
      code: 'NOR',
      record: 'P1 Leader'
    },
    awayTeam: {
      id: 'ferrari',
      name: 'Charles Leclerc (FER)',
      logo: 'https://media.formula1.com/d_driver_fallback_image.png',
      code: 'LEC',
      record: 'P2 (+1.428s)'
    },
    score: {
      f1Details: {
        lap: 48,
        totalLaps: 53,
        leader: 'Lando Norris (MCL)',
        gap: '+1.428s',
        fastestLap: '1:21.432 (L. Norris • Lap 42)'
      }
    },
    keyEvents: [
      { minute: 'Lap 1', team: 'home', type: 'overtake', player: 'Lando Norris', description: 'Clean launch from Pole Position to defend into Prima Variante chicane' },
      { minute: 'Lap 22', team: 'away', type: 'sub', player: 'Charles Leclerc', description: 'Lightning 2.1s pit stop from Scuderia Ferrari crew onto Hard tires' },
      { minute: 'Lap 36', team: 'home', type: 'overtake', player: 'Oscar Piastri', description: 'Sensational divebomb into Roggia chicane to claim P3 podium position' },
      { minute: 'Lap 42', team: 'home', type: 'sub', player: 'Lando Norris', description: 'Purple Sector 1 & 2 setting the Fastest Lap of the race (1:21.432)' }
    ]
  },
  {
    id: 'f1-gp-singapore',
    sport: 'formula1',
    tournamentId: 'f1-2026',
    tournamentName: 'FORMULA 1 SINGAPORE AIRLINES SINGAPORE GP',
    tournamentLogo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    round: 'Round 17 • Marina Bay Night Race',
    date: 'Sep 20, 2026',
    time: '20:00 Local (12:00 GMT)',
    status: 'UPCOMING',
    liveStatusText: 'Qualifying & Race Weekend',
    venue: 'Marina Bay Street Circuit',
    city: 'Singapore',
    homeTeam: {
      id: 'ferrari',
      name: 'Scuderia Ferrari',
      logo: 'https://media.formula1.com/d_default_fallback_image.png',
      code: 'FER'
    },
    awayTeam: {
      id: 'mclaren',
      name: 'McLaren F1 Team',
      logo: 'https://media.formula1.com/d_default_fallback_image.png',
      code: 'MCL'
    },
    score: {}
  },
  {
    id: 'f1-gp-cota',
    sport: 'formula1',
    tournamentId: 'f1-2026',
    tournamentName: 'FORMULA 1 PIRELLI UNITED STATES GRAND PRIX',
    tournamentLogo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    round: 'Round 18 • Circuit of The Americas',
    date: 'Oct 18, 2026',
    time: '14:00 Local',
    status: 'UPCOMING',
    venue: 'Circuit of The Americas (COTA)',
    city: 'Austin, Texas, USA',
    homeTeam: {
      id: 'redbull',
      name: 'Red Bull Racing',
      logo: 'https://media.formula1.com/d_default_fallback_image.png',
      code: 'RBR'
    },
    awayTeam: {
      id: 'mercedes',
      name: 'Mercedes-AMG F1',
      logo: 'https://media.formula1.com/d_default_fallback_image.png',
      code: 'MER'
    },
    score: {}
  },
  {
    id: 'f1-gp-vegas',
    sport: 'formula1',
    tournamentId: 'f1-2026',
    tournamentName: 'FORMULA 1 HEINEKEN SILVER LAS VEGAS GP',
    tournamentLogo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    round: 'Round 22 • The Las Vegas Strip',
    date: 'Nov 21, 2026',
    time: '22:00 Local (Night Race)',
    status: 'UPCOMING',
    venue: 'Las Vegas Strip Circuit',
    city: 'Las Vegas, NV, USA',
    homeTeam: {
      id: 'mclaren',
      name: 'McLaren F1 Team',
      logo: 'https://media.formula1.com/d_default_fallback_image.png',
      code: 'MCL'
    },
    awayTeam: {
      id: 'ferrari',
      name: 'Scuderia Ferrari',
      logo: 'https://media.formula1.com/d_default_fallback_image.png',
      code: 'FER'
    },
    score: {}
  }
];

// Official Live F1 Timing Tower Data (Top 10 in-race telemetry)
export const F1_LIVE_TIMING_TOWER = [
  { pos: 1, code: 'VER', name: 'Max Verstappen', team: 'Red Bull Racing', teamColor: '#3671C6', gap: 'LEADER', interval: '—', pitStops: 1, tyre: 'H', tyreLaps: 28, fastestLap: true },
  { pos: 2, code: 'NOR', name: 'Lando Norris', team: 'McLaren', teamColor: '#FF8000', gap: '+1.428s', interval: '+1.428s', pitStops: 1, tyre: 'H', tyreLaps: 26 },
  { pos: 3, code: 'LEC', name: 'Charles Leclerc', team: 'Ferrari', teamColor: '#E8002D', gap: '+4.210s', interval: '+2.782s', pitStops: 1, tyre: 'H', tyreLaps: 26 },
  { pos: 4, code: 'PIA', name: 'Oscar Piastri', team: 'McLaren', teamColor: '#FF8000', gap: '+7.694s', interval: '+3.484s', pitStops: 1, tyre: 'M', tyreLaps: 16 },
  { pos: 5, code: 'SAI', name: 'Carlos Sainz', team: 'Ferrari', teamColor: '#E8002D', gap: '+12.120s', interval: '+4.426s', pitStops: 1, tyre: 'H', tyreLaps: 24 },
  { pos: 6, code: 'RUS', name: 'George Russell', team: 'Mercedes', teamColor: '#27F4D2', gap: '+18.830s', interval: '+6.710s', pitStops: 1, tyre: 'H', tyreLaps: 25 },
  { pos: 7, code: 'HAM', name: 'Lewis Hamilton', team: 'Mercedes', teamColor: '#27F4D2', gap: '+24.450s', interval: '+5.620s', pitStops: 1, tyre: 'H', tyreLaps: 23 },
  { pos: 8, code: 'PER', name: 'Sergio Perez', team: 'Red Bull Racing', teamColor: '#3671C6', gap: '+32.190s', interval: '+7.740s', pitStops: 2, tyre: 'M', tyreLaps: 12 },
  { pos: 9, code: 'ALO', name: 'Fernando Alonso', team: 'Aston Martin', teamColor: '#229971', gap: '+41.810s', interval: '+9.620s', pitStops: 1, tyre: 'H', tyreLaps: 21 },
  { pos: 10, code: 'GAS', name: 'Pierre Gasly', team: 'Alpine', teamColor: '#0093CC', gap: '+48.330s', interval: '+6.520s', pitStops: 2, tyre: 'S', tyreLaps: 8 }
];

// World Drivers' Championship (WDC) Standings - Official 2026 FIA Standings
export const F1_STANDINGS: IStanding[] = [
  { rank: 1, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'mercedes', teamName: 'Andrea Kimi Antonelli', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 6, lost: 6, points: 242, driverCode: 'ANT', driverNumber: 12, constructorName: 'Mercedes', podiums: 8, wins: 6, form: ['W', 'W', 'W', 'W', 'W'] },
  { rank: 2, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'mercedes', teamName: 'George Russell', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 2, lost: 10, points: 183, driverCode: 'RUS', driverNumber: 63, constructorName: 'Mercedes', podiums: 6, wins: 2, form: ['W', 'W', 'D', 'L', 'W'] },
  { rank: 3, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'ferrari', teamName: 'Lewis Hamilton', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 1, lost: 11, points: 183, driverCode: 'HAM', driverNumber: 44, constructorName: 'Ferrari', podiums: 6, wins: 1, form: ['D', 'W', 'W', 'W', 'D'] },
  { rank: 4, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'mclaren', teamName: 'Lando Norris', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 1, lost: 11, points: 159, driverCode: 'NOR', driverNumber: 4, constructorName: 'McLaren', podiums: 5, wins: 1, form: ['W', 'D', 'W', 'L', 'D'] },
  { rank: 5, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'ferrari', teamName: 'Charles Leclerc', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 1, lost: 11, points: 155, driverCode: 'LEC', driverNumber: 16, constructorName: 'Ferrari', podiums: 5, wins: 1, form: ['W', 'L', 'W', 'D', 'W'] },
  { rank: 6, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'redbull', teamName: 'Max Verstappen', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 0, lost: 12, points: 112, driverCode: 'VER', driverNumber: 3, constructorName: 'Red Bull Racing', podiums: 4, wins: 0, form: ['D', 'D', 'W', 'D', 'L'] },
  { rank: 7, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'mclaren', teamName: 'Oscar Piastri', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 0, lost: 12, points: 104, driverCode: 'PIA', driverNumber: 81, constructorName: 'McLaren', podiums: 3, wins: 0, form: ['D', 'D', 'L', 'W', 'D'] },
  { rank: 8, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'redbull', teamName: 'Isack Hadjar', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 0, lost: 12, points: 68, driverCode: 'HAD', driverNumber: 6, constructorName: 'Red Bull Racing', podiums: 2, wins: 0, form: ['L', 'D', 'W', 'L', 'D'] },
  { rank: 9, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'rb', teamName: 'Liam Lawson', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 0, lost: 12, points: 49, driverCode: 'LAW', driverNumber: 30, constructorName: 'RB F1 Team', podiums: 1, wins: 0, form: ['L', 'L', 'D', 'W', 'L'] },
  { rank: 10, sport: 'formula1', tournamentId: 'f1-2026', teamId: 'alpine', teamName: 'Pierre Gasly', teamLogo: 'https://media.formula1.com/d_driver_fallback_image.png', played: 12, won: 0, lost: 12, points: 44, driverCode: 'GAS', driverNumber: 10, constructorName: 'Alpine', podiums: 1, wins: 0, form: ['L', 'D', 'L', 'L', 'W'] }
];

// World Constructors' Championship (WCC) Standings - Official 2026 FIA Factory Standings
export const F1_CONSTRUCTOR_STANDINGS = [
  { rank: 1, name: 'Mercedes-AMG PETRONAS F1 Team', shortName: 'Mercedes', color: '#27F4D2', logo: 'https://media.api-sports.io/formula-1/teams/5.png', engine: 'Mercedes-AMG M17', points: 425, wins: 8, podiums: 12, drivers: 'A. Antonelli & G. Russell' },
  { rank: 2, name: 'Scuderia Ferrari HP', shortName: 'Ferrari', color: '#E8002D', logo: 'https://media.api-sports.io/formula-1/teams/3.png', engine: 'Ferrari 067/1', points: 338, wins: 2, podiums: 11, drivers: 'L. Hamilton & C. Leclerc' },
  { rank: 3, name: 'McLaren Formula 1 Team', shortName: 'McLaren', color: '#FF8000', logo: 'https://media.api-sports.io/formula-1/teams/2.png', engine: 'Mercedes-AMG M17', points: 263, wins: 2, podiums: 8, drivers: 'L. Norris & O. Piastri' },
  { rank: 4, name: 'Oracle Red Bull Racing', shortName: 'Red Bull', color: '#3671C6', logo: 'https://media.api-sports.io/formula-1/teams/1.png', engine: 'Red Bull Ford Powertrains', points: 186, wins: 0, podiums: 4, drivers: 'M. Verstappen & I. Hadjar' },
  { rank: 5, name: 'Visa Cash App RB F1 Team', shortName: 'RB', color: '#6692FF', logo: 'https://media.api-sports.io/formula-1/teams/7.png', engine: 'Red Bull Ford Powertrains', points: 66, wins: 0, podiums: 1, drivers: 'L. Lawson & A. Lindblad' },
  { rank: 6, name: 'BWT Alpine F1 Team', shortName: 'Alpine', color: '#0093CC', logo: 'https://media.api-sports.io/formula-1/teams/13.png', engine: 'Mercedes-AMG M17', points: 63, wins: 0, podiums: 1, drivers: 'P. Gasly & F. Colapinto' },
  { rank: 7, name: 'MoneyGram Haas F1 Team', shortName: 'Haas', color: '#B6BABD', logo: 'https://media.api-sports.io/formula-1/teams/14.png', engine: 'Ferrari 067/1', points: 21, wins: 0, podiums: 0, drivers: 'O. Bearman & E. Ocon' },
  { rank: 8, name: 'Audi F1 Team', shortName: 'Audi', color: '#C4001A', logo: 'https://media.api-sports.io/formula-1/teams/18.png', engine: 'Audi Power Unit', points: 16, wins: 0, podiums: 0, drivers: 'G. Bortoleto & N. Hülkenberg' },
  { rank: 9, name: 'Williams Racing', shortName: 'Williams', color: '#64C4FF', logo: 'https://media.api-sports.io/formula-1/teams/12.png', engine: 'Mercedes-AMG M17', points: 11, wins: 0, podiums: 0, drivers: 'C. Sainz & A. Albon' },
  { rank: 10, name: 'Aston Martin Aramco F1 Team', shortName: 'Aston Martin', color: '#229971', logo: 'https://media.api-sports.io/formula-1/teams/17.png', engine: 'Honda HRC', points: 3, wins: 0, podiums: 0, drivers: 'F. Alonso & L. Stroll' },
  { rank: 11, name: 'Cadillac Formula 1 Team', shortName: 'Cadillac', color: '#D4AF37', logo: 'https://media.formula1.com/d_default_fallback_image.png', engine: 'Ferrari 067/1', points: 0, wins: 0, podiums: 0, drivers: 'V. Bottas & S. Perez' }
];

export const F1_PLAYERS: IPlayer[] = [
  {
    id: 'f1-p-norris',
    sport: 'formula1',
    teamId: 'mclaren',
    teamName: 'McLaren Formula 1 Team',
    name: 'Lando Norris',
    nickname: 'Lando',
    number: 4,
    photo: 'https://media.formula1.com/d_driver_fallback_image.png',
    position: 'Championship Leader',
    nationality: 'United Kingdom',
    flag: '🇬🇧',
    age: 26,
    height: '170 cm',
    weight: '68 kg',
    stats: {
      'Driver Number': '#4',
      'Acronym': 'NOR',
      'Team': 'McLaren',
      'Season Wins': 3,
      'Podiums': 12,
      'Championship Points': 374,
      'Fastest Laps': 4
    },
    bio: 'McLaren\'s British spearhead who finished P2 in the 2024 FIA Formula One World Championship, celebrated for scintillating qualifying pace and relentless racecraft.',
    careerHighlights: [
      '2024 World Drivers\' Championship Runner-up',
      'Maiden Grand Prix Victory at Miami (2024)',
      '26 Career Formula 1 Podiums'
    ],
    recentForm: '🏆 P1 (Abu Dhabi), P1 (Zandvoort), P1 (Miami)'
  },
  {
    id: 'f1-p-verstappen',
    sport: 'formula1',
    teamId: 'redbull',
    teamName: 'Oracle Red Bull Racing',
    name: 'Max Verstappen',
    nickname: 'Super Max',
    number: 1,
    photo: 'https://media.formula1.com/d_driver_fallback_image.png',
    position: '4x World Champion',
    nationality: 'Netherlands',
    flag: '🇳🇱',
    age: 27,
    height: '181 cm',
    weight: '72 kg',
    stats: {
      'Driver Number': '#1',
      'Acronym': 'VER',
      'Team': 'Red Bull Racing',
      'World Championships': 4,
      'Career Wins': 63,
      'Career Podiums': 111,
      'Season Points': 437
    },
    bio: 'Four-time consecutive Formula 1 World Champion (2021, 2022, 2023, 2024) celebrated for unyielding racecraft and rainmaster wet-weather mastery.',
    careerHighlights: [
      '4x FIA Formula One World Champion (2021, 2022, 2023, 2024)',
      'Record 19 Wins in a Single Season (2023)',
      '63 Grand Prix Victories'
    ],
    recentForm: '🏆 9 Grand Prix wins in 2024 season'
  },
  {
    id: 'f1-p-leclerc',
    sport: 'formula1',
    teamId: 'ferrari',
    teamName: 'Scuderia Ferrari HP',
    name: 'Charles Leclerc',
    nickname: 'Lord Perceval',
    number: 16,
    photo: 'https://media.formula1.com/d_driver_fallback_image.png',
    position: 'Ferrari Lead Driver',
    nationality: 'Monaco',
    flag: '🇲🇨',
    age: 27,
    height: '180 cm',
    weight: '69 kg',
    stats: {
      'Driver Number': '#16',
      'Acronym': 'LEC',
      'Team': 'Scuderia Ferrari',
      'Pole Positions': 26,
      'Grand Prix Wins': 8,
      'Season Points': 356,
      'Podiums': 43
    },
    bio: 'The pride of Monaco and Ferrari\'s talisman, celebrated for unmatched single-lap qualifying precision and heart-in-mouth street circuit mastery.',
    careerHighlights: [
      '2x Monaco Grand Prix Winner',
      '27 Formula 1 Pole Positions',
      'Italian Grand Prix Monza Winner'
    ]
  },
  {
    id: 'f1-p-piastri',
    sport: 'formula1',
    teamId: 'mclaren',
    teamName: 'McLaren Formula 1 Team',
    name: 'Oscar Piastri',
    nickname: 'Pastry',
    number: 81,
    photo: 'https://media.formula1.com/d_driver_fallback_image.png',
    position: 'McLaren Driver',
    nationality: 'Australia',
    flag: '🇦🇺',
    age: 24,
    height: '178 cm',
    weight: '68 kg',
    stats: {
      'Driver Number': '#81',
      'Acronym': 'PIA',
      'Team': 'McLaren',
      'Season Wins': 2,
      'Podiums': 9,
      'Season Points': 242
    },
    bio: 'Australia\'s ultra-composed racing sensation delivering razor-sharp overtakes and ice-cold composure inside the dominant McLaren MCL39.',
    careerHighlights: [
      'Hungarian & Azerbaijan Grand Prix Winner',
      'F2 & F3 Champion in Rookie Seasons'
    ]
  },
  {
    id: 'f1-p-hamilton',
    sport: 'formula1',
    teamId: 'ferrari',
    teamName: 'Scuderia Ferrari HP',
    name: 'Lewis Hamilton',
    nickname: 'Sir Lewis',
    number: 44,
    photo: 'https://media.formula1.com/d_driver_fallback_image.png',
    position: '7x World Champion',
    nationality: 'United Kingdom',
    flag: '🇬🇧',
    age: 41,
    height: '174 cm',
    weight: '73 kg',
    stats: {
      'Driver Number': '#44',
      'Acronym': 'HAM',
      'Team': 'Scuderia Ferrari',
      'World Championships': 7,
      'Grand Prix Wins': 105,
      'Pole Positions': 104,
      'Career Podiums': 201
    },
    bio: 'Seven-time World Champion and the most decorated driver in Formula 1 history, now driving for the legendary Scuderia Ferrari in scarlet red.',
    careerHighlights: [
      '7x Formula 1 World Champion (Record equal)',
      '105 Grand Prix Victories (All-time record)',
      '201 Career Podiums'
    ]
  },
  {
    id: 'f1-p-russell',
    sport: 'formula1',
    teamId: 'mercedes',
    teamName: 'Mercedes-AMG PETRONAS F1 Team',
    name: 'George Russell',
    nickname: 'Mr. Saturday',
    number: 63,
    photo: 'https://media.formula1.com/d_driver_fallback_image.png',
    position: 'Mercedes Lead Driver',
    nationality: 'United Kingdom',
    flag: '🇬🇧',
    age: 28,
    height: '185 cm',
    weight: '70 kg',
    stats: {
      'Driver Number': '#63',
      'Acronym': 'RUS',
      'Team': 'Mercedes-AMG',
      'Grand Prix Wins': 3,
      'Podiums': 16,
      'Season Points': 168
    },
    bio: 'Mercedes\' lead spearhead leading the Silver Arrows into the new aerodynamic era with analytical feedback and relentless race pace.',
    careerHighlights: [
      'Austrian & Brazilian Grand Prix Winner',
      'FIA Formula 2 Champion'
    ]
  }
];

export const F1_TEAMS: ITeam[] = [
  {
    id: 'mclaren',
    sport: 'formula1',
    name: 'McLaren Formula 1 Team',
    shortName: 'McLaren',
    logo: 'https://media.api-sports.io/formula-1/teams/2.png',
    city: 'Woking',
    country: 'United Kingdom',
    stadium: 'McLaren Technology Centre (MTC)',
    founded: 1963,
    manager: 'Andrea Stella',
    championships: 8,
    primaryColor: '#FF8000',
    roster: [F1_PLAYERS[0], F1_PLAYERS[3]]
  },
  {
    id: 'ferrari',
    sport: 'formula1',
    name: 'Scuderia Ferrari HP',
    shortName: 'Ferrari',
    logo: 'https://media.api-sports.io/formula-1/teams/3.png',
    city: 'Maranello',
    country: 'Italy',
    stadium: 'Maranello Factory & Fiorano Circuit',
    founded: 1929,
    manager: 'Frédéric Vasseur',
    championships: 16,
    primaryColor: '#E8002D',
    roster: [F1_PLAYERS[2], F1_PLAYERS[4]]
  },
  {
    id: 'redbull',
    sport: 'formula1',
    name: 'Oracle Red Bull Racing',
    shortName: 'Red Bull Racing',
    logo: 'https://media.api-sports.io/formula-1/teams/1.png',
    city: 'Milton Keynes',
    country: 'United Kingdom',
    stadium: 'Red Bull Racing Technology Campus',
    founded: 2005,
    manager: 'Christian Horner',
    championships: 6,
    primaryColor: '#3671C6',
    roster: [F1_PLAYERS[1]]
  },
  {
    id: 'mercedes',
    sport: 'formula1',
    name: 'Mercedes-AMG PETRONAS Formula One Team',
    shortName: 'Mercedes-AMG',
    logo: 'https://media.api-sports.io/formula-1/teams/5.png',
    city: 'Brackley',
    country: 'United Kingdom',
    stadium: 'Brackley Technology Centre',
    founded: 2010,
    manager: 'Toto Wolff',
    championships: 8,
    primaryColor: '#27F4D2',
    roster: [F1_PLAYERS[5]]
  },
  {
    id: 'williams',
    sport: 'formula1',
    name: 'Williams Racing',
    shortName: 'Williams',
    logo: 'https://media.api-sports.io/formula-1/teams/12.png',
    city: 'Grove, Oxfordshire',
    country: 'United Kingdom',
    stadium: 'Grove Racing Facility',
    founded: 1977,
    manager: 'James Vowles',
    championships: 9,
    primaryColor: '#64C4FF',
    roster: []
  },
  {
    id: 'astonmartin',
    sport: 'formula1',
    name: 'Aston Martin Aramco Formula One Team',
    shortName: 'Aston Martin',
    logo: 'https://media.api-sports.io/formula-1/teams/17.png',
    city: 'Silverstone',
    country: 'United Kingdom',
    stadium: 'AMR Technology Campus',
    founded: 2021,
    manager: 'Mike Krack',
    championships: 0,
    primaryColor: '#229971',
    roster: []
  }
];

export const F1_NEWS: INewsArticle[] = [
  {
    id: 'f1-news-1',
    sport: 'formula1',
    title: 'Monza Speed Trap: Norris Holds 1.4s Gap to Leclerc as McLaren Hunt Constructors Crown',
    summary: 'High-speed DRS battles at 354 km/h through the Temple of Speed as Papaya team executes flawless one-stop strategy.',
    content: 'The 2026 Italian Grand Prix has set the Autodromo Nazionale Monza ablaze. Lando Norris executed a masterclass in tyre conservation, keeping Scuderia Ferrari\'s Charles Leclerc at bay while setting a purple 1:21.432 lap. With Oscar Piastri defending P3, McLaren are on course to extend their World Constructors\' Championship lead.',
    author: 'Will Buxton',
    authorRole: 'Senior F1 Paddock Presenter',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80',
    publishedAt: '25 mins ago',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    tags: ['Formula 1', 'Italian GP', 'Monza', 'Lando Norris', 'Ferrari', 'McLaren'],
    isBreaking: true
  },
  {
    id: 'f1-news-2',
    sport: 'formula1',
    title: 'Ferrari Aerodynamic Floor Upgrade Delivers 0.3s Gain in High-Downforce Simulation',
    summary: 'Maranello engineers bring radical sculpted sidepods and revised front wing ahead of Singapore street circuit.',
    content: 'Scuderia Ferrari have unveiled their latest aerodynamic development package for the upcoming Marina Bay night race. Telemetry data indicates significant high-downforce gains that could put Charles Leclerc and Lewis Hamilton in pole contention under the Singapore lights.',
    author: 'Jolyon Palmer',
    authorRole: 'F1 Telemetry Analyst',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    publishedAt: '2 hours ago',
    readTime: '3 min read',
    imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
    tags: ['Formula 1', 'Ferrari', 'Aerodynamics', 'Singapore GP'],
    isBreaking: false
  }
];
