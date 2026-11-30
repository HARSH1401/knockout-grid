import { ApiCredentials } from '../types/api';

const STORAGE_KEY = 'knockout_grid_api_keys';

export const getStoredCredentials = (): ApiCredentials => {
  if (typeof localStorage !== 'undefined') {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          apiSportsKey: typeof parsed.apiSportsKey === 'string' ? parsed.apiSportsKey : '',
          rapidApiKey: typeof parsed.rapidApiKey === 'string' ? parsed.rapidApiKey : '',
          openf1Token: typeof parsed.openf1Token === 'string' ? parsed.openf1Token : '',
          useLiveApi: typeof parsed.useLiveApi === 'boolean' ? parsed.useLiveApi : true,
        };
      }
    } catch (err) {
      console.error('Failed to read API credentials from localStorage', err);
    }
  }

  return {
    apiSportsKey: import.meta.env.VITE_API_SPORTS_KEY || '',
    rapidApiKey: import.meta.env.VITE_RAPIDAPI_KEY || '',
    openf1Token: import.meta.env.VITE_OPENF1_TOKEN || '',
    useLiveApi: true,
  };
};

export const saveCredentials = (creds: ApiCredentials) => {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(creds));
  } catch (err) {
    console.error('Failed to save API credentials to localStorage', err);
  }
};

export const clearCredentials = () => {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear API credentials', err);
  }
};

