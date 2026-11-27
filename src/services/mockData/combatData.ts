import { ITournament, IFixture, IStanding, ITeam, IPlayer, INewsArticle } from '../../types/sports';

export const COMBAT_TOURNAMENTS: ITournament[] = [
  {
    id: 'ufc-315',
    sport: 'combat',
    name: 'UFC: Ultimate Fighting Championship',
    shortName: 'UFC PPV',
    logo: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'Las Vegas / Global',
    flag: '🥊',
    season: '2025',
    type: 'Bout Night',
    category: 'MMA',
    tier: 'Premier',
    teamsCount: 24,
    currentStage: 'Main Card Title Bouts',
    isFeatured: true,
    description: 'The undisputed premier mixed martial arts organization in the world, featuring 8 men\'s and 4 women\'s weight classes inside the Octagon.'
  },
  {
    id: 'one-fc',
    sport: 'combat',
    name: 'ONE Championship',
    shortName: 'ONE',
    logo: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'Singapore / Asia',
    flag: '🥋',
    season: '2025',
    type: 'Bout Night',
    category: 'Muay Thai',
    tier: 'International',
    teamsCount: 20,
    currentStage: 'ONE Fight Night 32',
    isFeatured: true,
    description: 'The home of martial arts showcasing 4-ounce glove Muay Thai, Kickboxing, Submission Grappling, and MMA.'
  },
  {
    id: 'rws-muaythai',
    sport: 'combat',
    name: 'Rajadamnern World Series (RWS) Muay Thai',
    shortName: 'RWS Muay Thai',
    logo: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'Bangkok, Thailand',
    flag: '🇹🇭',
    season: '2025',
    type: 'Championship',
    category: 'Muay Thai',
    tier: 'Premier',
    teamsCount: 16,
    currentStage: 'Championship Finals',
    isFeatured: true,
    description: 'Authentic high-octane 8-limbs striking inside Bangkok historic Rajadamnern Stadium.'
  },
  {
    id: 'wbc-boxing',
    sport: 'combat',
    name: 'WBC / WBA World Heavyweight Championship',
    shortName: 'Undisputed Boxing',
    logo: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=120&h=120&q=80',
    country: 'Riyadh / London / Vegas',
    flag: '👑',
    season: '2025',
    type: 'Championship',
    category: 'Boxing',
    tier: 'Premier',
    teamsCount: 12,
    currentStage: 'Undisputed Title Defense',
    isFeatured: true,
    description: 'The historic summit of sweet science pugilism with world championship belts on the line.'
  }
];

export const COMBAT_FIXTURES: IFixture[] = [
  {
    id: 'cb-fix-1',
    sport: 'combat',
    tournamentId: 'ufc-315',
    tournamentName: 'UFC 315: Makhachev vs Tsarukyan II',
    tournamentLogo: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'Main Event — Undisputed Lightweight Title',
    date: 'Today',
    time: 'ROUND 4 LIVE',
    status: 'LIVE',
    liveStatusText: 'Round 4 — 2:45 / 5:00',
    venue: 'T-Mobile Arena',
    city: 'Las Vegas, NV',
    homeTeam: {
      id: 'makhachev',
      name: 'Islam Makhachev (C)',
      logo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=80',
      code: '27-1-0',
      odds: '1.45'
    },
    awayTeam: {
      id: 'tsarukyan',
      name: 'Arman Tsarukyan (#1)',
      logo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80',
      code: '22-3-0',
      odds: '2.85'
    },
    score: {
      combatDetails: {
        round: 4,
        maxRounds: 5,
        weightClass: 'Lightweight (155 lbs)',
        isTitleBout: true
      }
    },
    keyEvents: [
      { minute: 'R1 3:15', team: 'home', type: 'knockdown', player: 'Islam Makhachev', description: 'Left high kick connects cleanly causing a flash knockdown' },
      { minute: 'R2 1:40', team: 'away', type: 'basket', player: 'Arman Tsarukyan', description: 'Double-leg takedown executed against the fence' },
      { minute: 'R3 4:20', team: 'home', type: 'basket', player: 'Islam Makhachev', description: 'Dagestani handcuff top control with relentless ground-and-pound' }
    ]
  },
  {
    id: 'cb-fix-2',
    sport: 'combat',
    tournamentId: 'one-fc',
    tournamentName: 'ONE Fight Night: Muay Thai Superfight',
    tournamentLogo: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=120&h=120&q=80',
    round: 'Catchweight (140 lbs) 4-oz Gloves',
    date: 'Friday',
    time: '21:00 ICT',
    status: 'UPCOMING',
    venue: 'Lumpinee Boxing Stadium',
    city: 'Bangkok',
    homeTeam: {
      id: 'superlek',
      name: 'Superlek Kiatmoo9 (The Kicking Machine)',
      logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80',
      code: '138-29-4',
      odds: '1.80'
    },
    awayTeam: {
      id: 'rodtang',
      name: 'Rodtang Jitmuangnon (The Iron Man)',
      logo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80',
      code: '272-43-10',
      odds: '2.00'
    },
    score: {}
  },
  {
    id: 'cb-fix-3',
    sport: 'combat',
    tournamentId: 'wbc-boxing',
    tournamentName: 'Undisputed Heavyweight Championship',
    tournamentLogo: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=120&h=120&q=80',
    round: '12 Rounds Undisputed Title',
    date: '23 Aug 2026',
    time: 'KO Round 9',
    status: 'FINISHED',
    venue: 'Kingdom Arena',
    city: 'Riyadh',
    homeTeam: {
      id: 'usyk',
      name: 'Oleksandr Usyk (C)',
      logo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=80',
      code: '22-0-0 (14 KOs)'
    },
    awayTeam: {
      id: 'fury',
      name: 'Tyson Fury',
      logo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80',
      code: '34-2-1 (24 KOs)'
    },
    score: {
      combatDetails: {
        round: 12,
        maxRounds: 12,
        method: 'Unanimous Decision (115-112, 114-113, 115-112)',
        winner: 'Oleksandr Usyk'
      }
    }
  }
];

