import {
  SportType,
  SportInfo,
  ITournament,
  IFixture,
  IStanding,
  ITeam,
  IPlayer,
  INewsArticle,
  MatchStatus,
  IF1SessionTelemetry,
  IF1TimingRow,
  IF1TrackPoint,
  IF1CarPosition,
  IF1SectorTime,
  IF1SectorTone,
  F1ConstructorStanding,
  IF1SessionSlot,
  IF1PodiumEntry,
} from '../types/sports';
import { DataSourceMode } from '../types/api';
import { SPORTS_CONFIG } from './mockData/sportsInfo';
import {
  FOOTBALL_TOURNAMENTS,
  FOOTBALL_FIXTURES,
  FOOTBALL_STANDINGS,
  FOOTBALL_PLAYERS,
  FOOTBALL_TEAMS,
  FOOTBALL_NEWS,
} from './mockData/footballData';
import {
  BASKETBALL_TOURNAMENTS,
  BASKETBALL_FIXTURES,
  BASKETBALL_STANDINGS,
  BASKETBALL_PLAYERS,
  BASKETBALL_TEAMS,
  BASKETBALL_NEWS,
} from './mockData/basketballData';
import {
  F1_TOURNAMENTS,
  F1_FIXTURES,
  F1_STANDINGS,
  F1_PLAYERS,
  F1_TEAMS,
  F1_NEWS,
  F1_CONSTRUCTOR_STANDINGS,
  F1_CONSTRUCTOR_COLORS,
} from './mockData/f1Data';
import {
  CRICKET_TOURNAMENTS,
  CRICKET_FIXTURES,
  CRICKET_STANDINGS,
  CRICKET_PLAYERS,
  CRICKET_TEAMS,
  CRICKET_NEWS,
} from './mockData/cricketData';
import {
  COMBAT_TOURNAMENTS,
  COMBAT_FIXTURES,
  COMBAT_STANDINGS,
  COMBAT_PLAYERS,
  COMBAT_NEWS,
} from './mockData/combatData';
import {
  getStoredCredentials,
  FREE_API_ENDPOINTS,
  FOOTBALL_LEAGUES,
  CRICKET_STANDINGS_LEAGUES,
  RACING_SERIES,
  RACING_STANDINGS_SERIES,
  RacingSeriesMeta,
} from './apiConfig';

const SCOREBOARD_TTL = 1000 * 45; // 45s for live scoreboards & timing
const STATIC_TTL = 1000 * 60 * 5; // 5m for standings, teams, players, news

interface CacheEntry<T> {
  timestamp: number;
  data: T;
  ttl: number;
}

const cache: Record<string, CacheEntry<unknown>> = {};
const inflight: Record<string, Promise<unknown>> = {};

const getCached = <T>(key: string): T | null => {
  const entry = cache[key];
  if (entry && Date.now() - entry.timestamp < entry.ttl) {
    return entry.data as T;
  }
  return null;
};

const setCached = <T>(key: string, data: T, ttl: number): T => {
  cache[key] = { timestamp: Date.now(), data, ttl };
  return data;
};

const deduped = <T>(key: string, fn: () => Promise<T>): Promise<T> => {
  if (key in inflight) {
    return inflight[key] as Promise<T>;
  }
  const p = fn().finally(() => {
    delete inflight[key];
  });
  inflight[key] = p;
  return p;
};

const fetchJson = async <T = any>(url: string, timeoutMs = 8000): Promise<T | null> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
};

// OpenF1 enforces max 3 requests/second; queue & space requests safely
let openf1Queue: Promise<unknown> = Promise.resolve();
let lastOpenF1At = 0;

const fetchOpenF1StatusJson = <T = any>(
  url: string,
  timeoutMs = 10000
): Promise<{ status: number; data: T | null }> => {
  const run = async (): Promise<{ status: number; data: T | null }> => {
    const now = Date.now();
    const waitMs = Math.max(0, 400 - (now - lastOpenF1At));
    if (waitMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, waitMs));
    }
    lastOpenF1At = Date.now();
    const creds = getStoredCredentials();
    const token = creds.openf1Token?.trim();
    const useDevProxy =
      Boolean(token) &&
      typeof window !== 'undefined' &&
      import.meta.env.DEV &&
      url.startsWith('https://api.openf1.org');
    const requestUrl = useDevProxy
      ? url.replace('https://api.openf1.org', '/openf1-proxy')
      : url;
    const headers: Record<string, string> | undefined = token
      ? { Authorization: `Bearer ${token}` }
      : undefined;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(requestUrl, {
        signal: controller.signal,
        headers,
      });
      if (!res.ok) return { status: res.status, data: null };
      return { status: res.status, data: (await res.json()) as T };
    } catch {
      return { status: 0, data: null };
    } finally {
      clearTimeout(timer);
    }
  };
  const next = openf1Queue.then(run, run);
  openf1Queue = next;
  return next;
};

const fetchOpenF1Json = <T = any>(url: string): Promise<T | null> =>
  fetchOpenF1StatusJson<T>(url).then((r) => r.data);

const trackOutlineCache = new Map<number, IF1TrackPoint[]>();

const formatSectorSeconds = (sec?: number | null): string | undefined => {
  if (sec === undefined || sec === null || isNaN(sec) || sec <= 0) return undefined;
  return sec.toFixed(3);
};

const formatF1LapTime = (sec?: number | null): string | undefined => {
  if (sec === undefined || sec === null || isNaN(sec) || sec <= 0) return undefined;
  const mins = Math.floor(sec / 60);
  const rem = (sec % 60).toFixed(3).padStart(6, '0');
  return mins > 0 ? `${mins}:${rem}` : rem;
};

const sectorTone = (
  val: number | null | undefined,
  personalBest: number | undefined,
  sessionBest: number | undefined
): IF1SectorTone => {
  if (val === undefined || val === null || val <= 0) return 'none';
  if (sessionBest !== undefined && val <= sessionBest + 0.0005) return 'purple';
  if (personalBest !== undefined && val <= personalBest + 0.0005) return 'green';
  return 'yellow';
};

const buildSectorCell = (
  val: number | null | undefined,
  personalBest: number | undefined,
  sessionBest: number | undefined
): IF1SectorTime | undefined => {
  if (val === undefined || val === null || val <= 0) return undefined;
  return {
    time: val,
    display: formatSectorSeconds(val),
    tone: sectorTone(val, personalBest, sessionBest),
  };
};

const downsampleTrackPoints = (raw: any[], maxPts = 220): IF1TrackPoint[] => {
  const valid = raw.filter(
    (p) => typeof p?.x === 'number' && typeof p?.y === 'number' && !isNaN(p.x) && !isNaN(p.y)
  );
  if (valid.length === 0) return [];
  const step = Math.max(1, Math.floor(valid.length / maxPts));
  const out: IF1TrackPoint[] = [];
  for (let i = 0; i < valid.length; i += step) {
    out.push({ x: valid[i].x, y: valid[i].y });
  }
  const last = valid[valid.length - 1];
  if (out[out.length - 1].x !== last.x || out[out.length - 1].y !== last.y) {
    out.push({ x: last.x, y: last.y });
  }
  return out;
};

// TheSportsDB free tier ('123') is strictly rate-limited; queue sequentially & cache aggressively
let tsdbQueue: Promise<unknown> = Promise.resolve();
let lastTsdbAt = 0;

const fetchTsdbJson = <T = any>(url: string): Promise<T | null> => {
  const cacheKey = `tsdb_raw_${url}`;
  const hit = getCached<T>(cacheKey);
  if (hit) return Promise.resolve(hit);

  return deduped<T | null>(cacheKey, () => {
    const run = async (): Promise<T | null> => {
      const now = Date.now();
      const waitMs = Math.max(0, 1250 - (now - lastTsdbAt));
      if (waitMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, waitMs));
      }
      lastTsdbAt = Date.now();
      const data = await fetchJson<T>(url, 9000);
      if (data) {
        setCached(cacheKey, data, STATIC_TTL * 2);
      }
      return data;
    };
    const next = tsdbQueue.then(run, run);
    tsdbQueue = next;
    return next;
  });
};

const decodeHtmlEntities = (raw = ''): string =>
  raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#039;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/\s+/g, ' ')
    .trim();

