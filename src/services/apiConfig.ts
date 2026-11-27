import { ApiCredentials } from '../types/api';

const STORAGE_KEY = 'knockout_grid_api_keys';
const DEFAULT_KEY = '02ec37a8c4969c2967db8f80ea569b49';

export const getStoredCredentials = (): ApiCredentials => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.apiSportsKey) return parsed;
    }
  } catch (err) {
    console.error('Failed to read API credentials from localStorage', err);
  }

  return {
    apiSportsKey: import.meta.env.VITE_API_SPORTS_KEY || DEFAULT_KEY,
    rapidApiKey: import.meta.env.VITE_RAPIDAPI_KEY || '',
    footballKey: import.meta.env.VITE_FOOTBALL_API_KEY || DEFAULT_KEY,
    basketballKey: import.meta.env.VITE_BASKETBALL_API_KEY || DEFAULT_KEY,
    f1Key: import.meta.env.VITE_F1_API_KEY || DEFAULT_KEY,
    cricketKey: import.meta.env.VITE_CRICKET_API_KEY || '',
    combatKey: import.meta.env.VITE_COMBAT_API_KEY || '',
    useLiveApi: true
  };
};

export const saveCredentials = (creds: ApiCredentials) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(creds));
  } catch (err) {
    console.error('Failed to save API credentials to localStorage', err);
  }
};

export const clearCredentials = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear API credentials', err);
  }
};

export const FREE_API_ENDPOINTS = {
  espn: {
    football: {
      scoreboard: (league = 'eng.1') => `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/scoreboard`,
      standings: (league = 'eng.1') => `https://site.api.espn.com/apis/v2/sports/soccer/${league}/standings`
    },
    basketball: {
      scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard',
      standings: 'https://site.api.espn.com/apis/v2/sports/basketball/nba/standings'
    },
    formula1: {
      scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/racing/f1/scoreboard',
      driverStandings: 'https://api.jolpi.ca/ergast/f1/current/driverStandings.json',
      constructorStandings: 'https://api.jolpi.ca/ergast/f1/current/constructorStandings.json'
    },
    cricket: {
      iplScoreboard: 'https://site.api.espn.com/apis/site/v2/sports/cricket/8048/scoreboard',
      t20Scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/cricket/8039/scoreboard'
    },
    combat: {
      ufcScoreboard: 'https://site.api.espn.com/apis/site/v2/sports/mma/ufc/scoreboard'
    }
  },
  openf1: {
    meetings: (year = new Date().getFullYear()) => `https://api.openf1.org/v1/meetings?year=${year}`,
    latestDrivers: 'https://api.openf1.org/v1/drivers?session_key=latest',
    sessions: (meetingKey: number) => `https://api.openf1.org/v1/sessions?meeting_key=${meetingKey}`
  },
  thesportsdb: {
    allLeagues: 'https://www.thesportsdb.com/api/v1/json/3/all_leagues.php'
  }
};

export const API_ENDPOINTS = {
  football: {
    base: 'https://v3.football.api-sports.io',
    rapidBase: 'https://api-football-v1.p.rapidapi.com/v3',
    rapidHost: 'api-football-v1.p.rapidapi.com'
  },
  basketball: {
    base: 'https://v1.basketball.api-sports.io',
    rapidBase: 'https://api-basketball.p.rapidapi.com',
    rapidHost: 'api-basketball.p.rapidapi.com'
  },
  formula1: {
    base: 'https://v1.formula-1.api-sports.io',
    rapidBase: 'https://api-formula-1.p.rapidapi.com',
    rapidHost: 'api-formula-1.p.rapidapi.com'
  },
  cricket: {
    rapidBase: 'https://cricbuzz-cricket.p.rapidapi.com',
    rapidHost: 'cricbuzz-cricket.p.rapidapi.com'
  },
  combat: {
    rapidBase: 'https://mma-stats.p.rapidapi.com',
    rapidHost: 'mma-stats.p.rapidapi.com'
  }
};

export const getApiHeaders = (sport: keyof typeof API_ENDPOINTS): Record<string, string> | null => {
  const creds = getStoredCredentials();
  const directKey = creds.apiSportsKey || (creds as any)[`${sport}Key`] || DEFAULT_KEY;
  
  if (creds.rapidApiKey) {
    return {
      'x-rapidapi-key': creds.rapidApiKey,
      'x-rapidapi-host': API_ENDPOINTS[sport].rapidHost || ''
    };
  }

  if (directKey) {
    return {
      'x-apisports-key': directKey
    };
  }

  return null;
};
