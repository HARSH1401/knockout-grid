import { SportInfo } from '../../types/sports';

export const SPORTS_CONFIG: Record<string, SportInfo> = {
  football: {
    id: 'football',
    name: 'Football',
    slug: 'football',
    tagline: 'Premier League, La Liga, Champions League & Top European Leagues',
    description: 'Live scores, match events, full league tables, and squad rosters across England, Spain, Italy, Germany, France, and UEFA competitions.',
    accentColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.25)',
    gradient: 'from-emerald-500/15 via-arena-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    icon: 'Trophy',
    metrics: [
      { label: 'Leagues Tracked', value: '7', subtext: 'EPL, UCL, La Liga, MLS & more' },
      { label: 'Scorecards', value: 'Live', subtext: 'Goals & Match Cards' },
      { label: 'League Tables', value: 'Full', subtext: 'UCL, Playoff & Relegation' },
      { label: 'Feed Source', value: 'ESPN', subtext: 'Live Match Center' }
    ],
    featuredLeagues: ['Premier League', 'UEFA Champions League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'MLS']
  },
  basketball: {
    id: 'basketball',
    name: 'Basketball',
    slug: 'basketball',
    tagline: 'NBA Matchups, Quarter Linescores & Conference Standings',
    description: 'Real-time NBA scoreboard with quarter-by-quarter scoring, game leaders, East & West conference standings, and franchise rosters.',
    accentColor: '#F97316',
    glowColor: 'rgba(249, 115, 22, 0.25)',
    gradient: 'from-orange-500/15 via-arena-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80',
    icon: 'Flame',
    metrics: [
      { label: 'NBA Franchises', value: '30', subtext: 'East & West Conferences' },
      { label: 'Box Scores', value: 'Q1–OT', subtext: 'Quarter Breakdowns' },
      { label: 'Standings', value: 'Live', subtext: 'Win %, GB & L10 Streak' },
      { label: 'Feed Source', value: 'ESPN', subtext: 'Official NBA Scoreboard' }
    ],
    featuredLeagues: ['NBA Regular Season', 'Eastern Conference', 'Western Conference']
  },
  racing: {
    id: 'racing',
    name: 'Racing',
    slug: 'racing',
    tagline: 'Formula 1, IndyCar, NASCAR, MotoGP, Endurance & Rally Live Hub',
    description: 'OpenF1 session timing tower plus live calendars, results, standings, and dispatches across Formula 1, IndyCar, NASCAR, MotoGP, WorldSBK, Isle of Man TT, FIA WEC, IMSA, 24h Nürburgring, GT World Challenge, and Rally & Off-Road.',
    accentColor: '#E10600',
    glowColor: 'rgba(225, 6, 0, 0.25)',
    gradient: 'from-red-500/15 via-arena-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
    icon: 'Gauge',
    metrics: [
      { label: 'Series Tracked', value: '11', subtext: 'Open-Wheel, Moto, GT & Rally' },
      { label: 'Timing Tower', value: 'OpenF1', subtext: 'Gaps, Laps & Tyres' },
      { label: 'Championships', value: 'Live', subtext: 'F1, IndyCar & NASCAR' },
      { label: 'Dispatches', value: 'Multi-Feed', subtext: 'ESPN & Global Wires' }
    ],
    featuredLeagues: [
      'Formula 1',
      'IndyCar Series',
      'NASCAR',
      'MotoGP',
      'World Superbike',
      'Isle of Man TT',
      'FIA WEC',
      'IMSA',
      '24h Nürburgring',
      'GT World Challenge',
      'Rally & Off-Road'
    ]
  },
  cricket: {
    id: 'cricket',
    name: 'Cricket',
    slug: 'cricket',
    tagline: 'International Tests, Franchise T20s & Live Innings Center',
    description: 'Live scores across active Test series, IPL, Big Bash League, ILT20, and domestic tournaments with ICC World Test Championship tables.',
    accentColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.25)',
    gradient: 'from-sky-500/15 via-arena-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    icon: 'Shield',
    metrics: [
      { label: 'Active Series', value: 'Live', subtext: 'Tests, ODIs & T20s' },
      { label: 'Innings View', value: 'Overs', subtext: 'Runs, Wickets & Toss' },
      { label: 'Tables', value: 'WTC / T20', subtext: 'BBL, ILT20 & ICC WTC' },
      { label: 'Feed Source', value: 'ESPN', subtext: 'Live Cricket Header' }
    ],
    featuredLeagues: ['ICC World Test Championship', 'International Tours', 'Big Bash League', 'ILT20', 'IPL']
  },
  combat: {
    id: 'combat',
    name: 'Combat Sports',
    slug: 'combat',
    tagline: 'UFC Fight Cards, Pound-for-Pound & Divisional Rankings',
    description: 'Main cards, prelims, bout statuses, and official UFC Pound-for-Pound and weight-class rankings updated live.',
    accentColor: '#F43F5E',
    glowColor: 'rgba(244, 63, 94, 0.25)',
    gradient: 'from-rose-500/15 via-arena-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    icon: 'Swords',
    metrics: [
      { label: 'Promotions', value: 'UFC', subtext: 'Main Card & Prelims' },
      { label: 'Rankings', value: '24 Lists', subtext: 'P4P & All Weight Classes' },
      { label: 'Bout Cards', value: 'Live', subtext: 'Records & Round Format' },
      { label: 'Feed Source', value: 'ESPN', subtext: 'Official UFC Feed' }
    ],
    featuredLeagues: ['UFC Fight Night', 'UFC Pay-Per-View', 'Men\'s & Women\'s P4P']
  }
};