export const COMBAT_STANDINGS: IStanding[] = [
  // Official UFC Men's Pound-for-Pound (P4P) Rankings
  { rank: 1, sport: 'combat', tournamentId: 'ufc-315', teamId: 'makhachev', teamName: 'Islam Makhachev', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/rus.png', played: 28, won: 27, lost: 1, points: 100, division: 'Lightweight Champion (155 lbs)', isChampion: true, streak: '15-Fight Win Streak (4 Defenses)' },
  { rank: 2, sport: 'combat', tournamentId: 'ufc-315', teamId: 'pereira', teamName: 'Alex Pereira (Poatan)', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/bra.png', played: 14, won: 12, lost: 2, points: 96, division: 'Light Heavyweight Champion (205 lbs)', isChampion: true, streak: '3 Title Defenses in 175 Days' },
  { rank: 3, sport: 'combat', tournamentId: 'ufc-315', teamId: 'jones', teamName: 'Jon Jones (Bones)', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/usa.png', played: 29, won: 28, lost: 1, points: 94, division: 'Heavyweight Champion (265 lbs)', isChampion: true, streak: 'Undefeated UFC Heavyweight King' },
  { rank: 4, sport: 'combat', tournamentId: 'ufc-315', teamId: 'topuria', teamName: 'Ilia Topuria (El Matador)', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/esp.png', played: 16, won: 16, lost: 0, points: 92, division: 'Featherweight Champion (145 lbs)', isChampion: true, streak: 'KO Wins over Volkanovski & Holloway' },
  { rank: 5, sport: 'combat', tournamentId: 'ufc-315', teamId: 'duplessis', teamName: 'Dricus du Plessis (Stillknocks)', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/rsa.png', played: 24, won: 22, lost: 2, points: 90, division: 'Middleweight Champion (185 lbs)', isChampion: true, streak: 'Wins over Adesanya, Strickland, Whittaker' },
  { rank: 6, sport: 'combat', tournamentId: 'ufc-315', teamId: 'dvalishvili', teamName: 'Merab Dvalishvili (The Machine)', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/geo.png', played: 22, won: 18, lost: 4, points: 88, division: 'Bantamweight Champion (135 lbs)', isChampion: true, streak: '11 Consecutive UFC Wins' },
  { rank: 7, sport: 'combat', tournamentId: 'ufc-315', teamId: 'muhammad', teamName: 'Belal Muhammad (Remember The Name)', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/usa.png', played: 28, won: 24, lost: 3, points: 86, division: 'Welterweight Champion (170 lbs)', isChampion: true, streak: '10-Fight Unbeaten Streak' },
  { rank: 8, sport: 'combat', tournamentId: 'ufc-315', teamId: 'pantoja', teamName: 'Alexandre Pantoja (The Cannibal)', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/bra.png', played: 34, won: 29, lost: 5, points: 84, division: 'Flyweight Champion (125 lbs)', isChampion: true, streak: '3 Title Defenses' },
  { rank: 9, sport: 'combat', tournamentId: 'ufc-315', teamId: 'aspinall', teamName: 'Tom Aspinall', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/gbr.png', played: 18, won: 15, lost: 3, points: 82, division: 'Interim Heavyweight Champion (265 lbs)', isChampion: true, streak: 'First-Round KO Finishes' },
  { rank: 10, sport: 'combat', tournamentId: 'ufc-315', teamId: 'holloway', teamName: 'Max Holloway (Blessed)', teamLogo: 'https://a.espncdn.com/i/teamlogos/countries/500/usa.png', played: 34, won: 26, lost: 8, points: 80, division: 'BMF Champion / Featherweight', isChampion: true, streak: 'Historic UFC 300 KO' }
];

export const COMBAT_PLAYERS: IPlayer[] = [
  {
    id: 'cb-p-1',
    sport: 'combat',
    name: 'Islam Makhachev',
    nickname: 'The Dagestani Phenom',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'UFC Lightweight Champion',
    nationality: 'Russia (Dagestan)',
    flag: '🇷🇺',
    age: 33,
    height: '178 cm (5ft 10in)',
    weight: '70 kg (155 lbs)',
    stats: {
      'Pro MMA Record': '27-1-0',
      'Win Streak': '15 (3rd longest in UFC history)',
      'Submissions': 12,
      'KO / TKO Wins': 5,
      'Takedown Accuracy': '61.2%',
      'Sig. Strike Defense': '68.4%',
      'Control Time Avg': '8:42 per fight'
    },
    bio: 'Pound-for-Pound #1 fighter in mixed martial arts. Mentored by Khabib Nurmagomedov and Abdulmanap Nurmagomedov, Islam marries smothering Sambo grappling with crisp southpaw striking.',
    careerHighlights: [
      'UFC Lightweight Champion (2022–Present)',
      '4 Successful World Title Defenses',
      'UFC Pound-for-Pound #1 Ranked Fighter',
      'Submission of the Year (2022)'
    ],
    recentForm: '👑 15 consecutive UFC victories'
  },
  {
    id: 'cb-p-2',
    sport: 'combat',
    name: 'Alex Pereira',
    nickname: 'Poatan (Hands of Stone)',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'UFC Light Heavyweight Champion',
    nationality: 'Brazil',
    flag: '🇧🇷',
    age: 37,
    height: '193 cm (6ft 4in)',
    weight: '93 kg (205 lbs)',
    stats: {
      'Pro MMA Record': '12-2-0',
      'KO / TKO Finishes': '10 (83.3% finish rate)',
      'Left Hook Speed': '0.12s execution',
      'Kickboxing Titles': '2-Division Glory World Champion',
      'UFC Belts Won': 'Middleweight & Light Heavyweight'
    },
    bio: 'Former kickboxing king who conquered UFC Middleweight and Light Heavyweight divisions in record time with the most terrifying left hook in combat sports history.',
    careerHighlights: [
      'UFC 2-Division World Champion (Middleweight & Light Heavyweight)',
      'Fastest Fighter to Win 2 UFC Titles (7 fights)',
      'Glory Kickboxing Hall of Fame'
    ]
  },
  {
    id: 'cb-p-3',
    sport: 'combat',
    name: 'Superlek Kiatmoo9',
    nickname: 'The Kicking Machine',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80',
    position: 'ONE Flyweight Kickboxing & Bantamweight Muay Thai Champion',
    nationality: 'Thailand',
    flag: '🇹🇭',
    age: 29,
    height: '171 cm (5ft 7in)',
    weight: '61 kg (135 lbs)',
    stats: {
      'Pro Muay Thai Record': '138-29-4',
      'ONE Championship Record': '14-1-0',
      'Right High Kick KO': '49 sec record',
      'Strike Accuracy': '74.2%'
    },
    bio: 'Widely considered the pound-for-pound king of modern Muay Thai, famous for his thunderous right body kicks, surgical timing, and devastating 49-second championship knockouts.',
    careerHighlights: [
      'ONE 2-Sport World Champion',
      'Lumpinee Stadium World Champion (2 divisions)',
      'Sports Authority of Thailand Muay Thai Fighter of the Year'
    ]
  }
];

export const COMBAT_NEWS: INewsArticle[] = [
  {
    id: 'cb-news-1',
    sport: 'combat',
    title: 'War in Vegas: Makhachev and Tsarukyan Enter Championship Rounds in Brutal Title Clash',
    summary: 'The T-Mobile Arena is on its feet as the lightweight king withstands ferocious wrestling scrambles.',
    content: 'Islam Makhachev and Arman Tsarukyan have authored a grappling masterclass in Las Vegas. From lightning-fast high kicks to grueling fence battles, both men are proving why the 155-pound division remains the shark tank of combat sports.',
    author: 'Ariel Helwani',
    authorRole: 'Combat Sports Insider',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&h=120&q=80',
    publishedAt: '10 mins ago',
    readTime: '3 min read',
    imageUrl: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80',
    tags: ['UFC 315', 'Islam Makhachev', 'Arman Tsarukyan', 'MMA Title'],
    isBreaking: true
  }
];
