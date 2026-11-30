import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSports } from '../../context/useSports';
import { sportsService } from '../../services/sportsService';
import { SafeImage } from './SafeImage';
import { Search, X, Trophy, Users, Calendar, Newspaper, ArrowRight, Command, Loader2 } from 'lucide-react';
import { ITournament, IFixture, IPlayer, INewsArticle } from '../../types/sports';
import { getCompactScoreLabel } from '../../utils/fixtureFormat';

interface SearchResults {
  tournaments: ITournament[];
  fixtures: IFixture[];
  players: IPlayer[];
  news: INewsArticle[];
}

const EMPTY_RESULTS: SearchResults = {
  tournaments: [],
  fixtures: [],
  players: [],
  news: [],
};

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, setSelectedPlayer, setSelectedMatch, setSelectedNews } = useSports();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<SearchResults>(EMPTY_RESULTS);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    setIsSearchOpen(false);
    setQuery('');
    setResults(EMPTY_RESULTS);
  };

  useEffect(() => {
    if (!isSearchOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setQuery('');
        setResults(EMPTY_RESULTS);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSearchOpen, setIsSearchOpen]);

  useEffect(() => {
    let active = true;
    const trimmed = query.trim();
    if (!trimmed) return;

    const debounce = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await sportsService.searchAll(trimmed);
        if (active) setResults(res);
      } finally {
        if (active) setSearching(false);
      }
    }, 180);

    return () => {
      active = false;
      clearTimeout(debounce);
    };
  }, [query]);

  if (!isSearchOpen) return null;

  const activeResults = query.trim() ? results : EMPTY_RESULTS;

  const hasResults =
    activeResults.tournaments.length > 0 ||
    activeResults.fixtures.length > 0 ||
    activeResults.players.length > 0 ||
    activeResults.news.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 px-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search sports arena"
    >
      <div
        className="relative w-full max-w-2xl bg-arena-900 border border-white/[0.12] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 py-3.5 border-b border-white/[0.08] bg-arena-950">
          <Search className="w-4 h-4 text-arena-500 mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              const next = e.target.value;
              setQuery(next);
              if (!next.trim()) setResults(EMPTY_RESULTS);
            }}
            placeholder="Search matches, clubs, drivers, fighters, series..."
            className="w-full bg-transparent text-sm text-white placeholder-arena-500 focus:outline-none"
          />
          {searching && <Loader2 className="w-4 h-4 text-white animate-spin mr-2 flex-shrink-0" />}
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setResults(EMPTY_RESULTS);
              }}
              className="p-1 text-arena-400 hover:text-white mr-2 rounded hover:bg-white/[0.06]"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.05] border border-white/[0.08] text-arena-300 hover:text-white"
          >
            ESC
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-5 space-y-5">
          {!query.trim() && (
            <div className="py-10 text-center text-arena-400 text-xs space-y-2">
              <Command className="w-6 h-6 mx-auto text-arena-500 mb-2" />
              <p className="font-semibold text-white">Command Search</p>
              <p className="text-arena-400 max-w-xs mx-auto">
                Search across Football leagues, NBA games, Racing series, Cricket tours, and UFC cards.
              </p>
            </div>
          )}

          {query.trim() && !searching && !hasResults && (
            <div className="py-10 text-center text-arena-400 text-sm">
              No results found for &ldquo;<span className="text-white font-semibold">{query}</span>&rdquo;
            </div>
          )}

          {activeResults.fixtures.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-arena-400 mb-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>Matches &amp; Events ({activeResults.fixtures.length})</span>
              </div>
              <div className="space-y-1.5">
                {activeResults.fixtures.slice(0, 8).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      handleClose();
                      setSelectedMatch(f);
                    }}
                    className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-lg bg-arena-950 hover:bg-white/[0.04] border border-white/[0.07] transition-colors"
                  >
                    <div className="flex items-center gap-2 text-xs font-medium text-white min-w-0">
                      <span className="truncate">{f.homeTeam.name}</span>
                      <span className="px-1.5 py-0.5 rounded bg-white/[0.05] text-white font-mono text-[11px] border border-white/[0.08] flex-shrink-0">
                        {getCompactScoreLabel(f)}
                      </span>
                      {f.sport !== 'racing' && <span className="truncate">{f.awayTeam.name}</span>}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-arena-400 font-mono tabular-nums flex-shrink-0">
                      <span className="truncate max-w-[140px]">{f.tournamentName}</span>
                      <span>·</span>
                      <span>{f.date}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeResults.players.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-arena-400 mb-2">
                <Users className="w-3.5 h-3.5" />
                <span>Athletes &amp; Drivers ({activeResults.players.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeResults.players.slice(0, 8).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      handleClose();
                      setSelectedPlayer(p);
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-lg bg-arena-950 hover:bg-white/[0.04] border border-white/[0.07] text-left transition-colors"
                  >
                    <SafeImage
                      src={p.photo}
                      alt={p.name}
                      className="w-8 h-8 rounded-md object-cover border border-white/[0.08] flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{p.name}</p>
                      <p className="text-[11px] text-arena-400 truncate">
                        {p.position} {p.teamName ? `· ${p.teamName}` : ''}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeResults.tournaments.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-arena-400 mb-2">
                <Trophy className="w-3.5 h-3.5" />
                <span>Competitions ({activeResults.tournaments.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeResults.tournaments.slice(0, 6).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigate(`/sport/${t.sport}`);
                    }}
                    className="flex items-center gap-3 p-2.5 rounded-lg bg-arena-950 hover:bg-white/[0.04] border border-white/[0.07] text-left transition-colors"
                  >
                    <SafeImage
                      src={t.logo}
                      alt={t.name}
                      className="w-8 h-8 rounded-md object-contain bg-arena-900 p-1 border border-white/[0.08] flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{t.name}</p>
                      <p className="text-[11px] text-arena-400 truncate">{t.season}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-arena-500 flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeResults.news.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-arena-400 mb-2">
                <Newspaper className="w-3.5 h-3.5" />
                <span>Headlines ({activeResults.news.length})</span>
              </div>
              <div className="space-y-1.5">
                {activeResults.news.slice(0, 5).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      handleClose();
                      setSelectedNews(n);
                    }}
                    className="w-full text-left p-2.5 rounded-lg bg-arena-950 hover:bg-white/[0.04] border border-white/[0.07] transition-colors"
                  >
                    <p className="text-xs font-semibold text-white truncate">{n.title}</p>
                    <p className="text-[11px] text-arena-400 truncate mt-0.5">{n.summary}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
