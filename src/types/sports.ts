export type SportType = 'football' | 'basketball' | 'formula1' | 'cricket' | 'combat';

export interface SportInfo {
  id: SportType;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  accentColor: string;
  glowColor: string;
  gradient: string;
  bannerImage: string;
  heroImage: string;
  icon: string;
  metrics: {
    label: string;
    value: string;
    subtext: string;
  }[];
  featuredLeagues: string[];
}

export interface ITournament {
  id: string;
  sport: SportType;
  name: string;
  shortName: string;
  logo: string;
  country: string;
  flag: string;
  season: string;
  type: 'League' | 'Cup' | 'Grand Prix' | 'Championship' | 'Bout Night';
  category?: 'MMA' | 'Boxing' | 'Muay Thai' | 'Kickboxing' | 'Standard';
  tier: 'Premier' | 'International' | 'Continental' | 'National';
  teamsCount: number;
  currentStage: string;
  isFeatured: boolean;
  bannerUrl?: string;
  description?: string;
}

export type MatchStatus = 'LIVE' | 'UPCOMING' | 'FINISHED' | 'POSTPONED';

export interface IScoreDetail {
  home?: number | string;
  away?: number | string;
  currentQuarter?: string;
  quarters?: { q1?: string; q2?: string; q3?: string; q4?: string; ot?: string };
  overs?: { homeOvers?: string; awayOvers?: string; homeWickets?: number; awayWickets?: number; target?: number; rrr?: string };
  f1Details?: { lap?: number; totalLaps?: number; leader?: string; gap?: string; fastestLap?: string };
  combatDetails?: { round?: number; maxRounds?: number; method?: string; winner?: string; weightClass?: string; isTitleBout?: boolean };
}

export interface IFixture {
  id: string;
  sport: SportType;
  tournamentId: string;
  tournamentName: string;
  tournamentLogo: string;
  round: string;
  date: string;
  time: string;
  status: MatchStatus;
  liveStatusText?: string;
  venue: string;
  city: string;
  homeTeam: {
    id: string;
    name: string;
    logo: string;
    code?: string;
    record?: string;
    odds?: string;
  };
  awayTeam: {
    id: string;
    name: string;
    logo: string;
    code?: string;
    record?: string;
    odds?: string;
  };
  score: IScoreDetail;
  keyEvents?: {
    minute: string;
    team: 'home' | 'away';
    type: 'goal' | 'card' | 'basket' | 'knockdown' | 'wicket' | 'overtake' | 'sub';
    player: string;
    description: string;
  }[];
}

export interface IStanding {
  rank: number;
  sport: SportType;
  tournamentId: string;
  teamId: string;
  teamName: string;
  teamLogo: string;
  played: number;
  won: number;
  drawn?: number;
  lost: number;
  points: number;
  form?: ('W' | 'D' | 'L')[];
  goalsFor?: number;
  goalsAgainst?: number;
  goalDiff?: number;
  conference?: 'East' | 'West' | 'Overall';
  group?: string;
  // F1
  driverCode?: string;
  driverNumber?: number;
  constructorName?: string;
  podiums?: number;
  wins?: number;
  // Cricket
  nrr?: number;
  // Combat
  division?: string;
  isChampion?: boolean;
  streak?: string;
}

export interface IPlayer {
  id: string;
  sport: SportType;
  teamId?: string;
  teamName?: string;
  name: string;
  nickname?: string;
  number?: number;
  photo: string;
  position: string;
  nationality: string;
  flag: string;
  age: number;
  height: string;
  weight: string;
  stats: Record<string, string | number>;
  bio: string;
  careerHighlights: string[];
  recentForm?: string;
}

export interface ITeam {
  id: string;
  sport: SportType;
  name: string;
  shortName: string;
  logo: string;
  city: string;
  country: string;
  stadium: string;
  founded: number;
  manager: string;
  championships: number;
  primaryColor?: string;
  roster: IPlayer[];
}

export interface INewsArticle {
  id: string;
  sport: SportType;
  title: string;
  summary: string;
  content: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  publishedAt: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
  isBreaking?: boolean;
  relatedTournament?: string;
}
