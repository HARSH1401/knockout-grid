import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import { SportType, IPlayer, IFixture, INewsArticle } from '../types/sports';
import { ApiCredentials, ApiStatus } from '../types/api';
import { getStoredCredentials, saveCredentials } from '../services/apiConfig';
import { sportsService } from '../services/sportsService';
import { SportsContext, MatchdaySlate } from './useSports';
import { computeScoutProfile } from '../utils/gamification';

const EMPTY_SLATE: MatchdaySlate = {
  live: [],
  upcoming: [],
  finished: [],
  all: [],
  liveCounts: {
    football: 0,
    basketball: 0,
    racing: 0,
    cricket: 0,
    combat: 0,
  },
};

export const SportsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSport, setCurrentSport] = useState<SportType>('football');
  const [credentials, setCredentialsState] = useState<ApiCredentials>(() => getStoredCredentials());
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('knockout_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [picks, setPicks] = useState<Record<string, 'home' | 'away'>>(() => {
    try {
      const saved = localStorage.getItem('knockout_picks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [visitedArenas, setVisitedArenas] = useState<SportType[]>(() => {
    try {
      const saved = localStorage.getItem('knockout_arenas');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [slate, setSlate] = useState<MatchdaySlate>(EMPTY_SLATE);
  const [isSyncing, setIsSyncing] = useState<boolean>(true);
  const [refreshVersion, setRefreshVersion] = useState<number>(0);

  const [isScoutOpen, setIsScoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<IPlayer | null>(null);
  const [selectedMatch, setSelectedMatch] = useState<IFixture | null>(null);
  const [selectedNews, setSelectedNews] = useState<INewsArticle | null>(null);

  const [apiStatus, setApiStatus] = useState<ApiStatus>(() => ({
    isConfigured: true,
    useLiveApi: credentials.useLiveApi,
    activeKeyType: credentials.apiSportsKey
      ? 'api-sports'
      : credentials.rapidApiKey
      ? 'rapidapi'
      : 'public-feeds',
    lastSyncedAt: null,
    dataSource: credentials.useLiveApi ? 'live' : 'demo',
  }));

  const applySyncResult = useCallback((nextSlate: MatchdaySlate, bumpVersion: boolean) => {
    setSlate(nextSlate);
    const meta = sportsService.getSyncMetadata();
    setApiStatus((prev) => ({
      ...prev,
      lastSyncedAt: meta.lastSyncedAt,
      dataSource: meta.dataSource,
    }));
    if (bumpVersion) {
      setRefreshVersion((v) => v + 1);
    }
    setIsSyncing(false);
  }, []);

  const refreshNow = useCallback(async () => {
    setIsSyncing(true);
    try {
      sportsService.clearCache();
      const nextSlate = await sportsService.getMatchdaySlate(true);
      applySyncResult(nextSlate, true);
    } catch {
      setIsSyncing(false);
    }
  }, [applySyncResult]);

  useEffect(() => {
    let cancelled = false;
    sportsService.getMatchdaySlate(false).then((nextSlate) => {
      if (!cancelled) applySyncResult(nextSlate, false);
    });
    return () => {
      cancelled = true;
    };
  }, [applySyncResult, credentials.useLiveApi]);

  // Live 45s background refresh while Live API mode is active
  useEffect(() => {
    if (!credentials.useLiveApi) return;
    const interval = setInterval(() => {
      refreshNow();
    }, 45000);
    return () => clearInterval(interval);
  }, [credentials.useLiveApi, refreshNow]);

  const updateCredentials = (newCreds: ApiCredentials) => {
    setCredentialsState(newCreds);
    saveCredentials(newCreds);
    sportsService.clearCache();
    setIsSyncing(true);
    setApiStatus({
      isConfigured: true,
      useLiveApi: newCreds.useLiveApi,
      activeKeyType: newCreds.apiSportsKey
        ? 'api-sports'
        : newCreds.rapidApiKey
        ? 'rapidapi'
        : 'public-feeds',
      lastSyncedAt: null,
      dataSource: newCreds.useLiveApi ? 'live' : 'demo',
    });
    setRefreshVersion((v) => v + 1);
  };

  const celebrateRankUp = useCallback((nextLevel: number, prevLevel: number) => {
    if (nextLevel <= prevLevel) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    try {
      confetti({
        particleCount: 24,
        spread: 44,
        origin: { y: 0.14 },
        colors: ['#f4f5f7', '#22d3ee', '#f59e0b', '#10b981'],
        disableForReducedMotion: true,
      });
    } catch {
      // Ignore confetti canvas errors
    }
  }, []);

  const scout = useMemo(
    () => computeScoutProfile(visitedArenas, favorites, picks, slate.all),
    [visitedArenas, favorites, picks, slate.all]
  );

  const lastLevelRef = useRef(scout.tier.level);
  useEffect(() => {
    if (scout.tier.level > lastLevelRef.current) {
      celebrateRankUp(scout.tier.level, lastLevelRef.current);
    }
    lastLevelRef.current = scout.tier.level;
  }, [scout.tier.level, celebrateRankUp]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('knockout_favorites', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  }, []);

  const setMatchPick = useCallback((fixtureId: string, side: 'home' | 'away') => {
    setPicks((prev) => {
      const next = { ...prev };
      if (next[fixtureId] === side) {
        delete next[fixtureId];
      } else {
        next[fixtureId] = side;
      }
      try {
        localStorage.setItem('knockout_picks', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  }, []);

  const markArenaVisited = useCallback((sport: SportType) => {
    setVisitedArenas((prev) => {
      if (prev.includes(sport)) return prev;
      const next = [...prev, sport];
      try {
        localStorage.setItem('knockout_arenas', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  }, []);

  const resetScoutProgress = useCallback(() => {
    setPicks({});
    setVisitedArenas([]);
    setFavorites([]);
    lastLevelRef.current = 1;
    try {
      localStorage.removeItem('knockout_picks');
      localStorage.removeItem('knockout_arenas');
      localStorage.removeItem('knockout_favorites');
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Single global keyboard shortcut: CMD+K or Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll whenever a modal is open
  useEffect(() => {
    const anyOpen =
      isScoutOpen || isSearchOpen || isSettingsOpen || !!selectedPlayer || !!selectedMatch || !!selectedNews;
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isScoutOpen, isSearchOpen, isSettingsOpen, selectedPlayer, selectedMatch, selectedNews]);

  return (
    <SportsContext.Provider
      value={{
        currentSport,
        setCurrentSport,
        credentials,
        updateCredentials,
        apiStatus,
        slate,
        isSyncing,
        refreshVersion,
        refreshNow,
        favorites,
        toggleFavorite,
        picks,
        setMatchPick,
        visitedArenas,
        markArenaVisited,
        scout,
        resetScoutProgress,
        isScoutOpen,
        setIsScoutOpen,
        isSearchOpen,
        setIsSearchOpen,
        isSettingsOpen,
        setIsSettingsOpen,
        selectedPlayer,
        setSelectedPlayer,
        selectedMatch,
        setSelectedMatch,
        selectedNews,
        setSelectedNews,
      }}
    >
      {children}
    </SportsContext.Provider>
  );
};
