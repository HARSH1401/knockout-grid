export type SportType = 'football' | 'basketball' | 'racing' | 'cricket' | 'combat';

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
  category?:
    | 'MMA'
    | 'Boxing'
    | 'Muay Thai'
    | 'Kickboxing'
    | 'Standard'
    | 'Test'
    | 'ODI'
    | 'T20'
    | 'Open-Wheel'
    | 'Stock Car'
    | 'Two-Wheel'
    | 'Road Racing'
    | 'Endurance'
    | 'GT Racing'
    | 'Rally & Off-Road';
  tier: 'Premier' | 'International' | 'Continental' | 'National';
  teamsCount: number;
  currentStage: string;
  isFeatured: boolean;
  leagueSlug?: string;
  bannerUrl?: string;
  description?: string;
}

export type MatchStatus = 'LIVE' | 'UPCOMING' | 'FINISHED' | 'POSTPONED';

export interface IF1SessionSlot {
  name: string;
  date: string;
  time: string;
  state: 'pre' | 'in' | 'post';
  winner?: string;
}

export interface IF1PodiumEntry {
  pos: number;
  name: string;
  flag?: string;
  team?: string;
  gap?: string;
}

export type IF1SectorTone = 'purple' | 'green' | 'yellow' | 'none';

export interface IF1SectorTime {
  time?: number;
  display?: string;
  tone?: IF1SectorTone;
}

export interface IF1TrackPoint {
  x: number;
  y: number;
}

export interface IF1CarPosition {
  driverNumber: number;
  code: string;
  pos: number;
  teamColor: string;
  x: number;
  y: number;
}

export interface IF1TimingRow {
  pos: number;
  driverNumber: number;
  code: string;
  name: string;
  team: string;
  teamColor: string;
  headshot?: string;
  gap: string;
  interval?: string;
  duration?: string;
  laps: number;
  currentLap?: number;
  lastLap?: string;
  lastLapSec?: number;
  lastLapTone?: IF1SectorTone;
  bestLap?: string;
  bestLapSec?: number;
  bestLapTone?: IF1SectorTone;
  sector1?: IF1SectorTime;
  sector2?: IF1SectorTime;
  sector3?: IF1SectorTime;
  bestSector1?: IF1SectorTime;
  bestSector2?: IF1SectorTime;
  bestSector3?: IF1SectorTime;
  isInLap?: boolean;
  speedTrap?: number;
  tyre?: string;
  tyreAge?: number;
  pitStops?: number;
  lapsLead?: number;
  startPos?: number;
  gridDelta?: number;
  statusLabel?: string;
  qualiBest?: string;
  qualiDetail?: string;
  dnf?: boolean;
  dns?: boolean;
}

export interface IF1SessionTelemetry {
  sessionKey: number;
  sessionName: string;
  sessionType: string;
  circuit: string;
  country: string;
  dateStart: string;
  dateEnd: string;
  status: 'LIVE' | 'COMPLETED' | 'UPCOMING';
  updatedAt?: string;
  fastestLapDriverNumber?: number;
  trackOutline: IF1TrackPoint[];
  carPositions: IF1CarPosition[];
  trackLengthMeters?: number;
  trackFlag?: string;
  snapshotTime?: string;
  restricted?: boolean;
  timingSource?: 'openf1' | 'espn';
  rows: IF1TimingRow[];
}

export interface IScoreDetail {
  home?: number | string;
  away?: number | string;
  currentQuarter?: string;
  quarters?: { q1?: string; q2?: string; q3?: string; q4?: string; ot?: string };
  linescores?: { label: string; home: string | number; away: string | number }[];
  leaders?: { team: 'home' | 'away'; category: string; player: string; value: string; headshot?: string }[];
  overs?: { homeOvers?: string; awayOvers?: string; homeWickets?: number; awayWickets?: number; target?: number; rrr?: string };
  cricketDetails?: {
    homeScore?: string;
    awayScore?: string;
    sessionText?: string;
    tossOrNote?: string;
    innings?: { team: string; score: string; overs?: string }[];
  };
  f1Details?: {
    lap?: number;
    totalLaps?: number;
    leader?: string;
    gap?: string;
    fastestLap?: string;
    podium?: IF1PodiumEntry[];
    sessions?: IF1SessionSlot[];
  };
  combatDetails?: {
    round?: number;
    maxRounds?: number;
    method?: string;
    winner?: string;
    weightClass?: string;
    isTitleBout?: boolean;
  };
}

export interface IFixture {
  id: string;
  sport: SportType;
  tournamentId: string;
  tournamentName: string;
  tournamentLogo: string;
  leagueSlug?: string;
  round: string;
  date: string;
  time: string;
  isoDate?: string;
  status: MatchStatus;
  liveStatusText?: string;
  summary?: string;
  venue: string;
  city: string;
  externalUrl?: string;
  homeTeam: {
    id: string;
    name: string;
    logo: string;
    code?: string;
    record?: string;
    odds?: string;
    winner?: boolean;
  };
  awayTeam: {
    id: string;
    name: string;
    logo: string;
    code?: string;
    record?: string;
    odds?: string;
    winner?: boolean;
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
  note?: string;
  noteColor?: string;
  seasonLabel?: string;
  // Basketball
  conference?: 'East' | 'West' | 'Overall';
  winPercent?: string;
  gamesBehind?: string;
  lastTen?: string;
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
  headshot?: string;
  defenses?: number;
  trend?: string;
  athleteId?: string;
}

export interface IPlayer {
  id: string;
  sport: SportType;
  teamId?: string;
  teamName?: string;
  teamColor?: string;
  name: string;
  nickname?: string;
  number?: number;
  photo: string;
  position: string;
  nationality: string;
  flag: string;
  age?: number;
  height?: string;
  weight?: string;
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
  founded?: number;
  manager?: string;
  championships?: number;
  primaryColor?: string;
  record?: string;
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
  authorAvatar?: string;
  publishedAt: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
  isBreaking?: boolean;
  relatedTournament?: string;
  externalUrl?: string;
}

export interface F1ConstructorStanding {
  rank: number;
  name: string;
  shortName: string;
  color: string;
  logo: string;
  engine: string;
  points: number;
  wins: number;
  podiums: number;
  drivers: string;
}