export const FOOTBALL_LEAGUES = [
  { slug: 'eng.1', name: 'Premier League', shortName: 'Premier League', country: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { slug: 'esp.1', name: 'La Liga EA SPORTS', shortName: 'La Liga', country: 'Spain', flag: '🇪🇸' },
  { slug: 'uefa.champions', name: 'UEFA Champions League', shortName: 'Champions League', country: 'Europe', flag: '🇪🇺' },
  { slug: 'ita.1', name: 'Serie A', shortName: 'Serie A', country: 'Italy', flag: '🇮🇹' },
  { slug: 'ger.1', name: 'Bundesliga', shortName: 'Bundesliga', country: 'Germany', flag: '🇩🇪' },
  { slug: 'fra.1', name: 'Ligue 1', shortName: 'Ligue 1', country: 'France', flag: '🇫🇷' },
  { slug: 'usa.1', name: 'Major League Soccer', shortName: 'MLS', country: 'USA & Canada', flag: '🇺🇸' },
] as const;

export const CRICKET_STANDINGS_LEAGUES = [
  { id: '19430', name: 'ICC World Test Championship', shortName: 'WTC' },
  { id: '8044', name: 'Big Bash League', shortName: 'BBL' },
  { id: '20921', name: 'International League T20', shortName: 'ILT20' },
] as const;

export interface RacingSeriesMeta {
  slug: string;
  name: string;
  shortName: string;
  discipline:
    | 'Open-Wheel'
    | 'Stock Car'
    | 'Two-Wheel'
    | 'Road Racing'
    | 'Endurance'
    | 'GT Racing'
    | 'Rally & Off-Road';
  country: string;
  flag: string;
  logo: string;
  description: string;
  espnSlug?: string;
  espnSubSlugs?: readonly string[];
  tsdbIds?: readonly string[];
  hasStandings: boolean;
}

export const RACING_SERIES: readonly RacingSeriesMeta[] = [
  {
    slug: 'f1',
    name: 'Formula 1',
    shortName: 'Formula 1',
    discipline: 'Open-Wheel',
    country: 'FIA World Championship',
    flag: '🏎️',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    description: 'FIA Formula One World Championship with OpenF1 live timing, Grand Prix schedules, WDC & WCC tables.',
    espnSlug: 'f1',
    hasStandings: true,
  },
  {
    slug: 'irl',
    name: 'IndyCar Series',
    shortName: 'IndyCar',
    discipline: 'Open-Wheel',
    country: 'North America',
    flag: '🇺🇸',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/irl.png',
    description: 'NTT IndyCar Series ovals, street circuits, and the Indianapolis 500.',
    espnSlug: 'irl',
    hasStandings: true,
  },
  {
    slug: 'nascar',
    name: 'NASCAR',
    shortName: 'NASCAR',
    discipline: 'Stock Car',
    country: 'USA',
    flag: '🏁',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/nascar.png',
    description: 'NASCAR Cup Series, O\'Reilly Auto Parts Series, and Craftsman Truck Series calendars and championship points.',
    espnSlug: 'nascar-premier',
    espnSubSlugs: ['nascar-premier', 'nascar-secondary', 'nascar-truck'],
    hasStandings: true,
  },
  {
    slug: 'motogp',
    name: 'MotoGP',
    shortName: 'MotoGP',
    discipline: 'Two-Wheel',
    country: 'FIM World Championship',
    flag: '🏍️',
    logo: 'https://r2.thesportsdb.com/images/media/league/badge/gg3c201768486075.png',
    description: 'Premier Grand Prix motorcycle racing featuring Sprints and Grand Prix classifications.',
    tsdbIds: ['4407'],
    hasStandings: false,
  },
  {
    slug: 'wsbk',
    name: 'World Superbike',
    shortName: 'WorldSBK',
    discipline: 'Two-Wheel',
    country: 'FIM Championship',
    flag: '🏍️',
    logo: 'https://r2.thesportsdb.com/images/media/league/badge/g2j9rc1649703609.png',
    description: 'Production-derived superbike championship across iconic international circuits.',
    tsdbIds: ['4454'],
    hasStandings: false,
  },
  {
    slug: 'iomtt',
    name: 'Isle of Man TT',
    shortName: 'Isle of Man TT',
    discipline: 'Road Racing',
    country: 'Isle of Man',
    flag: '🇮🇲',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
    description: 'The iconic 37.73-mile Snaefell Mountain Course road racing festival.',
    tsdbIds: ['4732'],
    hasStandings: false,
  },
  {
    slug: 'wec',
    name: 'FIA World Endurance Championship',
    shortName: 'FIA WEC',
    discipline: 'Endurance',
    country: 'FIA Championship',
    flag: '⏱️',
    logo: 'https://r2.thesportsdb.com/images/media/league/badge/2fjrko1705526433.png',
    description: 'Hypercar & LMGT3 global endurance racing anchored by the 24 Hours of Le Mans.',
    tsdbIds: ['4413'],
    hasStandings: false,
  },
  {
    slug: 'imsa',
    name: 'IMSA SportsCar Championship',
    shortName: 'IMSA',
    discipline: 'Endurance',
    country: 'North America',
    flag: '🇺🇸',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/irl.png',
    description: 'GTP and GTD Pro sports car championship featuring Daytona 24, Sebring 12, and Petit Le Mans.',
    tsdbIds: ['4488'],
    hasStandings: false,
  },
  {
    slug: 'n24',
    name: '24 Hours of Nürburgring',
    shortName: '24h Nürburgring',
    discipline: 'Endurance',
    country: 'Germany',
    flag: '🇩🇪',
    logo: 'https://r2.thesportsdb.com/images/media/league/badge/hu15ho1771421478.png',
    description: 'Endurance classic on the Nürburgring Nordschleife with GT3 & touring machinery.',
    hasStandings: false,
  },
  {
    slug: 'gtwc',
    name: 'GT World Challenge',
    shortName: 'GT World Challenge',
    discipline: 'GT Racing',
    country: 'Europe & Global',
    flag: '🏁',
    logo: 'https://r2.thesportsdb.com/images/media/league/badge/hu15ho1771421478.png',
    description: 'SRO GT3 Endurance Cup and Sprint Cup rounds including the Spa 24 Hours.',
    tsdbIds: ['4439', '4440'],
    hasStandings: false,
  },
  {
    slug: 'rally',
    name: 'Rally and Off-Road',
    shortName: 'Rally & Off-Road',
    discipline: 'Rally & Off-Road',
    country: 'Global Stages',
    flag: '🏜️',
    logo: 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/nascar.png',
    description: 'FIA World Rally Championship (WRC), Dakar Rally, and World Rallycross special stages.',
    tsdbIds: ['4409', '4447', '4730'],
    hasStandings: false,
  },
];

export const RACING_STANDINGS_SERIES = [
  { slug: 'f1', name: 'Formula 1 Championship', shortName: 'Formula 1' },
  { slug: 'irl', name: 'IndyCar Series', shortName: 'IndyCar' },
  { slug: 'nascar-premier', name: 'NASCAR Cup Series', shortName: 'NASCAR Cup' },
  { slug: 'nascar-truck', name: 'NASCAR Truck Series', shortName: 'NASCAR Truck' },
] as const;

export const FREE_API_ENDPOINTS = {
  espn: {
    football: {
      scoreboard: (league = 'eng.1') => `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/scoreboard`,
      standings: (league = 'eng.1') => `https://site.api.espn.com/apis/v2/sports/soccer/${league}/standings`,
      teams: (league = 'eng.1') => `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/teams`,
      teamRoster: (league = 'eng.1', teamId: string) => `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/teams/${teamId}?enable=roster`,
      news: (league = 'eng.1') => `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/news`,
    },
    basketball: {
      scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard',
      standings: 'https://site.api.espn.com/apis/v2/sports/basketball/nba/standings',
      teams: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams',
      teamRoster: (teamId: string) => `https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams/${teamId}?enable=roster`,
      news: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/news',
    },
    racing: {
      scoreboard: (series = 'f1', year = new Date().getFullYear()) =>
        `https://site.api.espn.com/apis/site/v2/sports/racing/${series}/scoreboard?dates=${year}`,
      latestScoreboard: (series = 'f1') =>
        `https://site.api.espn.com/apis/site/v2/sports/racing/${series}/scoreboard`,
      standings: (series = 'f1') =>
        `https://site.api.espn.com/apis/v2/sports/racing/${series}/standings`,
      news: (series = 'f1') =>
        `https://site.api.espn.com/apis/site/v2/sports/racing/${series}/news`,
      allNews: 'https://now.core.api.espn.com/v1/sports/news?sport=racing&limit=25',
    },
    cricket: {
      header: 'https://site.web.api.espn.com/apis/v2/scoreboard/header?sport=cricket',
      seriesScoreboard: (seriesId: string | number) => `https://site.api.espn.com/apis/site/v2/sports/cricket/${seriesId}/scoreboard`,
      standings: (leagueId: string | number) => `https://site.api.espn.com/apis/v2/sports/cricket/${leagueId}/standings`,
      news: 'https://now.core.api.espn.com/v1/sports/news?sport=cricket',
    },
    combat: {
      ufcScoreboard: 'https://site.api.espn.com/apis/site/v2/sports/mma/ufc/scoreboard',
      ufcRankings: 'https://site.api.espn.com/apis/site/v2/sports/mma/ufc/rankings',
      news: 'https://site.api.espn.com/apis/site/v2/sports/mma/ufc/news',
    },
  },
  openf1: {
    meetings: (year = new Date().getFullYear()) => `https://api.openf1.org/v1/meetings?year=${year}`,
    sessionsByMeeting: (meetingKey: number | string) => `https://api.openf1.org/v1/sessions?meeting_key=${meetingKey}`,
    latestSession: 'https://api.openf1.org/v1/sessions?session_key=latest',
    latestDrivers: 'https://api.openf1.org/v1/drivers?session_key=latest',
    latestSessionResult: 'https://api.openf1.org/v1/session_result?session_key=latest',
    latestStints: 'https://api.openf1.org/v1/stints?session_key=latest',
    drivers: (sessionKey: number | string) => `https://api.openf1.org/v1/drivers?session_key=${sessionKey}`,
    sessionResult: (sessionKey: number | string) => `https://api.openf1.org/v1/session_result?session_key=${sessionKey}`,
    stints: (sessionKey: number | string) => `https://api.openf1.org/v1/stints?session_key=${sessionKey}`,
    laps: (sessionKey: number | string) => `https://api.openf1.org/v1/laps?session_key=${sessionKey}`,
    position: (sessionKey: number | string) => `https://api.openf1.org/v1/position?session_key=${sessionKey}`,
    intervals: (sessionKey: number | string) => `https://api.openf1.org/v1/intervals?session_key=${sessionKey}`,
    carLocationRange: (sessionKey: number | string, driverNumber: number, dateFromIso: string, dateToIso: string) =>
      `https://api.openf1.org/v1/location?session_key=${sessionKey}&driver_number=${driverNumber}&date>=${encodeURIComponent(dateFromIso)}&date<=${encodeURIComponent(dateToIso)}`,
    allCarsLocationRange: (sessionKey: number | string, dateFromIso: string, dateToIso: string) =>
      `https://api.openf1.org/v1/location?session_key=${sessionKey}&date>=${encodeURIComponent(dateFromIso)}&date<=${encodeURIComponent(dateToIso)}`,
  },
  f1CircuitsGeoJson: 'https://raw.githubusercontent.com/bacinger/f1-circuits/master/f1-circuits.geojson',
  tsdb: {
    pastEvents: (leagueId: string) =>
      `https://www.thesportsdb.com/api/v1/json/123/eventspastleague.php?id=${leagueId}`,
    nextEvents: (leagueId: string) =>
      `https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id=${leagueId}`,
    seasonEvents: (leagueId: string, season = new Date().getFullYear()) =>
      `https://www.thesportsdb.com/api/v1/json/123/eventsseason.php?id=${leagueId}&s=${season}`,
    searchEvent: (query: string) =>
      `https://www.thesportsdb.com/api/v1/json/123/searchevents.php?e=${encodeURIComponent(query)}`,
  },
  nascarLive: 'https://cf.nascar.com/live/feeds/live-feed.json',
  motorsportNews: {
    bikesportnews: (search: string) =>
      `https://bikesportnews.com/wp-json/wp/v2/posts?per_page=8&search=${encodeURIComponent(search)}&_embed=1`,
    dailysportscar: (search: string) =>
      `https://www.dailysportscar.com/wp-json/wp/v2/posts?per_page=8&search=${encodeURIComponent(search)}&_embed=1`,
    motorsportweek: (search: string) =>
      `https://www.motorsportweek.com/wp-json/wp/v2/posts?per_page=8&search=${encodeURIComponent(search)}&_embed=1`,
    speedcafe: (search: string) =>
      `https://speedcafe.com/wp-json/wp/v2/posts?per_page=8&search=${encodeURIComponent(search)}&_embed=1`,
  },
};