const parseTsdbMotorsportPodium = (rawResult?: string | null): IF1PodiumEntry[] => {
  if (!rawResult || typeof rawResult !== 'string') return [];
  const entries: IF1PodiumEntry[] = [];
  const lines = rawResult.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  for (const line of lines) {
    if (line.includes('|')) {
      const cols = line.split('|').map((c) => c.trim());
      if (cols.length >= 3 && /^\d+$/.test(cols[0])) {
        const pos = Number(cols[0]);
        const teamOrNo = /^\d+$/.test(cols[1]) ? cols[2] : cols[1];
        const driverOrGap = /^\d+$/.test(cols[1]) ? cols[3] || cols[2] : cols[2];
        const gap = cols.length > 4 ? cols[cols.length - 1] : undefined;
        entries.push({
          pos,
          name: driverOrGap || teamOrNo || `P${pos}`,
          team: teamOrNo && teamOrNo !== driverOrGap ? teamOrNo : undefined,
          gap: gap && gap !== driverOrGap ? gap : undefined,
        });
      }
    } else if (line.includes('/')) {
      const parts = line
        .split('/')
        .map((p) => p.replace(/\t+/g, ' ').trim())
        .filter(Boolean);
      if (parts.length >= 2 && /^\d+$/.test(parts[0])) {
        const pos = Number(parts[0]);
        entries.push({
          pos,
          name: parts[1],
          team: parts.length >= 3 && !/^[\d+:.']/.test(parts[2]) ? parts[2] : undefined,
          gap: parts.length >= 3 ? parts[parts.length - 1] : undefined,
        });
      }
    }
    if (entries.length >= 8) break;
  }
  return entries.sort((a, b) => a.pos - b.pos).slice(0, 5);
};

const formatEventDate = (isoDate?: string): { date: string; time: string } => {
  if (!isoDate) return { date: 'TBD', time: '' };
  try {
    const d = new Date(isoDate);
    if (isNaN(d.getTime())) return { date: 'TBD', time: '' };

    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();

    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const isTomorrow = d.toDateString() === tomorrow.toDateString();

    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const isYesterday = d.toDateString() === yesterday.toDateString();

    const formattedDate = d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: d.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
    const time = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    if (isToday) return { date: 'Today', time };
    if (isTomorrow) return { date: 'Tomorrow', time };
    if (isYesterday) return { date: 'Yesterday', time };
    return { date: formattedDate, time };
  } catch {
    return { date: 'TBD', time: '' };
  }
};

const formatRelativeTime = (isoDate?: string): string => {
  if (!isoDate) return 'Recent';
  const d = new Date(isoDate);
  if (isNaN(d.getTime())) return 'Recent';
  const diffMs = Date.now() - d.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const formatLapDuration = (seconds?: number | null): string | undefined => {
  if (seconds === undefined || seconds === null || isNaN(seconds) || seconds <= 0) return undefined;
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = (seconds % 60).toFixed(3).padStart(6, '0');
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${secs}`;
  }
  if (mins > 0) {
    return `${mins}:${secs}`;
  }
  return `${secs}s`;
};

export const getConstructorColor = (nameOrId: string, apiColor?: string): string => {
  if (apiColor && /^[0-9a-fA-F]{6}$/.test(apiColor)) {
    return `#${apiColor}`;
  }
  const key = nameOrId.toLowerCase();
  if (key.includes('mercedes')) return F1_CONSTRUCTOR_COLORS.mercedes;
  if (key.includes('ferrari')) return F1_CONSTRUCTOR_COLORS.ferrari;
  if (key.includes('mclaren')) return F1_CONSTRUCTOR_COLORS.mclaren;
  if (key.includes('racing bulls') || key === 'rb' || key.includes('vcarb')) return F1_CONSTRUCTOR_COLORS.racing_bulls;
  if (key.includes('red bull')) return F1_CONSTRUCTOR_COLORS.red_bull;
  if (key.includes('alpine')) return F1_CONSTRUCTOR_COLORS.alpine;
  if (key.includes('haas')) return F1_CONSTRUCTOR_COLORS.haas;
  if (key.includes('audi')) return F1_CONSTRUCTOR_COLORS.audi;
  if (key.includes('sauber')) return F1_CONSTRUCTOR_COLORS.sauber;
  if (key.includes('williams')) return F1_CONSTRUCTOR_COLORS.williams;
  if (key.includes('aston')) return F1_CONSTRUCTOR_COLORS.aston_martin;
  if (key.includes('cadillac')) return F1_CONSTRUCTOR_COLORS.cadillac;
  return '#E10600';
};

const parseNumericStat = (stats: any[], ...names: string[]): number => {
  if (!Array.isArray(stats)) return 0;
  for (const name of names) {
    const found = stats.find(
      (s: any) =>
        s.name === name ||
        s.shortDisplayName === name ||
        s.abbreviation === name ||
        s.type === name
    );
    if (found && found.value !== undefined && found.value !== null && !isNaN(Number(found.value))) {
      return Number(found.value);
    }
  }
  return 0;
};

const parseDisplayStat = (stats: any[], ...names: string[]): string | undefined => {
  if (!Array.isArray(stats)) return undefined;
  for (const name of names) {
    const found = stats.find(
      (s: any) => s.name === name || s.shortDisplayName === name || s.abbreviation === name
    );
    if (found && found.displayValue !== undefined && found.displayValue !== '') {
      return String(found.displayValue);
    }
  }
  return undefined;
};

const statusSortWeight = (status: MatchStatus): number => {
  if (status === 'LIVE') return 0;
  if (status === 'UPCOMING') return 1;
  if (status === 'FINISHED') return 2;
  return 3;
};

const cricketTierWeight = (fixture: IFixture): number => {
  if (fixture.sport !== 'cricket') return 0;
  const name = fixture.tournamentName.toLowerCase();
  if (/tour|icc|world|ipl|big bash|ilt20|wbbl|asia cup|ashes/.test(name)) return 0;
  return 1;
};

const sortFixtures = (fixtures: IFixture[]): IFixture[] => {
  return [...fixtures].sort((a, b) => {
    const wa = statusSortWeight(a.status);
    const wb = statusSortWeight(b.status);
    if (wa !== wb) return wa - wb;
    const ca = cricketTierWeight(a);
    const cb = cricketTierWeight(b);
    if (ca !== cb) return ca - cb;
    const ta = a.isoDate ? new Date(a.isoDate).getTime() : 0;
    const tb = b.isoDate ? new Date(b.isoDate).getTime() : 0;
    if (a.status === 'FINISHED') return tb - ta; // newest finals first
    return ta - tb; // nearest upcoming first
  });
};

export interface CombatDivisionRanking {
  id: string;
  name: string;
  entries: IStanding[];
}

class SportsService {
  private lastDataSource: DataSourceMode = 'live';
  private lastSyncedAt: string | null = null;

  clearCache() {
    Object.keys(cache).forEach((k) => delete cache[k]);
  }

  getSyncMetadata(): { dataSource: DataSourceMode; lastSyncedAt: string | null } {
    return {
      dataSource: getStoredCredentials().useLiveApi ? this.lastDataSource : 'demo',
      lastSyncedAt: this.lastSyncedAt,
    };
  }

  private markLiveSync(isLive: boolean) {
    if (!getStoredCredentials().useLiveApi) {
      this.lastDataSource = 'demo';
      return;
    }
    this.lastDataSource = isLive ? 'live' : 'fallback';
    this.lastSyncedAt = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  private isLiveEnabled(): boolean {
    return getStoredCredentials().useLiveApi;
  }

  getSportInfo(sport: SportType): SportInfo {
    return SPORTS_CONFIG[sport] || SPORTS_CONFIG.football;
  }

  getAllSports(): SportInfo[] {
    return Object.values(SPORTS_CONFIG);
  }

  // ==================== TOURNAMENTS ====================
  async getTournaments(sport: SportType, forceRefresh = false): Promise<ITournament[]> {
    if (!this.isLiveEnabled()) {
      this.markLiveSync(false);
      return this.getFallbackTournaments(sport);
    }

    const cacheKey = `tournaments_${sport}`;
    if (!forceRefresh) {
      const hit = getCached<ITournament[]>(cacheKey);
      if (hit) return hit;
    }

    try {
      if (sport === 'football') {
        const results = await Promise.allSettled(
          FOOTBALL_LEAGUES.map(async (lg): Promise<ITournament> => {
            const data = await fetchJson(FREE_API_ENDPOINTS.espn.football.scoreboard(lg.slug));
            const league = data?.leagues?.[0];
            return {
              id: `fb-${lg.slug}`,
              sport: 'football' as SportType,
              name: league?.name || lg.name,
              shortName: league?.abbreviation || lg.shortName,
              logo: league?.logos?.[0]?.href || 'https://a.espncdn.com/i/leaguelogos/soccer/500/23.png',
              country: lg.country,
              flag: lg.flag,
              season: league?.season?.displayName || `${new Date().getFullYear()} Season`,
              type: lg.slug.includes('champions') ? ('Cup' as const) : ('League' as const),
              tier: lg.slug.includes('champions') ? ('International' as const) : ('Premier' as const),
              teamsCount: lg.slug === 'usa.1' ? 30 : lg.slug.includes('champions') ? 36 : 20,
              currentStage:
                data?.events?.some((e: any) => e.status?.type?.state === 'in')
                  ? 'Live Matchday'
                  : `${data?.events?.length || 0} Fixtures`,
              isFeatured: true,
              leagueSlug: lg.slug,
              description: `Live match schedule, results, and table for ${league?.name || lg.name}.`,
            };
          })
        );
        const list = results
          .filter((r): r is PromiseFulfilledResult<ITournament> => r.status === 'fulfilled')
          .map((r) => r.value);
        if (list.length > 0) {
          this.markLiveSync(true);
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }

      if (sport === 'basketball') {
        const data = await fetchJson(FREE_API_ENDPOINTS.espn.basketball.scoreboard);
        const league = data?.leagues?.[0];
        if (league) {
          const nba: ITournament = {
            id: 'nba-live',
            sport: 'basketball',
            name: league.name || 'National Basketball Association',
            shortName: league.abbreviation || 'NBA',
            logo: league.logos?.[0]?.href || 'https://a.espncdn.com/i/teamlogos/leagues/500/nba.png',
            country: 'USA / Canada',
            flag: '🇺🇸',
            season: league.season?.displayName || `${new Date().getFullYear()} Season`,
            type: 'League',
            tier: 'Premier',
            teamsCount: 30,
            currentStage: `${data?.events?.length || 0} Games on Slate`,
            isFeatured: true,
            leagueSlug: 'nba',
            description: 'Official NBA live scoreboard, box scores, and conference standings.',
          };
          this.markLiveSync(true);
          return setCached(cacheKey, [nba], STATIC_TTL);
        }
      }

      if (sport === 'racing') {
        const year = new Date().getFullYear();
        const espnSlugs = ['f1', 'irl', 'nascar-premier'];
        const espnResponses = await Promise.allSettled(
          espnSlugs.map((slug) =>
            fetchJson(FREE_API_ENDPOINTS.espn.racing.scoreboard(slug, year)).then((data) => ({
              slug,
              data,
            }))
          )
        );

        const espnMap = new Map<string, any>();
        for (const r of espnResponses) {
          if (r.status === 'fulfilled' && r.value.data) {
            espnMap.set(r.value.slug, r.value.data);
          }
        }

        const list: ITournament[] = RACING_SERIES.map((series) => {
          const espnData = series.espnSlug ? espnMap.get(series.espnSlug) : null;
          const events = espnData?.events || [];
          const hasLive = events.some((e: any) =>
            e.competitions?.some((c: any) => c.status?.type?.state === 'in')
          );
          const nextUpcoming = events.find((e: any) => e.status?.type?.state === 'pre');
          const espnLogo = espnData?.leagues?.[0]?.logos?.[0]?.href;

          const currentStage = hasLive
            ? 'Live Session'
            : nextUpcoming
            ? `Next: ${formatEventDate(nextUpcoming.date).date}`
            : events.length > 0
            ? `${events.length} Races (${year})`
            : series.slug === 'n24'
            ? 'Endurance Classic'
            : `${series.discipline} Feed`;

          return {
            id: `racing-${series.slug}`,
            sport: 'racing',
            name: series.name,
            shortName: series.shortName,
            logo: espnLogo || series.logo,
            country: series.country,
            flag: series.flag,
            season: `${year} Season`,
            type: series.slug === 'n24' || series.slug === 'iomtt' ? 'Grand Prix' : 'Championship',
            tier: 'International',
            category: series.discipline,
            teamsCount: events.length || (series.slug === 'n24' ? 1 : 0),
            currentStage,
            isFeatured: ['f1', 'irl', 'nascar', 'motogp', 'wec'].includes(series.slug),
            leagueSlug: series.slug,
            description: series.description,
          };
        });

        this.markLiveSync(true);
        return setCached(cacheKey, list, STATIC_TTL);
      }

      if (sport === 'cricket') {
        const header = await fetchJson(FREE_API_ENDPOINTS.espn.cricket.header);
        const leagues = header?.sports?.[0]?.leagues || [];
        if (leagues.length > 0) {
          const list: ITournament[] = leagues.map((lg: any) => {
            const events = lg.events || [];
            const hasLive = events.some((e: any) => e.status === 'in' || e.fullStatus?.type?.state === 'in');
            return {
              id: `cric-${lg.id}`,
              sport: 'cricket' as SportType,
              name: lg.name || lg.shortName || 'Cricket Series',
              shortName: lg.shortName || lg.name || 'Series',
              logo: 'https://a.espncdn.com/i/leaguelogos/cricket/500/8048.png',
              country: 'International / Domestic',
              flag: '🏏',
              season: `${new Date().getFullYear()}/${String(new Date().getFullYear() + 1).slice(-2)}`,
              type: 'Championship' as const,
              tier: lg.name?.toLowerCase().includes('tour') || lg.name?.toLowerCase().includes('t20') || lg.name?.toLowerCase().includes('big bash')
                ? ('International' as const)
                : ('National' as const),
              teamsCount: events.length * 2 || 2,
              currentStage: hasLive ? 'Live Match' : `${events.length} Match${events.length === 1 ? '' : 'es'}`,
              isFeatured: hasLive,
              leagueSlug: String(lg.id),
              description: `${lg.name} — ${events.map((e: any) => e.name).slice(0, 2).join(', ')}.`,
            };
          });
          this.markLiveSync(true);
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }

      if (sport === 'combat') {
        const data = await fetchJson(FREE_API_ENDPOINTS.espn.combat.ufcScoreboard);
        const events = data?.events || [];
        if (events.length > 0) {
          const list: ITournament[] = events.map((ev: any) => {
            const state = ev.status?.type?.state;
            return {
              id: `ufc-${ev.id}`,
              sport: 'combat' as SportType,
              name: ev.name || 'UFC Fight Night',
              shortName: ev.shortName || 'UFC',
              logo: data?.leagues?.[0]?.logos?.[0]?.href || 'https://a.espncdn.com/i/teamlogos/leagues/500/ufc.png',
              country: ev.competitions?.[0]?.venue?.address?.country || 'UFC',
              flag: '🥊',
              season: `${new Date().getFullYear()} Season`,
              type: 'Bout Night' as const,
              category: 'MMA' as const,
              tier: 'Premier' as const,
              teamsCount: ev.competitions?.length || 12,
              currentStage: state === 'in' ? 'Fight Night Live' : state === 'post' ? 'Completed' : formatEventDate(ev.date).date,
              isFeatured: true,
              leagueSlug: String(ev.id),
              description: `${ev.competitions?.length || 0} scheduled bouts at ${ev.competitions?.[0]?.venue?.fullName || 'UFC Arena'}.`,
            };
          });
          this.markLiveSync(true);
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }
    } catch (e) {
      console.warn(`[SportsService] Tournaments error for ${sport}:`, e);
    }

    this.markLiveSync(false);
    return this.getFallbackTournaments(sport);
  }

  private getFallbackTournaments(sport: SportType): ITournament[] {
    switch (sport) {
      case 'football': return FOOTBALL_TOURNAMENTS;
      case 'basketball': return BASKETBALL_TOURNAMENTS;
      case 'racing': return F1_TOURNAMENTS;
      case 'cricket': return CRICKET_TOURNAMENTS;
      case 'combat': return COMBAT_TOURNAMENTS;
      default: return [];
    }
  }

  // ==================== FIXTURES ====================
  async getFixtures(
    sport: SportType,
    filter?: 'all' | 'live' | 'upcoming' | 'finished',
    leagueSlug?: string,
    forceRefresh = false
  ): Promise<IFixture[]> {
    if (!this.isLiveEnabled()) {
      this.markLiveSync(false);
      return this.filterFixtures(this.getFallbackFixtures(sport), filter);
    }

    const cacheKey = `fixtures_${sport}_${leagueSlug || 'default'}`;
    let list: IFixture[] | null = forceRefresh ? null : getCached<IFixture[]>(cacheKey);

    if (!list) {
      try {
        if (sport === 'football') {
          list = await this.fetchLiveFootballFixtures(leagueSlug);
        } else if (sport === 'basketball') {
          list = await this.fetchLiveBasketballFixtures();
        } else if (sport === 'racing') {
          list = await this.fetchLiveRacingFixtures(leagueSlug);
        } else if (sport === 'cricket') {
          list = await this.fetchLiveCricketFixtures(leagueSlug);
        } else if (sport === 'combat') {
          list = await this.fetchLiveCombatFixtures();
        }

        if (list && list.length > 0) {
          list = sortFixtures(list);
          setCached(cacheKey, list, SCOREBOARD_TTL);
          this.markLiveSync(true);
        }
      } catch (e) {
        console.warn(`[SportsService] Fixtures error for ${sport}:`, e);
      }
    }

    if (!list || list.length === 0) {
      const allowRacingFallback =
        sport !== 'racing' || !leagueSlug || leagueSlug === 'all' || leagueSlug === 'f1';
      if (allowRacingFallback) {
        this.markLiveSync(false);
        list = this.getFallbackFixtures(sport);
      } else {
        this.markLiveSync(true);
        list = [];
      }
    }

    return this.filterFixtures(list, filter);
  }

  private filterFixtures(list: IFixture[], filter?: string): IFixture[] {
    if (!filter || filter === 'all') return list;
    return list.filter((f) => f.status.toLowerCase() === filter.toLowerCase());
  }

  private getFallbackFixtures(sport: SportType): IFixture[] {
    switch (sport) {
      case 'football': return FOOTBALL_FIXTURES;
      case 'basketball': return BASKETBALL_FIXTURES;
      case 'racing': return F1_FIXTURES;
      case 'cricket': return CRICKET_FIXTURES;
      case 'combat': return COMBAT_FIXTURES;
      default: return [];
    }
  }

  private async fetchLiveFootballFixtures(leagueSlug?: string): Promise<IFixture[]> {
    const slugs =
      leagueSlug && leagueSlug !== 'all'
        ? [leagueSlug]
        : FOOTBALL_LEAGUES.map((lg) => lg.slug);

    const responses = await Promise.allSettled(
      slugs.map((slug) =>
        fetchJson(FREE_API_ENDPOINTS.espn.football.scoreboard(slug)).then((data) => ({ slug, data }))
      )
    );

    const allFixtures: IFixture[] = [];
    const seenIds = new Set<string>();

    for (const res of responses) {
      if (res.status !== 'fulfilled' || !res.value.data) continue;
      const { slug, data } = res.value;
      const league = data.leagues?.[0];
      const events = data.events || [];

      for (const ev of events) {
        const id = `live-fb-${ev.id}`;
        if (seenIds.has(id)) continue;
        seenIds.add(id);

        const comp = ev.competitions?.[0] || {};
        const home = comp.competitors?.find((c: any) => c.homeAway === 'home') || comp.competitors?.[0] || {};
        const away = comp.competitors?.find((c: any) => c.homeAway === 'away') || comp.competitors?.[1] || {};
        const state = comp.status?.type?.state;
        const matchStatus: MatchStatus =
          state === 'in' ? 'LIVE' : state === 'post' ? 'FINISHED' : 'UPCOMING';
        const { date, time } = formatEventDate(ev.date);

        const keyEvents = Array.isArray(comp.details)
          ? comp.details.map((d: any) => {
              const isHome = d.team?.id && home.team?.id ? d.team.id === home.team.id : true;
              const player = d.athletesInvolved?.[0]?.displayName || 'Player';
              const typeText = d.type?.text || 'Event';
              let type: 'goal' | 'card' | 'sub' = 'goal';
              if (d.yellowCard || d.redCard) type = 'card';
              else if (!d.scoringPlay) type = 'sub';

              const flags: string[] = [];
              if (d.penaltyKick) flags.push('Penalty');
              if (d.ownGoal) flags.push('Own Goal');
              if (d.redCard && !typeText.toLowerCase().includes('red')) flags.push('Red Card');
              else if (d.yellowCard && !typeText.toLowerCase().includes('yellow')) flags.push('Yellow Card');

              return {
                minute: d.clock?.displayValue || '',
                team: (isHome ? 'home' : 'away') as 'home' | 'away',
                type,
                player,
                description: flags.length > 0 ? `${typeText} (${flags.join(', ')})` : typeText,
              };
            })
          : [];

        allFixtures.push({
          id,
          sport: 'football',
          tournamentId: `fb-${slug}`,
          leagueSlug: slug,
          tournamentName: league?.abbreviation || league?.name || 'Football',
          tournamentLogo: league?.logos?.[0]?.href || 'https://a.espncdn.com/i/leaguelogos/soccer/500/23.png',
          round: comp.status?.type?.description || 'Matchday',
          date,
          time,
          isoDate: ev.date,
          status: matchStatus,
          liveStatusText:
            state === 'in'
              ? comp.status?.displayClock || 'LIVE'
              : comp.status?.type?.shortDetail || comp.status?.type?.detail,
          venue: comp.venue?.fullName || 'Stadium',
          city: comp.venue?.address?.city || '',
          externalUrl: ev.links?.[0]?.href,
          homeTeam: {
            id: `fb-team-${home.team?.id || home.id}`,
            name: home.team?.displayName || home.team?.shortDisplayName || 'Home',
            logo: home.team?.logo || '',
            code: home.team?.abbreviation,
            record: home.records?.[0]?.summary,
            winner: Boolean(home.winner),
          },
          awayTeam: {
            id: `fb-team-${away.team?.id || away.id}`,
            name: away.team?.displayName || away.team?.shortDisplayName || 'Away',
            logo: away.team?.logo || '',
            code: away.team?.abbreviation,
            record: away.records?.[0]?.summary,
            winner: Boolean(away.winner),
          },
          score: {
            home: matchStatus === 'UPCOMING' ? undefined : Number(home.score ?? 0),
            away: matchStatus === 'UPCOMING' ? undefined : Number(away.score ?? 0),
          },
          keyEvents,
        });
      }
    }

    return allFixtures;
  }

  private async fetchLiveBasketballFixtures(): Promise<IFixture[]> {
    const data = await fetchJson(FREE_API_ENDPOINTS.espn.basketball.scoreboard);
    const events = data?.events || [];
    const leagueLogo = data?.leagues?.[0]?.logos?.[0]?.href || 'https://a.espncdn.com/i/teamlogos/leagues/500/nba.png';

    return events.map((ev: any) => {
      const comp = ev.competitions?.[0] || {};
      const home = comp.competitors?.find((c: any) => c.homeAway === 'home') || comp.competitors?.[0] || {};
      const away = comp.competitors?.find((c: any) => c.homeAway === 'away') || comp.competitors?.[1] || {};
      const state = comp.status?.type?.state;
      const matchStatus: MatchStatus =
        state === 'in' ? 'LIVE' : state === 'post' ? 'FINISHED' : 'UPCOMING';
      const { date, time } = formatEventDate(ev.date);

      const homeLines = Array.isArray(home.linescores) ? home.linescores : [];
      const awayLines = Array.isArray(away.linescores) ? away.linescores : [];
      const maxPeriods = Math.max(homeLines.length, awayLines.length);
      const linescores =
        maxPeriods > 0
          ? Array.from({ length: maxPeriods }, (_, idx) => ({
              label: idx < 4 ? `Q${idx + 1}` : `OT${idx - 3}`,
              home: homeLines[idx]?.value ?? '-',
              away: awayLines[idx]?.value ?? '-',
            }))
          : undefined;

      const leaders: NonNullable<IFixture['score']['leaders']> = [];
      const pushLeaders = (teamSide: 'home' | 'away', competitor: any) => {
        if (!Array.isArray(competitor?.leaders)) return;
        for (const cat of competitor.leaders.slice(0, 3)) {
          const top = cat.leaders?.[0];
          if (top?.athlete?.displayName) {
            leaders.push({
              team: teamSide,
              category: cat.shortDisplayName || cat.abbreviation || cat.displayName || 'STAT',
              player: top.athlete.displayName,
              value: top.displayValue || String(top.value ?? ''),
              headshot: top.athlete.headshot,
            });
          }
        }
      };
      pushLeaders('home', home);
      pushLeaders('away', away);

      return {
        id: `live-bball-${ev.id}`,
        sport: 'basketball' as SportType,
        tournamentId: 'nba-live',
        leagueSlug: 'nba',
        tournamentName: 'NBA',
        tournamentLogo: leagueLogo,
        round: comp.notes?.[0]?.headline || comp.status?.type?.description || 'NBA Regular Season',
        date,
        time,
        isoDate: ev.date,
        status: matchStatus,
        liveStatusText:
          state === 'in'
            ? comp.status?.type?.shortDetail || `Q${comp.status?.period || 1} ${comp.status?.displayClock || ''}`
            : comp.status?.type?.shortDetail,
        venue: comp.venue?.fullName || 'NBA Arena',
        city: comp.venue?.address?.city || '',
        externalUrl: ev.links?.[0]?.href,
        homeTeam: {
          id: `nba-team-${home.team?.id || home.id}`,
          name: home.team?.displayName || 'Home',
          logo: home.team?.logo || '',
          code: home.team?.abbreviation,
          record: home.records?.[0]?.summary,
          winner: Boolean(home.winner),
        },
        awayTeam: {
          id: `nba-team-${away.team?.id || away.id}`,
          name: away.team?.displayName || 'Away',
          logo: away.team?.logo || '',
          code: away.team?.abbreviation,
          record: away.records?.[0]?.summary,
          winner: Boolean(away.winner),
        },
        score: {
          home: matchStatus === 'UPCOMING' ? undefined : Number(home.score ?? 0),
          away: matchStatus === 'UPCOMING' ? undefined : Number(away.score ?? 0),
          currentQuarter: state === 'in' ? `Q${comp.status?.period || 1}` : undefined,
          linescores,
          leaders: leaders.length > 0 ? leaders : undefined,
        },
      };
    });
  }

  private async fetchLiveRacingFixtures(leagueSlug?: string): Promise<IFixture[]> {
    const normalizedSlug =
      !leagueSlug || leagueSlug === 'all'
        ? 'all'
        : leagueSlug === 'formula1'
        ? 'f1'
        : leagueSlug;

    if (normalizedSlug === 'all') {
      const espnSlugs: { espnSlug: string; groupSlug: string; label: string }[] = [
        { espnSlug: 'f1', groupSlug: 'f1', label: 'Formula 1' },
        { espnSlug: 'irl', groupSlug: 'irl', label: 'IndyCar' },
        { espnSlug: 'nascar-premier', groupSlug: 'nascar', label: 'NASCAR Cup' },
        { espnSlug: 'nascar-secondary', groupSlug: 'nascar', label: "NASCAR O'Reilly" },
        { espnSlug: 'nascar-truck', groupSlug: 'nascar', label: 'NASCAR Truck' },
      ];
      const settled = await Promise.allSettled(
        espnSlugs.map((item) =>
          this.fetchLiveEspnRacingSeries(item.espnSlug, item.groupSlug, item.label)
        )
      );
      const merged: IFixture[] = [];
      for (const r of settled) {
        if (r.status === 'fulfilled') {
          const items = sortFixtures(r.value);
          const liveAndUp = items.filter((f) => f.status === 'LIVE' || f.status === 'UPCOMING');
          const recentPost = items.filter((f) => f.status === 'FINISHED').slice(0, 6);
          merged.push(...liveAndUp, ...recentPost);
        }
      }
      return merged;
    }

    if (normalizedSlug === 'f1' || normalizedSlug === 'irl') {
      const meta = RACING_SERIES.find((s) => s.slug === normalizedSlug);
      return this.fetchLiveEspnRacingSeries(
        normalizedSlug,
        normalizedSlug,
        meta?.shortName || normalizedSlug.toUpperCase()
      );
    }

    if (normalizedSlug === 'nascar') {
      const subSeries = [
        { espnSlug: 'nascar-premier', label: 'NASCAR Cup' },
        { espnSlug: 'nascar-secondary', label: "NASCAR O'Reilly" },
        { espnSlug: 'nascar-truck', label: 'NASCAR Truck' },
      ];
      const [settled, liveFeed] = await Promise.all([
        Promise.allSettled(
          subSeries.map((s) => this.fetchLiveEspnRacingSeries(s.espnSlug, 'nascar', s.label))
        ),
        fetchJson<any>(FREE_API_ENDPOINTS.nascarLive, 4000),
      ]);

      const merged = settled.flatMap((r) => (r.status === 'fulfilled' ? r.value : []));
      // Enrich matching active NASCAR session when cf.nascar.com reports green/yellow/red flag
      if (liveFeed && Number(liveFeed.race_id) > 0 && [1, 2, 3].includes(Number(liveFeed.flag_state))) {
        const flagName =
          liveFeed.flag_state === 1 ? 'GREEN' : liveFeed.flag_state === 2 ? 'CAUTION' : 'RED FLAG';
        const lapLabel = liveFeed.laps_in_race
          ? `L${liveFeed.lap_number}/${liveFeed.laps_in_race} · ${flagName}`
          : flagName;
        const targetSeries =
          liveFeed.series_id === 1
            ? 'NASCAR Cup'
            : liveFeed.series_id === 2
            ? "NASCAR O'Reilly"
            : liveFeed.series_id === 3
            ? 'NASCAR Truck'
            : '';
        const candidate = merged.find(
          (f) => f.status !== 'FINISHED' && (!targetSeries || f.round.includes(targetSeries))
        );
        if (candidate) {
          candidate.status = 'LIVE';
          candidate.liveStatusText = lapLabel;
        }
      }
      return merged;
    }

    if (normalizedSlug === 'n24') {
      const data = await fetchTsdbJson<any>(FREE_API_ENDPOINTS.tsdb.searchEvent('Nurburgring'));
      const events = data?.event || data?.events || [];
      return this.mapTsdbRacingEvents(
        events,
        RACING_SERIES.find((s) => s.slug === 'n24')!
      );
    }

    const seriesMeta = RACING_SERIES.find((s) => s.slug === normalizedSlug);
    if (seriesMeta?.tsdbIds && seriesMeta.tsdbIds.length > 0) {
      return this.fetchTsdbRacingSeries(seriesMeta);
    }

    return [];
  }

  private async fetchLiveEspnRacingSeries(
    espnSlug: string,
    seriesSlug: string,
    seriesLabel: string
  ): Promise<IFixture[]> {
    const year = new Date().getFullYear();
    const data = await fetchJson(FREE_API_ENDPOINTS.espn.racing.scoreboard(espnSlug, year));
    const events = data?.events || [];
    const seriesLogo =
      data?.leagues?.[0]?.logos?.[0]?.href ||
      RACING_SERIES.find((s) => s.slug === seriesSlug)?.logo ||
      'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png';

    return events.map((ev: any) => {
      const comps = ev.competitions || [];
      const liveComp = comps.find((c: any) => c.status?.type?.state === 'in');
      const raceComp =
        comps.find((c: any) => c.type?.abbreviation === 'Race') || comps[comps.length - 1] || {};
      const raceState = raceComp.status?.type?.state;
      const matchStatus: MatchStatus = liveComp
        ? 'LIVE'
        : raceState === 'post'
        ? 'FINISHED'
        : 'UPCOMING';

      const { date, time } = formatEventDate(raceComp.date || ev.date);

      const sessions: IF1SessionSlot[] =
        comps.length > 1
          ? comps.map((c: any) => {
              const dt = formatEventDate(c.date);
              const topDriver = c.competitors?.find((x: any) => x.order === 1) || c.competitors?.[0];
              return {
                name: c.type?.abbreviation || 'Session',
                date: dt.date,
                time: dt.time,
                state: (c.status?.type?.state || 'pre') as 'pre' | 'in' | 'post',
                winner: c.status?.type?.state === 'post' ? topDriver?.athlete?.displayName : undefined,
              };
            })
          : [];

      const finishedComp =
        liveComp?.competitors?.length > 0
          ? liveComp
          : raceComp.status?.type?.state === 'post'
          ? raceComp
          : [...comps].reverse().find((c: any) => c.status?.type?.state === 'post' && c.competitors?.length > 0);

      const podium: IF1PodiumEntry[] = finishedComp?.competitors
        ? finishedComp.competitors
            .slice()
            .sort((a: any, b: any) => (a.order || 99) - (b.order || 99))
            .slice(0, 5)
            .map((x: any, idx: number) => ({
              pos: x.order || idx + 1,
              name: x.athlete?.displayName || 'Driver',
              flag: x.athlete?.flag?.href,
            }))
        : [];

      const nextSession = comps.find((c: any) => c.status?.type?.state === 'pre');
      const livePeriod = Number(liveComp?.status?.period) || 0;
      const liveText = liveComp
        ? `${liveComp.type?.abbreviation || 'SESSION'} ${livePeriod > 0 ? `· LAP ${livePeriod}` : 'LIVE'}`
        : matchStatus === 'FINISHED'
        ? podium[0]
          ? `Winner: ${podium[0].name}`
          : 'Final'
        : nextSession
        ? `${seriesLabel} · ${nextSession.type?.abbreviation || 'Scheduled'}`
        : `${seriesLabel} · Scheduled`;

      const p1 = podium[0];
      const p2 = podium[1];

      return {
        id: `live-race-${espnSlug}-${ev.id}`,
        sport: 'racing',
        tournamentId: `racing-${seriesSlug}`,
        leagueSlug: seriesSlug,
        tournamentName: ev.name || `${seriesLabel} Event`,
        tournamentLogo: seriesLogo,
        round: `${seriesLabel} · ${matchStatus === 'FINISHED' ? 'Result' : matchStatus === 'LIVE' ? 'Live' : 'Upcoming'}`,
        date,
        time,
        isoDate: raceComp.date || ev.date,
        status: matchStatus,
        liveStatusText: liveText,
        venue: ev.circuit?.fullName || ev.name || `${seriesLabel} Circuit`,
        city: ev.circuit?.address?.country || ev.circuit?.address?.city || seriesLabel,
        externalUrl: ev.links?.[0]?.href,
        homeTeam: {
          id: `${seriesSlug}-p1`,
          name: p1 ? `P1: ${p1.name}` : ev.shortName || ev.name,
          logo: p1?.flag || seriesLogo,
          code: 'P1',
        },
        awayTeam: {
          id: `${seriesSlug}-p2`,
          name: p2 ? `P2: ${p2.name}` : ev.circuit?.fullName || seriesLabel,
          logo: p2?.flag || seriesLogo,
          code: 'P2',
        },
        score: {
          f1Details: {
            leader: p1?.name,
            podium: podium.length > 0 ? podium : undefined,
            sessions: sessions.length > 0 ? sessions : undefined,
          },
        },
      };
    });
  }

  private async fetchTsdbRacingSeries(seriesMeta: RacingSeriesMeta): Promise<IFixture[]> {
    const rawEvents: any[] = [];
    const seenIds = new Set<string>();
    const year = new Date().getFullYear();

    for (const tsdbId of seriesMeta.tsdbIds || []) {
      const nextRes = await fetchTsdbJson<any>(FREE_API_ENDPOINTS.tsdb.nextEvents(tsdbId));
      const pastRes = await fetchTsdbJson<any>(FREE_API_ENDPOINTS.tsdb.pastEvents(tsdbId));

      let collected = [
        ...(Array.isArray(nextRes?.events) ? nextRes.events : []),
        ...(Array.isArray(pastRes?.events) ? pastRes.events : []),
      ];

      if (collected.length === 0) {
        const seasonRes = await fetchTsdbJson<any>(FREE_API_ENDPOINTS.tsdb.seasonEvents(tsdbId, year));
        if (Array.isArray(seasonRes?.events)) {
          collected = seasonRes.events;
        }
      }

      for (const ev of collected) {
        const eid = String(ev.idEvent);
        if (seenIds.has(eid)) continue;
        seenIds.add(eid);
        rawEvents.push(ev);
      }
    }

    return this.mapTsdbRacingEvents(rawEvents, seriesMeta);
  }

  private mapTsdbRacingEvents(events: any[], seriesMeta: RacingSeriesMeta): IFixture[] {
    const now = Date.now();
    return events.map((ev: any) => {
      const rawIso =
        ev.strTimestamp ||
        (ev.dateEvent ? `${ev.dateEvent}T${ev.strTime || '00:00:00'}` : undefined);
      const tsMs = rawIso ? new Date(rawIso).getTime() : 0;
      const { date, time } = formatEventDate(rawIso);
      const statusRaw = String(ev.strStatus || '').toUpperCase();
      const podium = parseTsdbMotorsportPodium(ev.strResult);

      let matchStatus: MatchStatus = 'UPCOMING';
      if (statusRaw.includes('LIVE') || statusRaw === 'IN PROGRESS') {
        matchStatus = 'LIVE';
      } else if (
        statusRaw === 'FT' ||
        statusRaw === 'AOT' ||
        statusRaw.includes('FIN') ||
        podium.length > 0 ||
        (tsMs > 0 && tsMs < now - 1000 * 60 * 60 * 6)
      ) {
        matchStatus = 'FINISHED';
      }

      const subLeagueName = ev.strLeague || seriesMeta.shortName;
      const logo = ev.strLeagueBadge || ev.strThumb || seriesMeta.logo;
      const liveText =
        matchStatus === 'LIVE'
          ? 'LIVE'
          : matchStatus === 'FINISHED'
          ? podium[0]
            ? `Winner: ${podium[0].name}`
            : 'Completed'
          : `${subLeagueName} · Scheduled`;

      const p1 = podium[0];
      const p2 = podium[1];
      const locationText = [ev.strCity, ev.strCountry].filter(Boolean).join(', ');

      return {
        id: `tsdb-race-${ev.idEvent}`,
        sport: 'racing',
        tournamentId: `racing-${seriesMeta.slug}`,
        leagueSlug: seriesMeta.slug,
        tournamentName: ev.strEvent || subLeagueName,
        tournamentLogo: logo,
        round: `${subLeagueName} · ${ev.intRound ? `Round ${ev.intRound}` : matchStatus === 'FINISHED' ? 'Result' : 'Calendar'}`,
        date,
        time,
        isoDate: rawIso,
        status: matchStatus,
        liveStatusText: liveText,
        venue: ev.strVenue || ev.strEvent || subLeagueName,
        city: locationText || seriesMeta.country,
        homeTeam: {
          id: `tsdb-p1-${ev.idEvent}`,
          name: p1 ? `P1: ${p1.name}` : ev.strEvent || subLeagueName,
          logo,
          code: 'P1',
        },
        awayTeam: {
          id: `tsdb-p2-${ev.idEvent}`,
          name: p2 ? `P2: ${p2.name}` : ev.strVenue || subLeagueName,
          logo,
          code: 'P2',
        },
        score: {
          f1Details: {
            leader: p1?.name,
            podium: podium.length > 0 ? podium : undefined,
          },
        },
      };
    });
  }

  private async fetchLiveCricketFixtures(leagueSlug?: string): Promise<IFixture[]> {
    const header = await fetchJson(FREE_API_ENDPOINTS.espn.cricket.header);
    const leagues = header?.sports?.[0]?.leagues || [];
    if (leagues.length === 0) return [];

    // Filter to requested series if specified, otherwise prioritize major/international series first, then live domestic
    const isMajorSeries = (name = '') => /tour|icc|world|big bash|ilt20|wbbl|ipl|asia cup|ashes/i.test(name);
    const targetLeagues = leagueSlug && leagueSlug !== 'all'
      ? leagues.filter((l: any) => String(l.id) === String(leagueSlug))
      : [...leagues].sort((a: any, b: any) => {
          const aMajor = isMajorSeries(a.name) ? 0 : 1;
          const bMajor = isMajorSeries(b.name) ? 0 : 1;
          const aLive = a.events?.some((e: any) => e.status === 'in') ? 0 : 1;
          const bLive = b.events?.some((e: any) => e.status === 'in') ? 0 : 1;
          // Live international/major first, then upcoming international/major, then live domestic
          const scoreA = aMajor * 2 + aLive;
          const scoreB = bMajor * 2 + bLive;
          return scoreA - scoreB;
        });

    // Fetch rich scoreboards for the top 6 prioritized series
    const detailedLeagues = targetLeagues.slice(0, 6);
    const detailResults = await Promise.allSettled(
      detailedLeagues.map((lg: any) =>
        fetchJson(FREE_API_ENDPOINTS.espn.cricket.seriesScoreboard(lg.id)).then((data) => ({ lg, data }))
      )
    );

    const fixtures: IFixture[] = [];
    const seen = new Set<string>();

    for (const res of detailResults) {
      if (res.status !== 'fulfilled' || !res.value.data) continue;
      const { lg, data } = res.value;
      const events = data.events || [];
      for (const ev of events) {
        if (!ev?.id) continue;
        const id = `live-cric-${ev.id}`;
        if (seen.has(id)) continue;
        seen.add(id);

        const comp = ev.competitions?.[0] || {};
        const home = comp.competitors?.[0] || {};
        const away = comp.competitors?.[1] || {};
        const state = comp.status?.type?.state || ev.status?.type?.state;
        const matchStatus: MatchStatus =
          state === 'in' ? 'LIVE' : state === 'post' ? 'FINISHED' : 'UPCOMING';
        const { date, time } = formatEventDate(ev.date);

        const homeScore = home.score ? String(home.score) : '';
        const awayScore = away.score ? String(away.score) : '';
        const sessionText = comp.status?.session || comp.status?.type?.description || '';
        const tossOrNote = comp.status?.summary || ev.status?.summary || '';

        const innings: { team: string; score: string; overs?: string }[] = [];
        for (const teamComp of [home, away]) {
          if (Array.isArray(teamComp.linescores)) {
            for (const inn of teamComp.linescores) {
              if (inn.runs > 0 || inn.wickets > 0 || inn.overs > 0) {
                innings.push({
                  team: teamComp.team?.displayName || 'Team',
                  score: `${inn.runs ?? 0}/${inn.wickets ?? 0}`,
                  overs: inn.overs ? `${inn.overs} ov` : undefined,
                });
              }
            }
          }
        }

        fixtures.push({
          id,
          sport: 'cricket',
          tournamentId: `cric-${lg.id}`,
          leagueSlug: String(lg.id),
          tournamentName: data.leagues?.[0]?.shortName || data.leagues?.[0]?.name || lg.name || 'Cricket',
          tournamentLogo: 'https://a.espncdn.com/i/leaguelogos/cricket/500/8048.png',
          round: comp.description || ev.shortName || 'Match',
          date,
          time,
          isoDate: ev.date,
          status: matchStatus,
          liveStatusText: sessionText || comp.status?.type?.shortDetail || (matchStatus === 'LIVE' ? 'Live' : ''),
          summary: tossOrNote,
          venue: comp.venue?.fullName || ev.venue?.fullName || 'Cricket Ground',
          city: comp.venue?.address?.city || '',
          externalUrl: ev.links?.[0]?.href,
          homeTeam: {
            id: `cric-team-${home.team?.id || home.id || '1'}`,
            name: home.team?.displayName || 'Team A',
            logo: home.team?.logo || '',
            code: home.team?.abbreviation,
            winner: Boolean(home.winner),
          },
          awayTeam: {
            id: `cric-team-${away.team?.id || away.id || '2'}`,
            name: away.team?.displayName || 'Team B',
            logo: away.team?.logo || '',
            code: away.team?.abbreviation,
            winner: Boolean(away.winner),
          },
          score: {
            cricketDetails: {
              homeScore: homeScore || (matchStatus === 'UPCOMING' ? undefined : 'Yet to bat'),
              awayScore: awayScore || (matchStatus === 'UPCOMING' ? undefined : 'Yet to bat'),
              sessionText,
              tossOrNote,
              innings: innings.length > 0 ? innings : undefined,
            },
          },
        });
      }
    }

    // Also include remaining header events (lightweight) so all active cricket series are represented
    for (const lg of targetLeagues.slice(6, 12)) {
      for (const ev of lg.events || []) {
        if (!ev?.id) continue;
        const id = `live-cric-${ev.id}`;
        if (seen.has(id)) continue;
        seen.add(id);

        const state = ev.status || ev.fullStatus?.type?.state;
        const matchStatus: MatchStatus =
          state === 'in' ? 'LIVE' : state === 'post' ? 'FINISHED' : 'UPCOMING';
        const { date, time } = formatEventDate(ev.date);
        const home = ev.competitors?.[0] || {};
        const away = ev.competitors?.[1] || {};

        fixtures.push({
          id,
          sport: 'cricket',
          tournamentId: `cric-${lg.id}`,
          leagueSlug: String(lg.id),
          tournamentName: lg.shortName || lg.name || 'Cricket',
          tournamentLogo: 'https://a.espncdn.com/i/leaguelogos/cricket/500/8048.png',
          round: ev.note || 'Match',
          date,
          time,
          isoDate: ev.date,
          status: matchStatus,
          liveStatusText: ev.summary || ev.fullStatus?.type?.description || '',
          summary: ev.note || '',
          venue: ev.location || 'Cricket Ground',
          city: '',
          homeTeam: {
            id: `cric-team-${home.id || '1'}`,
            name: home.displayName || 'Team A',
            logo: home.logo || '',
            code: home.abbreviation,
            winner: Boolean(home.winner),
          },
          awayTeam: {
            id: `cric-team-${away.id || '2'}`,
            name: away.displayName || 'Team B',
            logo: away.logo || '',
            code: away.abbreviation,
            winner: Boolean(away.winner),
          },
          score: {
            cricketDetails: {
              homeScore: home.score || (matchStatus === 'UPCOMING' ? undefined : 'Yet to bat'),
              awayScore: away.score || (matchStatus === 'UPCOMING' ? undefined : 'Yet to bat'),
              sessionText: ev.summary,
              tossOrNote: ev.note,
            },
          },
        });
      }
    }

    return fixtures;
  }

  private async fetchLiveCombatFixtures(): Promise<IFixture[]> {
    const data = await fetchJson(FREE_API_ENDPOINTS.espn.combat.ufcScoreboard);
    const events = data?.events || [];
    const leagueLogo = data?.leagues?.[0]?.logos?.[0]?.href || 'https://a.espncdn.com/i/teamlogos/leagues/500/ufc.png';

    const fixtures: IFixture[] = [];
    for (const ev of events) {
      const comps = [...(ev.competitions || [])].reverse(); // Main Event is last in ESPN array -> put first!
      const { date, time } = formatEventDate(ev.date);

      comps.forEach((comp: any, idx: number) => {
        const fighterA = comp.competitors?.[0] || {};
        const fighterB = comp.competitors?.[1] || {};
        const state = comp.status?.type?.state;
        const matchStatus: MatchStatus =
          state === 'in' ? 'LIVE' : state === 'post' ? 'FINISHED' : 'UPCOMING';
        const weightClass = comp.type?.abbreviation || 'MMA Bout';
        const maxRounds = comp.format?.regulation?.periods || (idx === 0 ? 5 : 3);
        const winnerComp = comp.competitors?.find((c: any) => c.winner);

        fixtures.push({
          id: `live-ufc-${comp.id || `${ev.id}-${idx}`}`,
          sport: 'combat',
          tournamentId: `ufc-${ev.id}`,
          leagueSlug: String(ev.id),
          tournamentName: ev.name || 'UFC Fight Night',
          tournamentLogo: leagueLogo,
          round: idx === 0 ? `Main Event • ${weightClass}` : idx === 1 ? `Co-Main • ${weightClass}` : `${weightClass} Bout`,
          date,
          time,
          isoDate: comp.date || ev.date,
          status: matchStatus,
          liveStatusText:
            state === 'in'
              ? `R${comp.status?.period || 1} ${comp.status?.displayClock || 'LIVE'}`
              : comp.status?.type?.shortDetail || 'Scheduled',
          venue: comp.venue?.fullName || ev.competitions?.[0]?.venue?.fullName || 'UFC Arena',
          city: comp.venue?.address?.city || ev.competitions?.[0]?.venue?.address?.city || '',
          externalUrl: ev.links?.[0]?.href,
          homeTeam: {
            id: `ufc-fighter-${fighterA.id || fighterA.athlete?.id}`,
            name: fighterA.athlete?.displayName || 'Fighter 1',
            logo: fighterA.athlete?.flag?.href || '',
            record: fighterA.records?.[0]?.summary,
            winner: Boolean(fighterA.winner),
          },
          awayTeam: {
            id: `ufc-fighter-${fighterB.id || fighterB.athlete?.id}`,
            name: fighterB.athlete?.displayName || 'Fighter 2',
            logo: fighterB.athlete?.flag?.href || '',
            record: fighterB.records?.[0]?.summary,
            winner: Boolean(fighterB.winner),
          },
          score: {
            combatDetails: {
              round: state === 'pre' ? undefined : comp.status?.period || undefined,
              maxRounds,
              weightClass,
              isTitleBout: maxRounds === 5,
              winner: winnerComp?.athlete?.displayName,
              method: state === 'post' ? comp.status?.type?.detail : undefined,
            },
          },
        });
      });
    }

    return fixtures;
  }

  async getAllLiveFixtures(forceRefresh = false): Promise<IFixture[]> {
    const slate = await this.getMatchdaySlate(forceRefresh);
    return slate.live;
  }

  async getMatchdaySlate(forceRefresh = false): Promise<{
    live: IFixture[];
    upcoming: IFixture[];
    finished: IFixture[];
    all: IFixture[];
    liveCounts: Record<SportType, number>;
  }> {
    const sports: SportType[] = ['football', 'basketball', 'racing', 'cricket', 'combat'];
    const results = await Promise.allSettled(
      sports.map((s) => this.getFixtures(s, 'all', undefined, forceRefresh))
    );

    const all: IFixture[] = [];
    const liveCounts: Record<SportType, number> = {
      football: 0,
      basketball: 0,
      racing: 0,
      cricket: 0,
      combat: 0,
    };

    results.forEach((res, idx) => {
      if (res.status === 'fulfilled') {
        const sport = sports[idx];
        liveCounts[sport] = res.value.filter((f) => f.status === 'LIVE').length;
        all.push(...res.value);
      }
    });

    const sorted = sortFixtures(all);
    return {
      live: sorted.filter((f) => f.status === 'LIVE'),
      upcoming: sorted.filter((f) => f.status === 'UPCOMING'),
      finished: sorted.filter((f) => f.status === 'FINISHED'),
      all: sorted,
      liveCounts,
    };
  }

  private async getOpenF1Drivers(forceRefresh = false): Promise<any[]> {
    const cacheKey = 'openf1_latest_drivers';
    if (!forceRefresh) {
      const hit = getCached<any[]>(cacheKey);
      if (hit) return hit;
    }
    return deduped(cacheKey, async () => {
      const data = await fetchOpenF1Json<any[]>(FREE_API_ENDPOINTS.openf1.latestDrivers);
      if (Array.isArray(data) && data.length > 0) {
        return setCached(cacheKey, data, STATIC_TTL);
      }
      return [];
    });
  }

  // ==================== STANDINGS ====================
  async getStandings(
    sport: SportType,
    leagueSlug?: string,
    forceRefresh = false
  ): Promise<IStanding[]> {
    if (!this.isLiveEnabled()) {
      this.markLiveSync(false);
      return this.getFallbackStandings(sport);
    }

    const slug =
      leagueSlug ||
      (sport === 'football'
        ? 'eng.1'
        : sport === 'racing'
        ? 'f1'
        : sport === 'cricket'
        ? '19430'
        : 'default');
    const resolvedRacingSlug =
      sport === 'racing'
        ? slug === 'all' || slug === 'formula1'
          ? 'f1'
          : slug === 'nascar'
          ? 'nascar-premier'
          : slug
        : slug;
    const cacheKey = `standings_${sport}_${resolvedRacingSlug}`;
    if (!forceRefresh) {
      const hit = getCached<IStanding[]>(cacheKey);
      if (hit) return hit;
    }

    try {
      if (sport === 'football') {
        const json = await fetchJson(FREE_API_ENDPOINTS.espn.football.standings(slug));
        const children = json?.children?.length
          ? json.children
          : json?.standings?.entries?.length
          ? [{ name: json.name, standings: json.standings }]
          : [];
        const hasConferences =
          children.length > 1 &&
          children.some((c: any) => /east|west/i.test(c?.name || ''));
        const seasonLabel = json?.seasons?.[0]?.displayName || children[0]?.name || 'Current Season';

        const list: IStanding[] = [];
        children.forEach((child: any) => {
          const entries = child?.standings?.entries || [];
          const confName: IStanding['conference'] = hasConferences
            ? /west/i.test(child?.name || '')
              ? 'West'
              : 'East'
            : undefined;

          const groupRows: IStanding[] = entries.map((row: any, idx: number) => {
            const stats = row.stats || [];
            const rankStat = parseNumericStat(stats, 'rank');
            return {
              rank: rankStat || idx + 1,
              sport: 'football',
              tournamentId: `fb-${slug}`,
              teamId: `fb-team-${row.team?.id}`,
              teamName: row.team?.displayName || 'Club',
              teamLogo: row.team?.logos?.[0]?.href || '',
              played: parseNumericStat(stats, 'gamesPlayed', 'GP'),
              won: parseNumericStat(stats, 'wins', 'W'),
              drawn: parseNumericStat(stats, 'ties', 'D'),
              lost: parseNumericStat(stats, 'losses', 'L'),
              points: parseNumericStat(stats, 'points', 'P'),
              goalsFor: parseNumericStat(stats, 'pointsFor', 'F'),
              goalsAgainst: parseNumericStat(stats, 'pointsAgainst', 'A'),
              goalDiff: parseNumericStat(stats, 'pointDifferential', 'GD'),
              note: row.note?.description,
              noteColor: row.note?.color,
              seasonLabel,
              conference: confName,
              group: children.length > 1 ? child?.name : undefined,
            };
          });

          groupRows.sort((a, b) => a.rank - b.rank);
          list.push(...groupRows);
        });

        if (list.length > 0) {
          this.markLiveSync(true);
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }

      if (sport === 'basketball') {
        const json = await fetchJson(FREE_API_ENDPOINTS.espn.basketball.standings);
        const conferences = json?.children || [];
        const seasonLabel = json?.seasons?.[0]?.displayName || 'NBA Season';
        const allEntries: IStanding[] = [];

        conferences.forEach((conf: any) => {
          const confName: 'East' | 'West' = conf.name?.includes('West') ? 'West' : 'East';
          const entries = conf.standings?.entries || [];
          entries.forEach((row: any, idx: number) => {
            const stats = row.stats || [];
            const wins = parseNumericStat(stats, 'wins');
            const losses = parseNumericStat(stats, 'losses');
            const playoffSeed = parseNumericStat(stats, 'playoffSeed');

            allEntries.push({
              rank: playoffSeed || idx + 1,
              sport: 'basketball',
              tournamentId: 'nba-live',
              teamId: `nba-team-${row.team?.id}`,
              teamName: row.team?.displayName || 'Franchise',
              teamLogo: row.team?.logos?.[0]?.href || '',
              played: wins + losses,
              won: wins,
              lost: losses,
              points: wins,
              conference: confName,
              winPercent: parseDisplayStat(stats, 'winPercent'),
              gamesBehind: parseDisplayStat(stats, 'gamesBehind'),
              streak: parseDisplayStat(stats, 'streak'),
              lastTen: parseDisplayStat(stats, 'Last Ten Games', 'L10'),
              seasonLabel,
            });
          });
        });

        allEntries.sort((a, b) => a.rank - b.rank);
        if (allEntries.length > 0) {
          this.markLiveSync(true);
          return setCached(cacheKey, allEntries, STATIC_TTL);
        }
      }

      if (sport === 'racing') {
        const supported = RACING_STANDINGS_SERIES.some((s) => s.slug === resolvedRacingSlug);
        if (!supported) {
          this.markLiveSync(true);
          return [];
        }

        const isF1 = resolvedRacingSlug === 'f1';
        const [json, openf1Drivers] = await Promise.all([
          fetchJson(FREE_API_ENDPOINTS.espn.racing.standings(resolvedRacingSlug)),
          isF1 ? this.getOpenF1Drivers(forceRefresh) : Promise.resolve([]),
        ]);

        const driverEntries = json?.children?.[0]?.standings?.entries || [];
        const seriesMeta = RACING_STANDINGS_SERIES.find((s) => s.slug === resolvedRacingSlug);
        const seasonLabel =
          json?.seasons?.[0]?.displayName || seriesMeta?.name || `${new Date().getFullYear()} Championship`;
        const driverTeamMap = new Map<string, { team: string; num: number; headshot?: string }>();
        if (isF1 && Array.isArray(openf1Drivers)) {
          for (const d of openf1Drivers) {
            const nameKey = `${d.first_name || ''} ${d.last_name || ''}`.trim().toLowerCase();
            driverTeamMap.set(nameKey, {
              team: d.team_name || 'Formula 1',
              num: d.driver_number,
              headshot: d.headshot_url,
            });
            if (d.name_acronym) {
              driverTeamMap.set(String(d.name_acronym).toUpperCase(), {
                team: d.team_name || 'Formula 1',
                num: d.driver_number,
                headshot: d.headshot_url,
              });
            }
          }
        }

        if (driverEntries.length > 0) {
          const list: IStanding[] = driverEntries.map((row: any, idx: number) => {
            const stats = row.stats || [];
            const name = row.athlete?.displayName || 'Driver';
            const abbr = row.athlete?.abbreviation || name.slice(0, 3).toUpperCase();
            const matched = isF1
              ? driverTeamMap.get(name.toLowerCase()) || driverTeamMap.get(abbr.toUpperCase())
              : undefined;
            const played = stats.filter((s: any) => s.played === true).length;
            const wins = isF1 ? stats.filter((s: any) => s.played === true && Number(s.value) >= 25).length : 0;
            const podiums = isF1 ? stats.filter((s: any) => s.played === true && Number(s.value) >= 15).length : 0;

            return {
              rank: parseNumericStat(stats, 'rank') || idx + 1,
              sport: 'racing',
              tournamentId: `racing-${resolvedRacingSlug}`,
              teamId: matched?.team?.toLowerCase().replace(/\s+/g, '_') || resolvedRacingSlug,
              teamName: name,
              teamLogo: row.athlete?.flag?.href || '',
              played,
              won: wins,
              lost: Math.max(0, played - wins),
              points: parseNumericStat(stats, 'championshipPts', 'PTS'),
              driverCode: abbr,
              driverNumber: matched?.num,
              constructorName: matched?.team || seriesMeta?.shortName || 'Motorsport',
              wins,
              podiums,
              headshot: matched?.headshot,
              seasonLabel,
            };
          });
          this.markLiveSync(true);
          return setCached(cacheKey, list, STATIC_TTL);
        }
        return [];
      }

      if (sport === 'cricket') {
        const json = await fetchJson(FREE_API_ENDPOINTS.espn.cricket.standings(slug));
        const entries = json?.children?.[0]?.standings?.entries || [];
        const leagueMeta = CRICKET_STANDINGS_LEAGUES.find((c) => c.id === slug);
        const seasonLabel = json?.seasons?.[0]?.displayName || leagueMeta?.name || 'Standings';

        if (entries.length > 0) {
          const list: IStanding[] = entries.map((row: any, idx: number) => {
            const stats = row.stats || [];
            const nrrVal = parseNumericStat(stats, 'netrr', 'nrr', 'NRR');
            return {
              rank: parseNumericStat(stats, 'rank') || idx + 1,
              sport: 'cricket',
              tournamentId: `cric-${slug}`,
              teamId: `cric-team-${row.team?.id || idx}`,
              teamName: row.team?.displayName || 'Team',
              teamLogo: row.team?.logos?.[0]?.href || '',
              played: parseNumericStat(stats, 'matchesPlayed'),
              won: parseNumericStat(stats, 'matchesWon'),
              drawn: parseNumericStat(stats, 'matchesDraw'),
              lost: parseNumericStat(stats, 'matchesLost'),
              points: parseNumericStat(stats, 'matchPoints', 'points'),
              nrr: nrrVal || undefined,
              division: leagueMeta?.shortName || json?.abbreviation || 'Cricket',
              seasonLabel,
            };
          });
          this.markLiveSync(true);
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }

      if (sport === 'combat') {
        const divisions = await this.getCombatRankings(forceRefresh);
        if (divisions.length > 0) {
          this.markLiveSync(true);
          return setCached(cacheKey, divisions[0].entries, STATIC_TTL);
        }
      }
    } catch (e) {
      console.warn(`[SportsService] Standings error for ${sport}:`, e);
    }

    if (sport === 'racing' && resolvedRacingSlug !== 'f1') {
      return [];
    }

    this.markLiveSync(false);
    return this.getFallbackStandings(sport);
  }

  private getFallbackStandings(sport: SportType): IStanding[] {
    switch (sport) {
      case 'football': return FOOTBALL_STANDINGS;
      case 'basketball': return BASKETBALL_STANDINGS;
      case 'racing': return F1_STANDINGS;
      case 'cricket': return CRICKET_STANDINGS;
      case 'combat': return COMBAT_STANDINGS;
      default: return [];
    }
  }

  async getCombatRankings(forceRefresh = false): Promise<CombatDivisionRanking[]> {
    if (!this.isLiveEnabled()) {
      return [
        {
          id: 'p4p-demo',
          name: "UFC Men's Pound-for-Pound (Demo)",
          entries: COMBAT_STANDINGS,
        },
      ];
    }

    const cacheKey = 'combat_divisions_rankings';
    if (!forceRefresh) {
      const hit = getCached<CombatDivisionRanking[]>(cacheKey);
      if (hit) return hit;
    }

    const json = await fetchJson(FREE_API_ENDPOINTS.espn.combat.ufcRankings);
    const rankings = json?.rankings || [];
    if (rankings.length > 0) {
      const divisions: CombatDivisionRanking[] = rankings
        .filter((r: any) => Array.isArray(r.ranks) && r.ranks.length > 0)
        .map((r: any) => ({
          id: String(r.id || r.name),
          name: r.name || 'Division Rankings',
          entries: r.ranks.map((item: any) => {
            const ath = item.athlete || {};
            const recordStr = item.recordSummary || '';
            const parts = recordStr.split('-').map((n: string) => Number(n));
            const won = !isNaN(parts[0]) ? parts[0] : 0;
            const lost = !isNaN(parts[1]) ? parts[1] : 0;
            const drawn = !isNaN(parts[2]) ? parts[2] : 0;
            return {
              rank: Number(item.current) || 1,
              sport: 'combat' as SportType,
              tournamentId: String(r.id || 'ufc'),
              teamId: `ufc-ath-${ath.id}`,
              athleteId: String(ath.id || ''),
              teamName: ath.displayName || 'Fighter',
              teamLogo: ath.flag || '',
              headshot: ath.headshot,
              played: won + lost + drawn,
              won,
              lost,
              drawn,
              points: Number(item.points) || 0,
              division: ath.nickname ? `"${ath.nickname}" • ${recordStr}` : recordStr,
              isChampion: Boolean(item.hasAccolade) || item.current === 1,
              defenses: Number(item.defenses) || 0,
              trend: item.trend || '-',
              streak: item.defenses > 0 ? `${item.defenses} Title Def.` : recordStr,
              seasonLabel: r.name,
            };
          }),
        }));

      if (divisions.length > 0) {
        this.markLiveSync(true);
        return setCached(cacheKey, divisions, STATIC_TTL);
      }
    }

    return [
      {
        id: 'p4p-fallback',
        name: "UFC Men's Pound-for-Pound",
        entries: COMBAT_STANDINGS,
      },
    ];
  }

  // ==================== FORMULA 1 CONSTRUCTORS & LIVE SESSION TELEMETRY ====================
  async getF1ConstructorStandings(forceRefresh = false): Promise<F1ConstructorStanding[]> {
    if (!this.isLiveEnabled()) return F1_CONSTRUCTOR_STANDINGS;

    const cacheKey = 'f1_constructors_standings';
    if (!forceRefresh) {
      const hit = getCached<F1ConstructorStanding[]>(cacheKey);
      if (hit) return hit;
    }

    try {
      const [json, openf1Drivers] = await Promise.all([
        fetchJson(FREE_API_ENDPOINTS.espn.racing.standings('f1')),
        this.getOpenF1Drivers(forceRefresh),
      ]);
      const constructorEntries = json?.children?.[1]?.standings?.entries || [];
      if (constructorEntries.length > 0) {
        const driversByTeam = new Map<string, string[]>();
        if (Array.isArray(openf1Drivers)) {
          const seen = new Set<number>();
          for (const d of openf1Drivers) {
            if (seen.has(d.driver_number)) continue;
            seen.add(d.driver_number);
            const tKey = (d.team_name || '').toLowerCase();
            const list = driversByTeam.get(tKey) || [];
            list.push(`${d.first_name?.[0] || ''}. ${d.last_name || d.full_name}`);
            driversByTeam.set(tKey, list);
          }
        }

        const list: F1ConstructorStanding[] = constructorEntries.map((row: any, idx: number) => {
          const stats = row.stats || [];
          const teamName = row.team?.displayName || row.team?.name || 'Constructor';
          const fallbackMeta = F1_CONSTRUCTOR_STANDINGS.find(
            (c) =>
              c.name.toLowerCase().includes(teamName.toLowerCase()) ||
              c.shortName.toLowerCase().includes(teamName.toLowerCase())
          );

          let pairedDrivers = fallbackMeta?.drivers || '';
          for (const [k, drvList] of driversByTeam.entries()) {
            if (k.includes(teamName.toLowerCase()) || teamName.toLowerCase().includes(k)) {
              pairedDrivers = drvList.slice(0, 2).join(' & ');
              break;
            }
          }

          const played = stats.filter((s: any) => s.played === true);
          const wins = played.filter((s: any) => Number(s.value) >= 25).length;

          return {
            rank: parseNumericStat(stats, 'rank') || idx + 1,
            name: teamName,
            shortName: row.team?.shortDisplayName || teamName,
            color: getConstructorColor(teamName, row.team?.color),
            logo: fallbackMeta?.logo || 'https://a.espncdn.com/combiner/i?img=/i/teamlogos/leagues/500/f1.png',
            engine: fallbackMeta?.engine || 'FIA Power Unit',
            points: parseNumericStat(stats, 'points', 'PTS'),
            wins,
            podiums: fallbackMeta?.podiums || 0,
            drivers: pairedDrivers || 'Official Lineup',
          };
        });

        this.markLiveSync(true);
        return setCached(cacheKey, list, STATIC_TTL);
      }
    } catch (e) {
      console.warn('[SportsService] F1 constructor standings error:', e);
    }

    return F1_CONSTRUCTOR_STANDINGS;
  }

  private flattenEspnStats(statJson: any): Record<string, { value: number; displayValue: string }> {
    const map: Record<string, { value: number; displayValue: string }> = {};
    for (const cat of statJson?.splits?.categories || []) {
      for (const s of cat?.stats || []) {
        if (s?.name) {
          map[String(s.name)] = {
            value: Number(s.value),
            displayValue: String(s.displayValue ?? ''),
          };
        }
      }
    }
    return map;
  }

  private async fetchCircuitGeoJsonOutline(
    circuitName: string,
    cityOrLocation = '',
    country = ''
  ): Promise<{ points: IF1TrackPoint[]; lengthMeters?: number }> {
    const cacheKey = 'f1_circuits_geojson_v1';
    let collection = getCached<any>(cacheKey);
    if (!collection) {
      collection = await fetchJson<any>(FREE_API_ENDPOINTS.f1CircuitsGeoJson, 9000);
      if (collection?.features) {
        setCached(cacheKey, collection, STATIC_TTL * 12);
      }
    }
    const features: any[] = collection?.features || [];
    if (features.length === 0) return { points: [] };

    const aliases: Record<string, string[]> = {
      lusail: ['losail', 'lusail', 'qatar'],
      sakhir: ['bahrain', 'sakhir'],
      monaco: ['monte carlo', 'monaco'],
      spa: ['spa', 'francorchamps'],
      monza: ['monza'],
      silverstone: ['silverstone'],
      suzuka: ['suzuka'],
      interlagos: ['sao paulo', 'interlagos', 'carlos pace'],
      yas: ['yas marina', 'abu dhabi'],
      marina: ['marina bay', 'singapore'],
      melbourne: ['albert park', 'melbourne'],
      las: ['las vegas'],
      austin: ['americas', 'austin'],
      montreal: ['gilles villeneuve', 'montreal'],
      zandvoort: ['zandvoort'],
      jeddah: ['jeddah'],
      baku: ['baku', 'baki'],
      shanghai: ['shanghai'],
      imola: ['imola', 'enzo'],
      barcelona: ['catalunya', 'barcelona'],
      spielberg: ['red bull ring', 'spielberg'],
      budapest: ['hungaroring', 'budapest'],
      mexico: ['rodriguez', 'mexico'],
      miami: ['miami'],
      madrid: ['madrid'],
    };

    const normalizeText = (v: string) =>
      v
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

    const rawNeedles = normalizeText([circuitName, cityOrLocation, country].join(' '));
    const extraTokens: string[] = [];
    for (const [k, vals] of Object.entries(aliases)) {
      if (rawNeedles.includes(k) || vals.some((v) => rawNeedles.includes(v))) {
        extraTokens.push(...vals);
      }
    }

    let match = features.find((f) => {
      const hay = normalizeText(`${f.properties?.Location || ''} ${f.properties?.Name || ''}`);
      const loc = normalizeText(String(f.properties?.Location || ''));
      if (loc && rawNeedles.includes(loc)) return true;
      return extraTokens.some((tok) => hay.includes(tok));
    });

    if (!match) {
      const needleWords = rawNeedles
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length >= 4 && !['circuit', 'international', 'grand', 'prix', 'street', 'track', 'autodromo'].includes(w));
      match = features.find((f) => {
        const hay = normalizeText(`${f.properties?.Location || ''} ${f.properties?.Name || ''}`);
        return needleWords.some((w) => hay.includes(w));
      });
    }

    const coords: number[][] = match?.geometry?.coordinates || [];
    if (coords.length < 4) return { points: [] };

    const avgLng =
      coords.reduce((sum, c) => sum + (Number(c[0]) || 0), 0) / coords.length;
    const avgLat =
      coords.reduce((sum, c) => sum + (Number(c[1]) || 0), 0) / coords.length;
    const cosLat = Math.cos((avgLat * Math.PI) / 180) || 1;
    const METERS_PER_DEG = 111320;
    const points: IF1TrackPoint[] = coords.map((c) => ({
      x: (Number(c[0]) - avgLng) * cosLat * METERS_PER_DEG,
      y: (Number(c[1]) - avgLat) * METERS_PER_DEG,
    }));

    return {
      points,
      lengthMeters: Number(match?.properties?.length) || undefined,
    };
  }

  async getF1CircuitMapByQuery(
    circuitName: string,
    cityOrLocation = '',
    country = ''
  ): Promise<{ points: IF1TrackPoint[]; lengthMeters?: number }> {
    return this.fetchCircuitGeoJsonOutline(circuitName, cityOrLocation, country);
  }

  private async getEspnQualiBenchmarks(
    evId: string,
    comps: any[]
  ): Promise<Map<string, { qualiBest?: string; qualiDetail?: string }>> {
    const out = new Map<string, { qualiBest?: string; qualiDetail?: string }>();
    const benchComp =
      comps.find(
        (c: any) =>
          c.status?.type?.state === 'post' &&
          /qual/i.test(String(c.type?.text || c.type?.abbreviation || '')) &&
          !/sprint/i.test(String(c.type?.text || c.type?.abbreviation || ''))
      ) ||
      [...comps].reverse().find((c: any) => c.status?.type?.state === 'post');

    if (!benchComp?.id) return out;
    const cacheKey = `espn_f1_bench_${evId}_${benchComp.id}`;
    const hit = getCached<[string, { qualiBest?: string; qualiDetail?: string }][]>(cacheKey);
    if (hit) return new Map(hit);

    const benchComps = await fetchJson<any>(
      `https://sports.core.api.espn.com/v2/sports/racing/leagues/f1/events/${evId}/competitions/${benchComp.id}/competitors?limit=25`,
      5000
    );
    const items: any[] = benchComps?.items || [];
    if (items.length === 0) return out;

    const entries = await Promise.all(
      items.map(async (item) => {
        const statJson = await fetchJson<any>(
          `https://sports.core.api.espn.com/v2/sports/racing/leagues/f1/events/${evId}/competitions/${benchComp.id}/competitors/${item.id}/statistics`,
          5000
        );
        const s = this.flattenEspnStats(statJson);
        const parts = [
          Number(s.qual1TimeMS?.value) > 0 ? `Q1 ${s.qual1TimeMS.displayValue}` : '',
          Number(s.qual2TimeMS?.value) > 0 ? `Q2 ${s.qual2TimeMS.displayValue}` : '',
          Number(s.qual3TimeMS?.value) > 0 ? `Q3 ${s.qual3TimeMS.displayValue}` : '',
        ].filter(Boolean);
        const bestTime =
          Number(s.totalTime?.value) > 0 && s.totalTime?.displayValue
            ? s.totalTime.displayValue
            : Number(s.qual3TimeMS?.value) > 0
            ? s.qual3TimeMS.displayValue
            : Number(s.qual2TimeMS?.value) > 0
            ? s.qual2TimeMS.displayValue
            : Number(s.qual1TimeMS?.value) > 0
            ? s.qual1TimeMS.displayValue
            : undefined;
        return [
          String(item.id),
          {
            qualiBest: bestTime,
            qualiDetail:
              parts.length > 0
                ? parts.join(' · ')
                : bestTime
                ? `${benchComp.type?.abbreviation || 'Session'} ${bestTime}`
                : undefined,
          },
        ] as [string, { qualiBest?: string; qualiDetail?: string }];
      })
    );

    const validEntries = entries.filter(([, v]) => Boolean(v.qualiBest));
    if (validEntries.length > 0) {
      setCached(cacheKey, validEntries, STATIC_TTL * 6);
    }
    return new Map(entries);
  }

  private async getEspnLiveRaceTelemetryFallback(openf1Restricted: boolean): Promise<IF1SessionTelemetry | null> {
    try {
      const [sb, standings] = await Promise.all([
        fetchJson<any>(FREE_API_ENDPOINTS.espn.racing.latestScoreboard('f1')),
        this.getStandings('racing', 'f1').catch(() => [] as IStanding[]),
      ]);
      const ev = sb?.events?.[0];
      const comps = ev?.competitions || [];
      if (comps.length === 0) return null;

      const comp =
        comps.find((c: any) => c.status?.type?.state === 'in') ||
        [...comps].reverse().find((c: any) => c.status?.type?.state === 'post') ||
        comps[comps.length - 1];

      const circuitName = ev?.circuit?.fullName || ev?.shortName || ev?.name || 'Formula 1 Circuit';
      const city = ev?.circuit?.address?.city || '';
      const country = ev?.circuit?.address?.country || '';

      // Pull live track flag, full core competitor list, qualifying benchmark times & real GeoJSON circuit outline
      const [coreStatus, coreComps, qualiMap, geoOutline] = await Promise.all([
        ev?.id && comp?.id
          ? fetchJson<any>(
              `https://sports.core.api.espn.com/v2/sports/racing/leagues/f1/events/${ev.id}/competitions/${comp.id}/status`,
              5000
            )
          : Promise.resolve(null),
        ev?.id && comp?.id
          ? fetchJson<any>(
              `https://sports.core.api.espn.com/v2/sports/racing/leagues/f1/events/${ev.id}/competitions/${comp.id}/competitors?limit=25`,
              5000
            )
          : Promise.resolve(null),
        ev?.id ? this.getEspnQualiBenchmarks(String(ev.id), comps) : Promise.resolve(new Map()),
        this.fetchCircuitGeoJsonOutline(circuitName, city, country),
      ]);

      const state = comp?.status?.type?.state;
      const status: IF1SessionTelemetry['status'] =
        state === 'in' ? 'LIVE' : state === 'post' ? 'COMPLETED' : 'UPCOMING';
      const currentLap = Number(coreStatus?.period || comp?.status?.period) || 0;
      const trackFlag = typeof coreStatus?.flag === 'string' ? coreStatus.flag : undefined;

      const standingByName = new Map(
        standings.map((s) => [s.teamName.toLowerCase(), s])
      );
      const standingByNum = new Map(
        standings
          .filter((s) => typeof s.driverNumber === 'number')
          .map((s) => [s.driverNumber as number, s])
      );
      const siteCompById = new Map<string, any>();
      for (const sc of comp?.competitors || []) {
        if (sc?.id) siteCompById.set(String(sc.id), sc);
      }

      const coreItems: any[] = coreComps?.items || [];
      const baseList: any[] =
        coreItems.length > 0 ? coreItems : comp?.competitors || [];
      if (baseList.length === 0) return null;

      // Fetch live per-driver timing/gap/pits/status in parallel from CORS-open ESPN Core
      const driverLiveDetails =
        ev?.id && comp?.id && coreItems.length > 0
          ? await Promise.all(
              coreItems.map(async (item: any) => {
                const [stRes, statRes] = await Promise.all([
                  fetchJson<any>(
                    `https://sports.core.api.espn.com/v2/sports/racing/leagues/f1/events/${ev.id}/competitions/${comp.id}/competitors/${item.id}/status`,
                    5000
                  ),
                  fetchJson<any>(
                    `https://sports.core.api.espn.com/v2/sports/racing/leagues/f1/events/${ev.id}/competitions/${comp.id}/competitors/${item.id}/statistics`,
                    5000
                  ),
                ]);
                return {
                  id: String(item.id),
                  statusDisplay: stRes?.displayValue as string | undefined,
                  statusName: stRes?.type?.name as string | undefined,
                  stats: this.flattenEspnStats(statRes),
                };
              })
            )
          : [];
      const liveDetailById = new Map(driverLiveDetails.map((d) => [d.id, d]));

      interface IntermediateEspnRow {
        row: IF1TimingRow;
        gapMs?: number;
        lapped: boolean;
      }

      const intermediate: IntermediateEspnRow[] = baseList.map((item: any, idx: number) => {
        const idStr = String(item.id || idx);
        const siteEntry = siteCompById.get(idStr);
        const detail = liveDetailById.get(idStr);
        const stats = detail?.stats || {};
        const quali = qualiMap.get(idStr);

        const carNum = Number(item?.vehicle?.number) || 0;
        const standingFromNum = carNum > 0 ? standingByNum.get(carNum) : undefined;
        const name =
          siteEntry?.athlete?.displayName ||
          item?.athlete?.displayName ||
          standingFromNum?.teamName ||
          `Driver #${carNum || idx + 1}`;
        const st = standingByName.get(name.toLowerCase()) || standingFromNum;
        const code =
          st?.driverCode ||
          siteEntry?.athlete?.shortName?.split(' ').pop()?.slice(0, 3).toUpperCase() ||
          name.slice(0, 3).toUpperCase();
        const teamName = item?.vehicle?.manufacturer || st?.constructorName || 'Formula 1';
        const teamColor = getConstructorColor(teamName, item?.vehicle?.teamColor);

        const pos =
          Number(stats.position?.value || stats.place?.value || item.order || siteEntry?.order) ||
          idx + 1;
        const startPosRaw = Number(item?.startOrder || stats.pole?.value);
        const startPos = !isNaN(startPosRaw) && startPosRaw > 0 ? startPosRaw : undefined;
        const gridDelta = startPos !== undefined ? startPos - pos : undefined;

        const driverLaps = Number(stats.lapsCompleted?.value) || currentLap;
        const pitStops =
          stats.pitsTaken?.value !== undefined && !isNaN(Number(stats.pitsTaken.value))
            ? Number(stats.pitsTaken.value)
            : undefined;
        const lapsLead =
          stats.lapsLead?.value !== undefined && !isNaN(Number(stats.lapsLead.value))
            ? Number(stats.lapsLead.value)
            : undefined;

        const statusLabel = detail?.statusDisplay;
        const dnf = Boolean(
          detail?.statusName === 'STATUS_RETIRED' ||
            detail?.statusName === 'STATUS_OUT' ||
            /retired|dnf|accident|crash|dsq|withdrawn/i.test(String(statusLabel || ''))
        );
        const lapsBehindRaw =
          stats.lapsBehind?.value ?? stats.behindLaps?.value;
        const lapsBehind =
          lapsBehindRaw !== undefined && !isNaN(Number(lapsBehindRaw)) && Number(lapsBehindRaw) > 0
            ? Number(lapsBehindRaw)
            : 0;

        const gapMs =
          stats.gapToLeader?.value !== undefined &&
          !isNaN(Number(stats.gapToLeader.value)) &&
          Number(stats.gapToLeader.value) > 0
            ? Number(stats.gapToLeader.value)
            : undefined;
        const gapDisplay = stats.gapToLeader?.displayValue?.trim();
        const totalTimeDisplay =
          Number(stats.totalTime?.value) > 0 && stats.totalTime?.displayValue
            ? stats.totalTime.displayValue
            : undefined;

        let gapLabel: string;
        if (dnf) {
          gapLabel = `OUT${driverLaps > 0 ? ` (L${driverLaps})` : ''}`;
        } else if (gapDisplay && pos > 1) {
          gapLabel = gapDisplay.startsWith('+') ? gapDisplay : `+${gapDisplay}`;
        } else if (lapsBehind > 0) {
          gapLabel = `+${lapsBehind}L`;
        } else if (pos === 1) {
          gapLabel = state === 'in' ? 'LEADER' : totalTimeDisplay || 'WINNER';
        } else if (totalTimeDisplay) {
          gapLabel = totalTimeDisplay;
        } else {
          gapLabel = state === 'in' ? 'RUNNING' : 'FINAL';
        }

        return {
          row: {
            pos,
            driverNumber: carNum || st?.driverNumber || pos,
            code,
            name,
            team: teamName,
            teamColor,
            headshot: st?.headshot || siteEntry?.athlete?.flag?.href,
            gap: gapLabel,
            bestLap: !/race|sprint/i.test(String(comp?.type?.text || '')) ? totalTimeDisplay : undefined,
            laps: driverLaps,
            currentLap: driverLaps || undefined,
            pitStops,
            lapsLead,
            startPos,
            gridDelta,
            statusLabel: statusLabel || (state === 'in' ? 'On Track' : 'Finished'),
            qualiBest: quali?.qualiBest,
            qualiDetail: quali?.qualiDetail,
            dnf,
          },
          gapMs,
          lapped: lapsBehind > 0,
        };
      });

      intermediate.sort((a, b) => a.row.pos - b.row.pos);

      const rows: IF1TimingRow[] = intermediate.map((entry, idx) => {
        if (idx === 0 || entry.row.dnf || entry.lapped || typeof entry.gapMs !== 'number') {
          return entry.row;
        }
        const prev = intermediate[idx - 1];
        let deltaMs: number | undefined;
        if (idx === 1 || prev.row.pos === 1) {
          deltaMs = entry.gapMs;
        } else if (!prev.row.dnf && !prev.lapped && typeof prev.gapMs === 'number') {
          deltaMs = Math.max(0, entry.gapMs - prev.gapMs);
        }
        const formattedInt =
          deltaMs !== undefined
            ? deltaMs >= 60000
              ? formatF1LapTime(deltaMs / 1000)
              : (deltaMs / 1000).toFixed(3)
            : undefined;
        return {
          ...entry.row,
          interval: formattedInt ? `+${formattedInt}` : undefined,
        };
      });

      const telemetry: IF1SessionTelemetry = {
        sessionKey: Number(comp?.id || ev?.id || 0),
        sessionName: comp?.type?.text || comp?.type?.abbreviation || 'Race',
        sessionType: comp?.type?.abbreviation || 'Race',
        circuit: circuitName,
        country,
        dateStart: comp?.date || ev?.date || new Date().toISOString(),
        dateEnd: ev?.endDate || ev?.date || new Date().toISOString(),
        status,
        updatedAt: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        trackOutline: geoOutline.points,
        trackLengthMeters: geoOutline.lengthMeters,
        trackFlag,
        carPositions: [],
        restricted: openf1Restricted,
        timingSource: 'espn',
        rows,
      };
      this.markLiveSync(true);
      return telemetry;
    } catch {
      return null;
    }
  }

  async getF1LatestSessionTelemetry(forceRefresh = false): Promise<IF1SessionTelemetry | null> {
    if (!this.isLiveEnabled()) return null;

    const cacheKey = 'f1_latest_session_telemetry';
    if (!forceRefresh) {
      const hit = getCached<IF1SessionTelemetry | null>(cacheKey);
      if (hit) return hit;
    }

    return deduped(cacheKey, async () => {
      try {
        const sessRes = await fetchOpenF1StatusJson<any[]>(FREE_API_ENDPOINTS.openf1.latestSession);
        const session = Array.isArray(sessRes.data) ? sessRes.data[0] : null;
        if (sessRes.status === 401 || sessRes.status === 403 || !session) {
          const fallback = await this.getEspnLiveRaceTelemetryFallback(
            sessRes.status === 401 || sessRes.status === 403
          );
          if (fallback) {
            return setCached(cacheKey, fallback, fallback.status === 'LIVE' ? 12000 : SCOREBOARD_TTL);
          }
          return null;
        }

        const sessionKey = Number(session.session_key);
        const isRaceSession = /race|sprint/i.test(String(session.session_name || ''));
        const now = Date.now();
        const startMs = new Date(session.date_start).getTime();
        const endMs = new Date(session.date_end).getTime();
        const status: IF1SessionTelemetry['status'] =
          now >= startMs && now <= endMs ? 'LIVE' : now > endMs ? 'COMPLETED' : 'UPCOMING';

        // Cache session driver list per sessionKey so live refreshes stay lean
        const driversCacheKey = `openf1_drivers_${sessionKey}`;
        let drivers = getCached<any[]>(driversCacheKey);
        if (!drivers) {
          drivers = await fetchOpenF1Json<any[]>(FREE_API_ENDPOINTS.openf1.drivers(sessionKey));
          if (Array.isArray(drivers) && drivers.length > 0) {
            setCached(driversCacheKey, drivers, STATIC_TTL * 6);
          }
        }

        const lapsRes = await fetchOpenF1StatusJson<any[]>(FREE_API_ENDPOINTS.openf1.laps(sessionKey));
        const stints = await fetchOpenF1Json<any[]>(FREE_API_ENDPOINTS.openf1.stints(sessionKey));
        const results = await fetchOpenF1Json<any[]>(FREE_API_ENDPOINTS.openf1.sessionResult(sessionKey));

        const restricted = lapsRes.status === 401 || lapsRes.status === 403;
        const laps = Array.isArray(lapsRes.data) ? lapsRes.data : [];

        // During ongoing live sessions, session_result is empty; pull live positions & intervals
        const needLiveOrder = status === 'LIVE' || !Array.isArray(results) || results.length === 0;
        const positions = needLiveOrder
          ? await fetchOpenF1Json<any[]>(FREE_API_ENDPOINTS.openf1.position(sessionKey))
          : null;
        const intervals =
          isRaceSession && !restricted
            ? await fetchOpenF1Json<any[]>(FREE_API_ENDPOINTS.openf1.intervals(sessionKey))
            : null;

        const driverMap = new Map<number, any>();
        if (Array.isArray(drivers)) {
          for (const d of drivers) {
            driverMap.set(Number(d.driver_number), d);
          }
        }

        const stintMap = new Map<number, any>();
        if (Array.isArray(stints)) {
          for (const s of stints) {
            const num = Number(s.driver_number);
            const existing = stintMap.get(num);
            if (!existing || Number(s.stint_number) > Number(existing.stint_number)) {
              stintMap.set(num, s);
            }
          }
        }

        const livePosMap = new Map<number, number>();
        if (Array.isArray(positions)) {
          for (const p of positions) {
            livePosMap.set(Number(p.driver_number), Number(p.position));
          }
        }

        const intervalMap = new Map<number, { gap?: number | string; interval?: number | string }>();
        if (Array.isArray(intervals)) {
          for (const iv of intervals) {
            intervalMap.set(Number(iv.driver_number), {
              gap: iv.gap_to_leader,
              interval: iv.interval,
            });
          }
        }

        // Aggregate session & per-driver lap + sector telemetry
        let sessionBestLap: number | undefined;
        let fastestLapDriverNumber: number | undefined;
        let sessionBestS1: number | undefined;
        let sessionBestS2: number | undefined;
        let sessionBestS3: number | undefined;

        const driverLapsMap = new Map<number, any[]>();
        for (const l of laps) {
          const num = Number(l.driver_number);
          const list = driverLapsMap.get(num) || [];
          list.push(l);
          driverLapsMap.set(num, list);

          if (!l.is_pit_out_lap) {
            if (typeof l.lap_duration === 'number' && l.lap_duration > 0) {
              if (sessionBestLap === undefined || l.lap_duration < sessionBestLap) {
                sessionBestLap = l.lap_duration;
                fastestLapDriverNumber = num;
              }
            }
            if (typeof l.duration_sector_1 === 'number' && l.duration_sector_1 > 0) {
              if (sessionBestS1 === undefined || l.duration_sector_1 < sessionBestS1) {
                sessionBestS1 = l.duration_sector_1;
              }
            }
            if (typeof l.duration_sector_2 === 'number' && l.duration_sector_2 > 0) {
              if (sessionBestS2 === undefined || l.duration_sector_2 < sessionBestS2) {
                sessionBestS2 = l.duration_sector_2;
              }
            }
            if (typeof l.duration_sector_3 === 'number' && l.duration_sector_3 > 0) {
              if (sessionBestS3 === undefined || l.duration_sector_3 < sessionBestS3) {
                sessionBestS3 = l.duration_sector_3;
              }
            }
          }
        }

        const resultMap = new Map<number, any>();
        if (Array.isArray(results)) {
          for (const r of results) {
            resultMap.set(Number(r.driver_number), r);
          }
        }

        const allDriverNums = new Set<number>([
          ...Array.from(resultMap.keys()),
          ...Array.from(livePosMap.keys()),
          ...Array.from(driverLapsMap.keys()),
          ...Array.from(driverMap.keys()),
        ]);

        if (allDriverNums.size === 0) {
          const fallback = await this.getEspnLiveRaceTelemetryFallback(restricted);
          if (fallback) {
            return setCached(cacheKey, fallback, fallback.status === 'LIVE' ? 12000 : SCOREBOARD_TTL);
          }
          return null;
        }

        const unsortedRows: IF1TimingRow[] = Array.from(allDriverNums).map((num) => {
          const r = resultMap.get(num);
          const drv = driverMap.get(num) || {};
          const stint = stintMap.get(num);
          const dlaps = [...(driverLapsMap.get(num) || [])].sort(
            (a, b) => (Number(a.lap_number) || 0) - (Number(b.lap_number) || 0)
          );

          let pbLap: number | undefined;
          let pbS1: number | undefined;
          let pbS2: number | undefined;
          let pbS3: number | undefined;
          let lastCompletedLap: any = null;

          for (const l of dlaps) {
            if (typeof l.lap_duration === 'number' && l.lap_duration > 0) {
              lastCompletedLap = l;
              if (!l.is_pit_out_lap && (pbLap === undefined || l.lap_duration < pbLap)) {
                pbLap = l.lap_duration;
              }
            }
            if (!l.is_pit_out_lap) {
              if (typeof l.duration_sector_1 === 'number' && l.duration_sector_1 > 0) {
                if (pbS1 === undefined || l.duration_sector_1 < pbS1) pbS1 = l.duration_sector_1;
              }
              if (typeof l.duration_sector_2 === 'number' && l.duration_sector_2 > 0) {
                if (pbS2 === undefined || l.duration_sector_2 < pbS2) pbS2 = l.duration_sector_2;
              }
              if (typeof l.duration_sector_3 === 'number' && l.duration_sector_3 > 0) {
                if (pbS3 === undefined || l.duration_sector_3 < pbS3) pbS3 = l.duration_sector_3;
              }
            }
          }

          const latestLap = dlaps[dlaps.length - 1] || null;
          // If a driver just started a fresh lap with no sector split yet, hold previous completed lap sectors
          const activeLapForSectors =
            latestLap &&
            (latestLap.duration_sector_1 || latestLap.duration_sector_2 || latestLap.duration_sector_3)
              ? latestLap
              : lastCompletedLap;
          const isInLap =
            Boolean(latestLap && latestLap.lap_duration == null && (latestLap.duration_sector_1 || latestLap.duration_sector_2));

          const s1 = buildSectorCell(activeLapForSectors?.duration_sector_1, pbS1, sessionBestS1);
          const s2 = buildSectorCell(activeLapForSectors?.duration_sector_2, pbS2, sessionBestS2);
          const s3 = buildSectorCell(activeLapForSectors?.duration_sector_3, pbS3, sessionBestS3);

          const bestS1 = buildSectorCell(pbS1, pbS1, sessionBestS1);
          const bestS2 = buildSectorCell(pbS2, pbS2, sessionBestS2);
          const bestS3 = buildSectorCell(pbS3, pbS3, sessionBestS3);

          const lastLapSec =
            typeof lastCompletedLap?.lap_duration === 'number' ? lastCompletedLap.lap_duration : undefined;
          const rawDuration = Array.isArray(r?.duration)
            ? [...r.duration].reverse().find((x) => typeof x === 'number' && Number.isFinite(x))
            : typeof r?.duration === 'number' && Number.isFinite(r.duration)
            ? r.duration
            : undefined;
          const rawGap = Array.isArray(r?.gap_to_leader)
            ? [...r.gap_to_leader].reverse().find((x) => x !== null && x !== undefined)
            : r?.gap_to_leader;

          const bestLapSec =
            pbLap ?? (!isRaceSession && typeof rawDuration === 'number' ? rawDuration : undefined);

          const iv = intervalMap.get(num);
          const pos =
            (r?.position != null ? Number(r.position) : undefined) ??
            livePosMap.get(num) ??
            99;

          const compoundRaw = String(stint?.compound || '').toUpperCase();
          const tyre = compoundRaw ? compoundRaw[0] : undefined;
          const completedLapsCount =
            Number(r?.number_of_laps) || Number(lastCompletedLap?.lap_number) || 0;
          const currentLapNum = Number(latestLap?.lap_number) || completedLapsCount;

          let gapStr = '—';
          if (r?.dns) gapStr = 'DNS';
          else if (r?.dnf) gapStr = 'DNF';
          else if (r?.dsq) gapStr = 'DSQ';
          else if (pos === 1) {
            gapStr = isRaceSession ? 'LEADER' : formatF1LapTime(bestLapSec || rawDuration) || 'P1';
          } else if (iv?.gap !== undefined && iv.gap !== null) {
            gapStr =
              typeof iv.gap === 'number' && Number.isFinite(iv.gap)
                ? `+${iv.gap.toFixed(3)}s`
                : String(iv.gap);
          } else if (typeof rawGap === 'number' && Number.isFinite(rawGap) && rawGap > 0) {
            gapStr = `+${rawGap.toFixed(3)}s`;
          } else if (typeof rawGap === 'string' && rawGap.trim()) {
            gapStr = rawGap;
          } else if (!isRaceSession && bestLapSec && sessionBestLap) {
            const diff = bestLapSec - sessionBestLap;
            gapStr = diff > 0 ? `+${diff.toFixed(3)}s` : 'P1';
          }

          let intervalStr: string | undefined;
          if (iv?.interval !== undefined && iv.interval !== null) {
            intervalStr =
              typeof iv.interval === 'number' && Number.isFinite(iv.interval)
                ? `+${iv.interval.toFixed(3)}`
                : String(iv.interval);
          }

          const teamName = drv.team_name || 'Formula 1';
          return {
            pos,
            driverNumber: num,
            code: drv.name_acronym || String(num),
            name:
              drv.full_name ||
              `${drv.first_name || ''} ${drv.last_name || ''}`.trim() ||
              `Car #${num}`,
            team: teamName,
            teamColor: getConstructorColor(teamName, drv.team_colour),
            headshot: drv.headshot_url,
            gap: gapStr,
            interval: intervalStr,
            duration: formatLapDuration(rawDuration) || formatF1LapTime(bestLapSec),
            laps: completedLapsCount,
            currentLap: currentLapNum,
            lastLap: formatF1LapTime(lastLapSec),
            lastLapSec,
            lastLapTone: sectorTone(lastLapSec, pbLap, sessionBestLap),
            bestLap: formatF1LapTime(bestLapSec),
            bestLapSec,
            bestLapTone: sectorTone(bestLapSec, pbLap, sessionBestLap),
            sector1: s1,
            sector2: s2,
            sector3: s3,
            bestSector1: bestS1,
            bestSector2: bestS2,
            bestSector3: bestS3,
            isInLap,
            speedTrap:
              typeof activeLapForSectors?.st_speed === 'number'
                ? activeLapForSectors.st_speed
                : typeof lastCompletedLap?.st_speed === 'number'
                ? lastCompletedLap.st_speed
                : undefined,
            tyre,
            tyreAge: stint
              ? Math.max(
                  1,
                  (Number(stint.lap_end) || currentLapNum || 0) -
                    (Number(stint.lap_start) || 1) +
                    1 +
                    Number(stint.tyre_age_at_start || 0)
                )
              : undefined,
            dnf: Boolean(r?.dnf),
            dns: Boolean(r?.dns),
          };
        });

        const rows = unsortedRows
          .sort((a, b) => {
            if (a.pos !== b.pos) return a.pos - b.pos;
            if (a.bestLapSec && b.bestLapSec) return a.bestLapSec - b.bestLapSec;
            if (a.bestLapSec) return -1;
            if (b.bestLapSec) return 1;
            return b.laps - a.laps;
          })
          .map((row, idx) => ({
            ...row,
            pos: row.pos >= 99 ? idx + 1 : row.pos,
          }));

        // Track Outline (cached permanently per sessionKey; falls back to Quali if Lap 1 live race has 0 completed laps)
        let trackOutline = trackOutlineCache.get(sessionKey) || [];
        if (trackOutline.length === 0 && !restricted) {
          let refLap = laps.find(
            (l) =>
              !l.is_pit_out_lap &&
              l.date_start &&
              typeof l.lap_duration === 'number' &&
              l.lap_duration > 40 &&
              (fastestLapDriverNumber ? Number(l.driver_number) === fastestLapDriverNumber : true)
          );
          let traceSessionKey = sessionKey;

          if (!refLap && session.meeting_key) {
            const meetingSessions = await fetchOpenF1Json<any[]>(
              FREE_API_ENDPOINTS.openf1.sessionsByMeeting(session.meeting_key)
            );
            const priorDone = Array.isArray(meetingSessions)
              ? [...meetingSessions]
                  .reverse()
                  .find((s) => Number(s.session_key) !== sessionKey && new Date(s.date_end).getTime() < now)
              : null;
            if (priorDone) {
              const priorLaps = await fetchOpenF1Json<any[]>(
                FREE_API_ENDPOINTS.openf1.laps(priorDone.session_key)
              );
              if (Array.isArray(priorLaps)) {
                refLap = priorLaps.find(
                  (l) => !l.is_pit_out_lap && l.date_start && typeof l.lap_duration === 'number' && l.lap_duration > 40
                );
                if (refLap) traceSessionKey = Number(priorDone.session_key);
              }
            }
          }

          if (refLap) {
            const t0 = new Date(refLap.date_start).getTime();
            const t1 = t0 + Math.ceil((refLap.lap_duration + 2) * 1000);
            const rawTrace = await fetchOpenF1Json<any[]>(
              FREE_API_ENDPOINTS.openf1.carLocationRange(
                traceSessionKey,
                Number(refLap.driver_number),
                new Date(t0).toISOString(),
                new Date(t1).toISOString()
              )
            );
            if (Array.isArray(rawTrace) && rawTrace.length > 10) {
              trackOutline = downsampleTrackPoints(rawTrace, 220);
              trackOutlineCache.set(sessionKey, trackOutline);
            }
          }
        }

        // Latest Car Positions across all active cars (small 2.5s window)
        const carPositions: IF1CarPosition[] = [];
        let snapshotTime: string | undefined;
        if (!restricted) {
          let rawLocs: any[] | null = null;
          if (status === 'LIVE') {
            const toMs = now - 500;
            const fromMs = toMs - 3000;
            rawLocs = await fetchOpenF1Json<any[]>(
              FREE_API_ENDPOINTS.openf1.allCarsLocationRange(
                sessionKey,
                new Date(fromMs).toISOString(),
                new Date(toMs).toISOString()
              )
            );
            if (Array.isArray(rawLocs) && rawLocs.length > 0) {
              snapshotTime = new Date(toMs).toISOString();
            }
          }

          if (!rawLocs || rawLocs.length === 0) {
            const timedWithStart = laps.filter((l) => l.date_start && typeof l.lap_duration === 'number');
            const latestEndMs =
              timedWithStart.length > 0
                ? Math.max(
                    ...timedWithStart.map(
                      (l) => new Date(l.date_start).getTime() + Number(l.lap_duration) * 1000
                    )
                  )
                : 0;
            // Pick midpoint of last active phase (~65% through for Quali so more cars are on circuit, or -25s before checkered flag)
            const targetEndMs =
              latestEndMs > 0
                ? isRaceSession
                  ? latestEndMs - 25000
                  : startMs + (latestEndMs - startMs) * 0.45
                : endMs - 300000;
            if (targetEndMs > 0) {
              const wTo = new Date(targetEndMs).toISOString();
              const wFrom = new Date(targetEndMs - 2500).toISOString();
              rawLocs = await fetchOpenF1Json<any[]>(
                FREE_API_ENDPOINTS.openf1.allCarsLocationRange(sessionKey, wFrom, wTo)
              );
              snapshotTime = wTo;
            }
          }

          if (Array.isArray(rawLocs) && rawLocs.length > 0) {
            const latestByCar = new Map<number, any>();
            for (const pt of rawLocs) {
              if (typeof pt?.x !== 'number' || typeof pt?.y !== 'number') continue;
              const num = Number(pt.driver_number);
              const existing = latestByCar.get(num);
              if (!existing || String(pt.date) > String(existing.date)) {
                latestByCar.set(num, pt);
              }
            }
            const rowLookup = new Map(rows.map((r) => [r.driverNumber, r]));
            for (const [num, pt] of latestByCar.entries()) {
              const row = rowLookup.get(num);
              const drv = driverMap.get(num);
              const teamName = row?.team || drv?.team_name || 'Formula 1';
              carPositions.push({
                driverNumber: num,
                code: row?.code || drv?.name_acronym || String(num),
                pos: row?.pos || 99,
                teamColor: row?.teamColor || getConstructorColor(teamName, drv?.team_colour),
                x: pt.x,
                y: pt.y,
              });
            }
            carPositions.sort((a, b) => b.pos - a.pos); // draw P1 on top
          }
        }

        let trackLengthMeters: number | undefined;
        if (carPositions.length === 0 && trackOutline.length === 0) {
          const geoOutline = await this.fetchCircuitGeoJsonOutline(
            session.circuit_short_name || session.location || '',
            session.location || '',
            session.country_name || ''
          );
          if (geoOutline.points.length > 0) {
            trackOutline = geoOutline.points;
            trackLengthMeters = geoOutline.lengthMeters;
          }
        }

        const telemetry: IF1SessionTelemetry = {
          sessionKey,
          sessionName: session.session_name || 'Session',
          sessionType: session.session_type || 'Practice',
          circuit: session.circuit_short_name || session.location || 'Circuit',
          country: session.country_name || '',
          dateStart: session.date_start,
          dateEnd: session.date_end,
          status,
          updatedAt: new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
          fastestLapDriverNumber,
          trackOutline,
          trackLengthMeters,
          carPositions,
          snapshotTime,
          restricted,
          timingSource: 'openf1',
          rows,
        };

        this.markLiveSync(true);
        return setCached(cacheKey, telemetry, status === 'LIVE' ? 7500 : SCOREBOARD_TTL);
      } catch (e) {
        console.warn('[SportsService] OpenF1 session telemetry error:', e);
        return null;
      }
    });
  }

  // ==================== TEAMS & PLAYERS ====================
  async getTeams(sport: SportType, leagueSlug = 'eng.1', forceRefresh = false): Promise<ITeam[]> {
    if (!this.isLiveEnabled()) return this.getFallbackTeams(sport);

    const cacheKey = `teams_${sport}_${leagueSlug}`;
    if (!forceRefresh) {
      const hit = getCached<ITeam[]>(cacheKey);
      if (hit) return hit;
    }

    try {
      if (sport === 'football') {
        const data = await fetchJson(FREE_API_ENDPOINTS.espn.football.teams(leagueSlug));
        const teams = data?.sports?.[0]?.leagues?.[0]?.teams || [];
        if (teams.length > 0) {
          const list: ITeam[] = teams.map((item: any) => {
            const t = item.team || {};
            return {
              id: `fb-team-${t.id}`,
              sport: 'football' as SportType,
              name: t.displayName || t.name,
              shortName: t.shortDisplayName || t.abbreviation || t.name,
              logo: t.logos?.[0]?.href || '',
              city: t.location || '',
              country: '',
              stadium: '',
              primaryColor: t.color ? `#${t.color}` : undefined,
              roster: [],
            };
          });
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }

      if (sport === 'basketball') {
        const data = await fetchJson(FREE_API_ENDPOINTS.espn.basketball.teams);
        const teams = data?.sports?.[0]?.leagues?.[0]?.teams || [];
        if (teams.length > 0) {
          const list: ITeam[] = teams.map((item: any) => {
            const t = item.team || {};
            return {
              id: `nba-team-${t.id}`,
              sport: 'basketball' as SportType,
              name: t.displayName || t.name,
              shortName: t.shortDisplayName || t.abbreviation || t.name,
              logo: t.logos?.[0]?.href || '',
              city: t.location || '',
              country: 'USA / Canada',
              stadium: '',
              primaryColor: t.color ? `#${t.color}` : undefined,
              roster: [],
            };
          });
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }

      if (sport === 'racing') {
        const seriesSlug =
          !leagueSlug || leagueSlug === 'all' || leagueSlug === 'eng.1' || leagueSlug === 'formula1'
            ? 'f1'
            : leagueSlug;

        if (seriesSlug === 'f1') {
          const [constructors, drivers] = await Promise.all([
            this.getF1ConstructorStandings(forceRefresh),
            this.getPlayers('racing', 'f1', forceRefresh),
          ]);
          if (constructors.length > 0) {
            const list: ITeam[] = constructors.map((c) => {
              const teamKey = c.shortName.toLowerCase();
              const roster = drivers.filter(
                (d) =>
                  d.teamName?.toLowerCase().includes(teamKey) ||
                  c.name.toLowerCase().includes((d.teamName || '').toLowerCase())
              );
              return {
                id: c.name.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
                sport: 'racing',
                name: c.name,
                shortName: c.shortName,
                logo: c.logo,
                city: 'FIA Grid',
                country: '',
                stadium: c.engine,
                primaryColor: c.color,
                record: `${c.points} PTS • P${c.rank}`,
                roster,
              };
            });
            return setCached(cacheKey, list, STATIC_TTL);
          }
          return this.getFallbackTeams('racing');
        }

        // Extract unique teams from recent TSDB series classifications when present
        const fixtures = await this.fetchLiveRacingFixtures(seriesSlug);
        const seriesMeta = RACING_SERIES.find((s) => s.slug === seriesSlug);
        const teamMap = new Map<string, ITeam>();
        for (const f of fixtures) {
          for (const p of f.score.f1Details?.podium || []) {
            if (!p.team) continue;
            const tid = `race-tm-${p.team.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;
            if (!teamMap.has(tid)) {
              teamMap.set(tid, {
                id: tid,
                sport: 'racing',
                name: p.team,
                shortName: p.team,
                logo: f.tournamentLogo || seriesMeta?.logo || '',
                city: seriesMeta?.shortName || seriesSlug.toUpperCase(),
                country: seriesMeta?.country || '',
                stadium: seriesMeta?.discipline || seriesMeta?.shortName || '',
                roster: [],
              });
            }
          }
        }
        return setCached(cacheKey, Array.from(teamMap.values()), STATIC_TTL);
      }
    } catch (e) {
      console.warn(`[SportsService] Teams error for ${sport}:`, e);
    }

    if (sport === 'racing' && leagueSlug !== 'f1' && leagueSlug !== 'all' && leagueSlug !== 'eng.1') {
      return [];
    }
    return this.getFallbackTeams(sport);
  }

  private getFallbackTeams(sport: SportType): ITeam[] {
    switch (sport) {
      case 'football': return FOOTBALL_TEAMS;
      case 'basketball': return BASKETBALL_TEAMS;
      case 'racing': return F1_TEAMS;
      case 'cricket': return CRICKET_TEAMS;
      default: return [];
    }
  }

  async getPlayers(sport: SportType, leagueSlug = 'eng.1', forceRefresh = false): Promise<IPlayer[]> {
    if (!this.isLiveEnabled()) return this.getFallbackPlayers(sport);

    const cacheKey = `players_${sport}_${leagueSlug}`;
    if (!forceRefresh) {
      const hit = getCached<IPlayer[]>(cacheKey);
      if (hit) return hit;
    }

    try {
      if (sport === 'racing') {
        const seriesSlug =
          !leagueSlug || leagueSlug === 'all' || leagueSlug === 'eng.1' || leagueSlug === 'formula1'
            ? 'f1'
            : leagueSlug;

        if (seriesSlug === 'f1') {
          const [drivers, standings] = await Promise.all([
            this.getOpenF1Drivers(forceRefresh),
            this.getStandings('racing', 'f1', forceRefresh),
          ]);

          if (Array.isArray(drivers) && drivers.length > 0) {
            const unique = Array.from(
              new Map(drivers.map((d: any) => [d.driver_number, d])).values()
            );
            const list: IPlayer[] = unique.map((d: any) => {
              const fullName = `${d.first_name || ''} ${d.last_name || ''}`.trim() || d.full_name;
              const st = standings.find(
                (s) =>
                  s.teamName.toLowerCase() === fullName.toLowerCase() ||
                  (s.driverCode && s.driverCode === d.name_acronym)
              );
              const teamColor = getConstructorColor(d.team_name || '', d.team_colour);

              return {
                id: `f1-drv-${d.driver_number}`,
                sport: 'racing',
                teamId: (d.team_name || 'formula1').toLowerCase().replace(/[^a-z0-9]+/g, '_'),
                teamName: d.team_name || 'F1 Racing',
                teamColor,
                name: fullName,
                nickname: d.name_acronym || `#${d.driver_number}`,
                number: d.driver_number,
                photo: d.headshot_url || '',
                position: st ? `WDC P${st.rank}` : 'F1 Driver',
                nationality: st?.teamLogo ? 'FIA Driver' : 'International',
                flag: '',
                stats: {
                  'Car Number': `#${d.driver_number}`,
                  'Code': d.name_acronym || 'DRV',
                  'WDC Points': st ? st.points : '—',
                  'WDC Rank': st ? `P${st.rank}` : '—',
                },
                bio: `${fullName} (#${d.driver_number}) competes for ${d.team_name || 'Formula 1'} in the ${new Date().getFullYear()} FIA Formula One World Championship.`,
                careerHighlights: st
                  ? [`Ranked P${st.rank} in the ${st.seasonLabel || 'World Drivers'} standings with ${st.points} points`]
                  : [],
              };
            });
            return setCached(cacheKey, list, STATIC_TTL);
          }

          if (standings.length > 0) {
            const list: IPlayer[] = standings.map((st, idx) => ({
              id: `f1-espn-${st.driverCode || idx}`,
              sport: 'racing',
              teamId: st.teamId,
              teamName: st.constructorName || 'FIA Grid',
              name: st.teamName,
              nickname: st.driverCode || `P${st.rank}`,
              number: st.driverNumber,
              photo: st.headshot || st.teamLogo || '',
              position: `WDC P${st.rank}`,
              nationality: 'FIA Driver',
              flag: '',
              stats: {
                'WDC Rank': `P${st.rank}`,
                'WDC Points': st.points,
                Wins: st.wins ?? 0,
              },
              bio: `${st.teamName} holds P${st.rank} in the ${st.seasonLabel || 'World Drivers'} standings with ${st.points} points.`,
              careerHighlights: [],
            }));
            return setCached(cacheKey, list, STATIC_TTL);
          }
          return this.getFallbackPlayers('racing');
        }

        if (['irl', 'nascar', 'nascar-premier', 'nascar-truck'].includes(seriesSlug)) {
          const stSlug = seriesSlug === 'nascar' ? 'nascar-premier' : seriesSlug;
          const standings = await this.getStandings('racing', stSlug, forceRefresh);
          const seriesLabel = RACING_SERIES.find((s) => s.slug === seriesSlug)?.name || stSlug.toUpperCase();
          const list: IPlayer[] = standings.map((st, idx) => ({
            id: `${seriesSlug}-drv-${idx}-${st.teamName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
            sport: 'racing',
            teamId: seriesSlug,
            teamName: seriesLabel,
            name: st.teamName,
            nickname: st.driverCode || `P${st.rank}`,
            photo: st.teamLogo || '',
            position: `Championship P${st.rank}`,
            nationality: seriesLabel,
            flag: '',
            stats: {
              Rank: `P${st.rank}`,
              Points: st.points,
              Starts: st.played,
            },
            bio: `${st.teamName} sits P${st.rank} in the ${st.seasonLabel || seriesLabel} standings with ${st.points} points across ${st.played} events.`,
            careerHighlights: [],
          }));
          return setCached(cacheKey, list, STATIC_TTL);
        }

        // Extract riders / drivers from recent TSDB series classifications
        const fixtures = await this.fetchLiveRacingFixtures(seriesSlug);
        const seriesMeta = RACING_SERIES.find((s) => s.slug === seriesSlug);
        const playerMap = new Map<string, IPlayer>();
        for (const f of fixtures) {
          for (const p of f.score.f1Details?.podium || []) {
            const key = p.name.toLowerCase();
            if (playerMap.has(key)) continue;
            playerMap.set(key, {
              id: `race-p-${seriesSlug}-${key.replace(/[^a-z0-9]+/g, '_')}`,
              sport: 'racing',
              teamId: p.team ? `race-tm-${p.team.toLowerCase().replace(/[^a-z0-9]+/g, '_')}` : seriesSlug,
              teamName: p.team || seriesMeta?.shortName || seriesSlug.toUpperCase(),
              name: p.name,
              nickname: `P${p.pos}`,
              photo: f.tournamentLogo || seriesMeta?.logo || '',
              position: `${seriesMeta?.shortName || 'Racing'} Competitor`,
              nationality: seriesMeta?.country || 'International',
              flag: seriesMeta?.flag || '',
              stats: {
                'Recent Finish': `P${p.pos}`,
                Event: f.tournamentName,
              },
              bio: `${p.name} finished P${p.pos} at ${f.tournamentName}${p.team ? ` with ${p.team}` : ''}.`,
              careerHighlights: [`P${p.pos} finish in ${f.tournamentName}`],
            });
          }
        }
        return setCached(cacheKey, Array.from(playerMap.values()), STATIC_TTL);
      }

      if (sport === 'basketball') {
        // Pull active NBA stars directly from scoreboard leaders + top team rosters
        const scoreboard = await fetchJson(FREE_API_ENDPOINTS.espn.basketball.scoreboard);
        const playerMap = new Map<string, IPlayer>();

        for (const ev of scoreboard?.events || []) {
          const comp = ev.competitions?.[0];
          for (const c of comp?.competitors || []) {
            const teamName = c.team?.displayName || '';
            const teamId = `nba-team-${c.team?.id || c.id}`;
            for (const cat of c.leaders || []) {
              const top = cat.leaders?.[0];
              const ath = top?.athlete;
              if (!ath?.id) continue;
              const pid = `nba-p-${ath.id}`;
              const existing = playerMap.get(pid);
              const statLabel = cat.shortDisplayName || cat.displayName || 'AVG';
              if (existing) {
                existing.stats[statLabel] = top.displayValue || top.value;
              } else {
                playerMap.set(pid, {
                  id: pid,
                  sport: 'basketball',
                  teamId,
                  teamName,
                  name: ath.displayName || ath.fullName,
                  nickname: ath.position?.abbreviation || 'NBA',
                  number: ath.jersey ? Number(ath.jersey) : undefined,
                  photo: ath.headshot || '',
                  position: ath.position?.abbreviation || 'Player',
                  nationality: 'NBA',
                  flag: '',
                  stats: {
                    [statLabel]: top.displayValue || top.value,
                    Team: c.team?.abbreviation || teamName,
                  },
                  bio: `Active NBA game leader for ${teamName}.`,
                  careerHighlights: [],
                });
              }
            }
          }
        }

        const list = Array.from(playerMap.values());
        if (list.length > 0) {
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }

      if (sport === 'football') {
        const standings = await this.getStandings('football', leagueSlug, forceRefresh);
        const topTeams = standings.slice(0, 4).map((s) => s.teamId.replace('fb-team-', ''));
        const rosters = await Promise.allSettled(
          topTeams.map((tid) => fetchJson(FREE_API_ENDPOINTS.espn.football.teamRoster(leagueSlug, tid)))
        );

        const players: IPlayer[] = [];
        for (const r of rosters) {
          if (r.status !== 'fulfilled' || !r.value?.team) continue;
          const team = r.value.team;
          const teamLogo = team.logos?.[0]?.href || '';
          const athletes = (team.athletes || []).slice(0, 6);
          for (const a of athletes) {
            players.push({
              id: `fb-p-${a.id}`,
              sport: 'football',
              teamId: `fb-team-${team.id}`,
              teamName: team.displayName,
              name: a.displayName,
              nickname: team.abbreviation,
              number: a.jersey ? Number(a.jersey) : undefined,
              photo: teamLogo, // ESPN doesn't expose public soccer headshots; use club crest cleanly
              position: a.position?.displayName || 'Squad Player',
              nationality: a.citizenship || '',
              flag: '',
              age: a.age,
              height: a.displayHeight,
              weight: a.displayWeight ? `${a.displayWeight} lbs` : undefined,
              stats: {
                Club: team.shortDisplayName || team.displayName,
                Position: a.position?.abbreviation || a.position?.displayName || '—',
                Jersey: a.jersey ? `#${a.jersey}` : '—',
              },
              bio: `${a.displayName} is an active squad member for ${team.displayName}.`,
              careerHighlights: [],
            });
          }
        }

        if (players.length > 0) {
          return setCached(cacheKey, players, STATIC_TTL);
        }
      }

      if (sport === 'combat') {
        const divisions = await this.getCombatRankings(forceRefresh);
        const p4p = divisions[0]?.entries || [];
        const uniqueMap = new Map<string, IPlayer>();
        for (const d of divisions.slice(0, 6)) {
          for (const row of d.entries.slice(0, 3)) {
            if (!row.athleteId || uniqueMap.has(row.athleteId)) continue;
            uniqueMap.set(row.athleteId, {
              id: row.teamId,
              sport: 'combat',
              teamId: d.id,
              teamName: d.name,
              name: row.teamName,
              nickname: row.isChampion ? 'CHAMPION' : `#${row.rank} Ranked`,
              photo: row.headshot || row.teamLogo || '',
              position: d.name,
              nationality: 'UFC',
              flag: '',
              stats: {
                Record: `${row.won}-${row.lost}${row.drawn ? `-${row.drawn}` : ''}`,
                Rank: row.isChampion ? 'C' : `#${row.rank}`,
                'Title Defenses': row.defenses ?? 0,
              },
              bio: `Ranked #${row.rank} in ${d.name} with an official record of ${row.won}-${row.lost}${row.drawn ? `-${row.drawn}` : ''}.`,
              careerHighlights: row.defenses ? [`${row.defenses} UFC Championship Defenses`] : [],
            });
          }
        }
        const list = p4p.length > 0 ? Array.from(uniqueMap.values()) : [];
        if (list.length > 0) {
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }
    } catch (e) {
      console.warn(`[SportsService] Players error for ${sport}:`, e);
    }

    if (sport === 'racing' && leagueSlug !== 'f1' && leagueSlug !== 'all' && leagueSlug !== 'eng.1') {
      return [];
    }
    return this.getFallbackPlayers(sport);
  }

  private getFallbackPlayers(sport: SportType): IPlayer[] {
    switch (sport) {
      case 'football': return FOOTBALL_PLAYERS;
      case 'basketball': return BASKETBALL_PLAYERS;
      case 'racing': return F1_PLAYERS;
      case 'cricket': return CRICKET_PLAYERS;
      case 'combat': return COMBAT_PLAYERS;
      default: return [];
    }
  }

  private async fetchWpMotorsportNews(url: string, sourceName: string, seriesTag: string, maxItems = 8): Promise<INewsArticle[]> {
    const posts = await fetchJson<any[]>(url, 6500);
    if (!Array.isArray(posts)) return [];
    return posts.slice(0, maxItems).map((p, idx) => {
      const title = decodeHtmlEntities(p.title?.rendered || 'Motorsport Dispatch');
      const summary = decodeHtmlEntities(p.excerpt?.rendered || title);
      const imageUrl = p._embedded?.['wp:featuredmedia']?.[0]?.source_url || '';
      return {
        id: `wp-race-${sourceName.toLowerCase().replace(/\s+/g, '')}-${p.id || idx}`,
        sport: 'racing',
        title,
        summary,
        content: summary,
        author: sourceName,
        authorRole: `${seriesTag} Wire`,
        publishedAt: formatRelativeTime(p.date_gmt || p.date),
        readTime: sourceName,
        imageUrl,
        tags: [seriesTag, sourceName],
        isBreaking: idx === 0,
        externalUrl: p.link,
      };
    });
  }

  private async fetchRacingNews(seriesSlug?: string): Promise<INewsArticle[]> {
    const slug =
      !seriesSlug || seriesSlug === 'all' || seriesSlug === 'eng.1' || seriesSlug === 'formula1'
        ? 'all'
        : seriesSlug;

    const mapEspnCoreHeadlines = (headlines: any[], prefix: string): INewsArticle[] =>
      headlines.map((h: any, idx: number) => ({
        id: `${prefix}-${h.id || idx}`,
        sport: 'racing',
        title: h.headline || 'Motorsport Dispatch',
        summary: h.description || '',
        content: h.description || h.headline || '',
        author: h.byline || 'ESPN Wire',
        authorRole: 'Racing Desk',
        publishedAt: formatRelativeTime(h.published),
        readTime: 'ESPN Wire',
        imageUrl: h.images?.[0]?.url || '',
        tags: (h.categories || [])
          .map((c: any) => c.description)
          .filter(Boolean)
          .slice(0, 4),
        isBreaking: idx === 0,
        externalUrl: h.links?.web?.href,
      }));

    if (slug === 'all') {
      const [espnRes, mswRes, dscRes, scRes] = await Promise.allSettled([
        fetchJson(FREE_API_ENDPOINTS.espn.racing.allNews),
        this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.motorsportweek('MotoGP'), 'MotorsportWeek', 'MotoGP', 4),
        this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.dailysportscar('WEC'), 'DailySportscar', 'Endurance', 4),
        this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.speedcafe('NASCAR'), 'Speedcafe', 'NASCAR', 4),
      ]);
      const espnItems =
        espnRes.status === 'fulfilled' && espnRes.value?.headlines
          ? mapEspnCoreHeadlines(espnRes.value.headlines.slice(0, 6), 'espn-race')
          : [];
      const extraItems = [
        ...(mswRes.status === 'fulfilled' ? mswRes.value : []),
        ...(dscRes.status === 'fulfilled' ? dscRes.value : []),
        ...(scRes.status === 'fulfilled' ? scRes.value : []),
      ];
      return [...espnItems, ...extraItems].slice(0, 16);
    }

    if (slug === 'f1' || slug === 'irl') {
      const data = await fetchJson(FREE_API_ENDPOINTS.espn.racing.news(slug));
      const articles = data?.articles || [];
      return articles.slice(0, 12).map((a: any, idx: number) => ({
        id: `live-racing-${slug}-news-${a.dataSourceIdentifier || idx}`,
        sport: 'racing',
        title: a.headline || 'Racing Update',
        summary: a.description || '',
        content: a.description || a.headline || '',
        author: a.byline || 'ESPN Wire',
        authorRole: `${slug.toUpperCase()} Desk`,
        publishedAt: formatRelativeTime(a.published),
        readTime: 'ESPN Wire',
        imageUrl: a.images?.[0]?.url || '',
        tags: (a.categories || []).map((c: any) => c.description).filter(Boolean).slice(0, 4),
        isBreaking: idx === 0,
        externalUrl: a.links?.web?.href,
      }));
    }

    if (slug === 'nascar') {
      const [scRes, espnRes] = await Promise.allSettled([
        this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.speedcafe('NASCAR'), 'Speedcafe', 'NASCAR', 8),
        fetchJson(FREE_API_ENDPOINTS.espn.racing.allNews),
      ]);
      const scItems = scRes.status === 'fulfilled' ? scRes.value : [];
      const espnFiltered =
        espnRes.status === 'fulfilled' && espnRes.value?.headlines
          ? mapEspnCoreHeadlines(
              espnRes.value.headlines.filter((h: any) =>
                JSON.stringify(h).toLowerCase().includes('nascar')
              ),
              'espn-nascar'
            )
          : [];
      return [...espnFiltered, ...scItems].slice(0, 12);
    }

    if (slug === 'motogp') {
      const [msw, bsn] = await Promise.allSettled([
        this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.motorsportweek('MotoGP'), 'MotorsportWeek', 'MotoGP', 6),
        this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.bikesportnews('MotoGP'), 'BikeSportNews', 'MotoGP', 6),
      ]);
      return [
        ...(msw.status === 'fulfilled' ? msw.value : []),
        ...(bsn.status === 'fulfilled' ? bsn.value : []),
      ].slice(0, 12);
    }

    if (slug === 'wsbk') {
      return this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.bikesportnews('WorldSBK'), 'BikeSportNews', 'WorldSBK', 10);
    }
    if (slug === 'iomtt') {
      return this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.bikesportnews('Isle of Man TT'), 'BikeSportNews', 'Isle of Man TT', 10);
    }
    if (slug === 'wec') {
      return this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.dailysportscar('WEC'), 'DailySportscar', 'FIA WEC', 10);
    }
    if (slug === 'imsa') {
      return this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.dailysportscar('IMSA'), 'DailySportscar', 'IMSA', 10);
    }
    if (slug === 'n24') {
      return this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.dailysportscar('Nurburgring'), 'DailySportscar', '24h Nürburgring', 10);
    }
    if (slug === 'gtwc') {
      return this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.dailysportscar('GT World Challenge'), 'DailySportscar', 'GT World Challenge', 10);
    }
    if (slug === 'rally') {
      const [msw, sc] = await Promise.allSettled([
        this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.motorsportweek('WRC'), 'MotorsportWeek', 'Rally & WRC', 6),
        this.fetchWpMotorsportNews(FREE_API_ENDPOINTS.motorsportNews.speedcafe('Dakar'), 'Speedcafe', 'Dakar & Off-Road', 6),
      ]);
      return [
        ...(msw.status === 'fulfilled' ? msw.value : []),
        ...(sc.status === 'fulfilled' ? sc.value : []),
      ].slice(0, 12);
    }

    return [];
  }

  // ==================== NEWS ====================
  async getNews(sport?: SportType, leagueSlug = 'eng.1', forceRefresh = false): Promise<INewsArticle[]> {
    if (!this.isLiveEnabled()) {
      return this.getFallbackNews(sport);
    }

    const cacheKey = `news_${sport || 'all'}_${leagueSlug}`;
    if (!forceRefresh) {
      const hit = getCached<INewsArticle[]>(cacheKey);
      if (hit) return hit;
    }

    try {
      if (!sport) {
        const all = await Promise.allSettled([
          this.getNews('football', 'eng.1', forceRefresh),
          this.getNews('basketball', undefined, forceRefresh),
          this.getNews('racing', 'all', forceRefresh),
          this.getNews('cricket', undefined, forceRefresh),
          this.getNews('combat', undefined, forceRefresh),
        ]);
        const merged: INewsArticle[] = [];
        for (const r of all) {
          if (r.status === 'fulfilled') merged.push(...r.value.slice(0, 3));
        }
        if (merged.length > 0) {
          return setCached(cacheKey, merged, STATIC_TTL);
        }
      }

      if (sport === 'racing') {
        const list = await this.fetchRacingNews(leagueSlug);
        if (list.length > 0) {
          return setCached(cacheKey, list, STATIC_TTL);
        }
        return leagueSlug === 'f1' || leagueSlug === 'all' ? this.getFallbackNews('racing') : [];
      }

      if (sport === 'cricket') {
        const data = await fetchJson(FREE_API_ENDPOINTS.espn.cricket.news);
        const headlines = data?.headlines || [];
        if (headlines.length > 0) {
          const list: INewsArticle[] = headlines.slice(0, 12).map((h: any, idx: number) => ({
            id: `live-cric-news-${h.id || idx}`,
            sport: 'cricket',
            title: h.headline || 'Cricket Dispatch',
            summary: h.description || '',
            content: h.description || h.headline || '',
            author: h.byline || 'ESPNcricinfo',
            authorRole: 'Cricket Desk',
            publishedAt: formatRelativeTime(h.published),
            readTime: 'ESPN Wire',
            imageUrl: h.images?.[0]?.url || '',
            tags: ['Cricket', h.type || 'News'].filter(Boolean),
            isBreaking: idx === 0,
            externalUrl: h.links?.web?.href,
          }));
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }

      if (sport) {
        const urlMap: Record<Exclude<SportType, 'cricket' | 'racing'>, string> = {
          football: FREE_API_ENDPOINTS.espn.football.news(leagueSlug),
          basketball: FREE_API_ENDPOINTS.espn.basketball.news,
          combat: FREE_API_ENDPOINTS.espn.combat.news,
        };
        const data = await fetchJson(urlMap[sport as Exclude<SportType, 'cricket' | 'racing'>]);
        const articles = data?.articles || [];
        if (articles.length > 0) {
          const list: INewsArticle[] = articles.slice(0, 12).map((a: any, idx: number) => ({
            id: `live-${sport}-news-${a.dataSourceIdentifier || idx}`,
            sport,
            title: a.headline || 'Sports Update',
            summary: a.description || '',
            content: a.description || a.headline || '',
            author: a.byline || 'ESPN Wire',
            authorRole: `${sport.toUpperCase()} Desk`,
            publishedAt: formatRelativeTime(a.published),
            readTime: 'ESPN Wire',
            imageUrl: a.images?.[0]?.url || '',
            tags: (a.categories || [])
              .map((c: any) => c.description)
              .filter(Boolean)
              .slice(0, 4),
            isBreaking: idx === 0,
            externalUrl: a.links?.web?.href,
          }));
          return setCached(cacheKey, list, STATIC_TTL);
        }
      }
    } catch (e) {
      console.warn(`[SportsService] News error for ${sport || 'all'}:`, e);
    }

    return this.getFallbackNews(sport);
  }

  private getFallbackNews(sport?: SportType): INewsArticle[] {
    const allNews = [
      ...FOOTBALL_NEWS,
      ...BASKETBALL_NEWS,
      ...F1_NEWS,
      ...CRICKET_NEWS,
      ...COMBAT_NEWS,
    ];
    if (!sport) return allNews;
    return allNews.filter((n) => n.sport === sport);
  }

  // ==================== GLOBAL LIVE SEARCH ====================
  async searchAll(query: string) {
    const q = query.toLowerCase().trim();
    if (!q) return { tournaments: [], fixtures: [], players: [], news: [] };

    const sports: SportType[] = ['football', 'basketball', 'racing', 'cricket', 'combat'];

    const [tRes, fRes, pRes, nRes] = await Promise.all([
      Promise.allSettled(sports.map((s) => this.getTournaments(s))),
      Promise.allSettled(sports.map((s) => this.getFixtures(s))),
      Promise.allSettled(sports.map((s) => this.getPlayers(s))),
      this.getNews(),
    ]);

    const dedupeById = <T extends { id: string }>(arr: T[]): T[] =>
      Array.from(new Map(arr.map((item) => [item.id, item])).values());

    const tournaments = dedupeById(
      tRes.flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    );
    const fixtures = dedupeById(
      fRes.flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    );
    const players = dedupeById(
      pRes.flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    );
    const news = dedupeById(nRes);

    return {
      tournaments: tournaments.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.shortName.toLowerCase().includes(q) ||
          t.country.toLowerCase().includes(q)
      ),
      fixtures: fixtures.filter(
        (f) =>
          f.homeTeam.name.toLowerCase().includes(q) ||
          f.awayTeam.name.toLowerCase().includes(q) ||
          f.tournamentName.toLowerCase().includes(q) ||
          f.venue.toLowerCase().includes(q)
      ),
      players: players.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.teamName && p.teamName.toLowerCase().includes(q)) ||
          p.position.toLowerCase().includes(q)
      ),
      news: news.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.tags.some((tag) => tag.toLowerCase().includes(q))
      ),
    };
  }

  // ==================== DIAGNOSTIC CHECK ====================
  async testApiConnection(sport: SportType): Promise<{ success: boolean; message: string }> {
    try {
      if (sport === 'football') {
        const data = await fetchJson(FREE_API_ENDPOINTS.espn.football.scoreboard('eng.1'));
        if (data?.leagues?.[0]) {
          return {
            success: true,
            message: `Live ESPN Football connected (${data.leagues[0].name} • ${data.events?.length || 0} fixtures).`,
          };
        }
      } else if (sport === 'basketball') {
        const data = await fetchJson(FREE_API_ENDPOINTS.espn.basketball.scoreboard);
        if (data?.leagues?.[0]) {
          return {
            success: true,
            message: `Live ESPN NBA connected (${data.events?.length || 0} games on today's slate).`,
          };
        }
      } else if (sport === 'racing') {
        const [f1, irl, openf1] = await Promise.all([
          fetchJson(FREE_API_ENDPOINTS.espn.racing.standings('f1')),
          fetchJson(FREE_API_ENDPOINTS.espn.racing.scoreboard('irl')),
          fetchJson<any[]>(FREE_API_ENDPOINTS.openf1.latestSession),
        ]);
        if (f1?.children || irl?.events || Array.isArray(openf1)) {
          const sess =
            Array.isArray(openf1) && openf1[0]
              ? `${openf1[0].circuit_short_name} ${openf1[0].session_name}`
              : 'Live Racing Standings';
          return {
            success: true,
            message: `Live ESPN Racing (F1, IndyCar, NASCAR) + OpenF1 connected (${sess}).`,
          };
        }
      } else if (sport === 'cricket') {
        const data = await fetchJson(FREE_API_ENDPOINTS.espn.cricket.header);
        const count = data?.sports?.[0]?.leagues?.length || 0;
        if (count > 0) {
          return {
            success: true,
            message: `Live ESPN Cricket connected (${count} active international & domestic series).`,
          };
        }
      } else if (sport === 'combat') {
        const data = await fetchJson(FREE_API_ENDPOINTS.espn.combat.ufcScoreboard);
        if (data?.events?.[0]) {
          return {
            success: true,
            message: `Live ESPN UFC connected (${data.events[0].name}).`,
          };
        }
      }
      return { success: false, message: `Endpoint did not return live data for ${sport}.` };
    } catch (e: any) {
      return { success: false, message: `Connection failed: ${e?.message || 'Network error'}` };
    }
  }
}

export const sportsService = new SportsService();
