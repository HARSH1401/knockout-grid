import { createContext, useContext } from 'react';
import { SportType, IPlayer, IFixture, INewsArticle } from '../types/sports';
import { ApiCredentials, ApiStatus } from '../types/api';
import { ScoutProfile } from '../utils/gamification';

export interface MatchdaySlate {
  live: IFixture[];
  upcoming: IFixture[];
  finished: IFixture[];
  all: IFixture[];
  liveCounts: Record<SportType, number>;
}

export interface SportsContextType {
  currentSport: SportType;
  setCurrentSport: (sport: SportType) => void;
  credentials: ApiCredentials;
  updateCredentials: (creds: ApiCredentials) => void;
  apiStatus: ApiStatus;
  slate: MatchdaySlate;
  isSyncing: boolean;
  refreshVersion: number;
  refreshNow: () => Promise<void>;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  picks: Record<string, 'home' | 'away'>;
  setMatchPick: (fixtureId: string, side: 'home' | 'away') => void;
  visitedArenas: SportType[];
  markArenaVisited: (sport: SportType) => void;
  scout: ScoutProfile;
  resetScoutProgress: () => void;
  isScoutOpen: boolean;
  setIsScoutOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
  selectedPlayer: IPlayer | null;
  setSelectedPlayer: (player: IPlayer | null) => void;
  selectedMatch: IFixture | null;
  setSelectedMatch: (match: IFixture | null) => void;
  selectedNews: INewsArticle | null;
  setSelectedNews: (news: INewsArticle | null) => void;
}

export const SportsContext = createContext<SportsContextType | undefined>(undefined);

export const useSports = (): SportsContextType => {
  const context = useContext(SportsContext);
  if (!context) {
    throw new Error('useSports must be used within a SportsProvider');
  }
  return context;
};
