import { SportInfo } from '../../types/sports';

export const SPORTS_CONFIG: Record<string, SportInfo> = {
  football: {
    id: 'football',
    name: 'Football',
    slug: 'football',
    tagline: 'The Beautiful Game & Global Pitch Battles',
    description: 'Track the Premier League, UEFA Champions League, La Liga, and international world cups with real-time ball-tracking telemetry, expected goals (xG), and player radar analytics.',
    accentColor: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    gradient: 'from-emerald-500/20 via-slate-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80',
    icon: 'Trophy',
    metrics: [
      { label: 'Active Leagues', value: '45+', subtext: 'Global Competitions' },
      { label: 'Live Fixtures', value: '18', subtext: 'In-Play Telemetry' },
      { label: 'Pro Athletes', value: '3,200+', subtext: 'Tracked Profiles' },
      { label: 'Accuracy', value: '99.8%', subtext: 'API-Football Feed' }
    ],
    featuredLeagues: ['Premier League', 'UEFA Champions League', 'La Liga', 'Serie A', 'FIFA World Cup']
  },
  basketball: {
    id: 'basketball',
    name: 'Basketball',
    slug: 'basketball',
    tagline: 'High-Flying Dunks, Clutch 3s & Hardwood Glory',
    description: 'Real-time hardwood coverage covering the NBA, EuroLeague, FIBA championships, and NCAA March Madness with shot-charts, quarter-by-quarter momentum, and triple-double trackers.',
    accentColor: '#F97316',
    glowColor: 'rgba(249, 115, 22, 0.4)',
    gradient: 'from-orange-500/20 via-slate-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80',
    icon: 'Flame',
    metrics: [
      { label: 'NBA Franchises', value: '30', subtext: 'East & West Conferences' },
      { label: 'Live Pace', value: '102.4', subtext: 'Possessions / 48min' },
      { label: 'Top Scorer Avg', value: '33.8', subtext: 'PPG League Leader' },
      { label: 'Shot Tracking', value: 'Live', subtext: 'Real-time Arc Matrix' }
    ],
    featuredLeagues: ['NBA Championship', 'EuroLeague', 'FIBA World Cup', 'NCAA Tournament']
  },
  formula1: {
    id: 'formula1',
    name: 'Formula 1',
    slug: 'formula1',
    tagline: 'Pure Speed, 350+ km/h Telemetry & Paddock Drama',
    description: 'Experience Grand Prix weekends down to the millisecond. Live race sectors, DRS zones, pit-stop telemetry, constructor championship points, and driver championship battles.',
    accentColor: '#EF4444',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    gradient: 'from-red-500/20 via-slate-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
    icon: 'Gauge',
    metrics: [
      { label: 'Grand Prix Races', value: '24', subtext: '2025/2026 Season' },
      { label: 'Top Speed Record', value: '378 km/h', subtext: 'Monza Speed Trap' },
      { label: 'Pit Stop Record', value: '1.80s', subtext: 'Sub-2s Precision' },
      { label: 'Constructor Pts', value: 'Live', subtext: 'Constructors Table' }
    ],
    featuredLeagues: ['FIA F1 World Championship', 'Monaco Grand Prix', 'Silverstone GP', 'Monza GP', 'Abu Dhabi Finale']
  },
  cricket: {
    id: 'cricket',
    name: 'Cricket',
    slug: 'cricket',
    tagline: 'Boundaries, Yorkers & World Cup Atmosphere',
    description: 'Comprehensive cricket dashboard featuring the Indian Premier League (IPL), ICC T20 World Cup, The Ashes, and bilateral Test series with ball-by-ball commentary and Net Run Rate calculation.',
    accentColor: '#3B82F6',
    glowColor: 'rgba(59, 130, 246, 0.4)',
    gradient: 'from-blue-500/20 via-slate-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    icon: 'Shield',
    metrics: [
      { label: 'IPL Franchises', value: '10', subtext: 'World Richest League' },
      { label: 'Highest Strike Rate', value: '204.5', subtext: 'T20 Season Record' },
      { label: 'Wickets Tracked', value: '1,450+', subtext: 'Pace & Spin Metrics' },
      { label: 'Ball-by-Ball', value: 'Ultra-HD', subtext: 'Live Speed Radar' }
    ],
    featuredLeagues: ['Indian Premier League (IPL)', 'ICC T20 World Cup', 'The Ashes Test Series', 'Big Bash League', 'ICC ODI Champions Trophy']
  },
  combat: {
    id: 'combat',
    name: 'Combat Sports & MMA',
    slug: 'combat',
    tagline: 'Octagon Battles, Muay Thai Warfare & Championship Belts',
    description: 'Step inside the cage and the ring. Full fight card coverage for the UFC, ONE Championship, WBC World Boxing, Rajadamnern Muay Thai (RWS), and PFL with KO telemetry and P4P rankings.',
    accentColor: '#E11D48',
    glowColor: 'rgba(225, 29, 72, 0.4)',
    gradient: 'from-rose-500/20 via-slate-900 to-arena-950',
    bannerImage: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1600&q=80',
    heroImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    icon: 'Swords',
    metrics: [
      { label: 'Major Promotions', value: '6', subtext: 'UFC, ONE, WBC, RWS, PFL' },
      { label: 'Weight Divisions', value: '12', subtext: 'Flyweight to Heavyweight' },
      { label: 'KO Finish Rate', value: '68.4%', subtext: 'Main Card Average' },
      { label: 'P4P Champions', value: '8', subtext: 'Undisputed Titleholders' }
    ],
    featuredLeagues: ['UFC Pay-Per-View Events', 'ONE Championship', 'WBC World Boxing', 'Rajadamnern World Series Muay Thai', 'PFL SmartCage']
  }
};
