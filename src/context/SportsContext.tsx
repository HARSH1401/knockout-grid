import React, { createContext, useContext, useState, useEffect } from 'react';
import { SportType, IPlayer, IFixture, INewsArticle } from '../types/sports';
import { ApiCredentials, ApiStatus } from '../types/api';
import { getStoredCredentials, saveCredentials } from '../services/apiConfig';
import { sportsService } from '../services/sportsService';

interface SportsContextType {
  currentSport: SportType;
  setCurrentSport: (sport: SportType) => void;
  credentials: ApiCredentials;
  updateCredentials: (creds: ApiCredentials) => void;
  apiStatus: ApiStatus;
  favorites: string[];
  toggleFavorite: (id: string) => void;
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

const SportsContext = createContext<SportsContextType | undefined>(undefined);

export const SportsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSport, setCurrentSport] = useState<SportType>('football');
  const [credentials, setCredentialsState] = useState<ApiCredentials>(getStoredCredentials());
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('knockout_favorites');
      return saved ? JSON.parse(saved) : ['pl-2025', 'arsenal', 'makhachev'];
    } catch {
      return ['pl-2025', 'arsenal'];
    }
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<IPlayer | null>(null);
  const [selectedMatch, setSelectedMatch] = useState<IFixture | null>(null);
  const [selectedNews, setSelectedNews] = useState<INewsArticle | null>(null);

  const [apiStatus, setApiStatus] = useState<ApiStatus>({
    isConfigured: !!(credentials.apiSportsKey || credentials.rapidApiKey),
    activeKeyType: credentials.apiSportsKey ? 'api-sports' : credentials.rapidApiKey ? 'rapidapi' : 'none',
    footballStatus: credentials.useLiveApi ? 'connected' : 'demo',
    basketballStatus: credentials.useLiveApi ? 'connected' : 'demo',
    f1Status: credentials.useLiveApi ? 'connected' : 'demo',
    cricketStatus: credentials.useLiveApi ? 'connected' : 'demo',
    combatStatus: credentials.useLiveApi ? 'connected' : 'demo',
  });

  const updateCredentials = (newCreds: ApiCredentials) => {
    setCredentialsState(newCreds);
    saveCredentials(newCreds);
    setApiStatus({
      isConfigured: !!(newCreds.apiSportsKey || newCreds.rapidApiKey),
      activeKeyType: newCreds.apiSportsKey ? 'api-sports' : newCreds.rapidApiKey ? 'rapidapi' : 'none',
      footballStatus: newCreds.useLiveApi ? 'connected' : 'demo',
      basketballStatus: newCreds.useLiveApi ? 'connected' : 'demo',
      f1Status: newCreds.useLiveApi ? 'connected' : 'demo',
      cricketStatus: newCreds.useLiveApi ? 'connected' : 'demo',
      combatStatus: newCreds.useLiveApi ? 'connected' : 'demo',
    });
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
      try {
        localStorage.setItem('knockout_favorites', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  // Keyboard shortcut: CMD+K or Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <SportsContext.Provider
      value={{
        currentSport,
        setCurrentSport,
        credentials,
        updateCredentials,
        apiStatus,
        favorites,
        toggleFavorite,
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

export const useSports = () => {
  const context = useContext(SportsContext);
  if (!context) {
    throw new Error('useSports must be used within a SportsProvider');
  }
  return context;
};
