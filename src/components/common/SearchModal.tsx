import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSports } from '../../context/SportsContext';
import { sportsService } from '../../services/sportsService';
import { Search, X, Trophy, Users, Calendar, Newspaper, ArrowRight, Sparkles, Command } from 'lucide-react';
import { ITournament, IFixture, IPlayer, INewsArticle } from '../../types/sports';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, setSelectedPlayer, setSelectedMatch, setSelectedNews } = useSports();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{
    tournaments: ITournament[];
    fixtures: IFixture[];
    players: IPlayer[];
    news: INewsArticle[];
  }>({ tournaments: [], fixtures: [], players: [], news: [] });

  const inputRef = useRef<HTMLInputElement>(null);

  // Global ⌘K / Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
      setResults({ tournaments: [], fixtures: [], players: [], news: [] });
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const search = async () => {
      if (!query.trim()) {
        setResults({ tournaments: [], fixtures: [], players: [], news: [] });
        return;
      }
      const res = await sportsService.searchAll(query);
      setResults(res);
    };

    const debounce = setTimeout(search, 150);
    return () => clearTimeout(debounce);
  }, [query]);

  if (!isSearchOpen) return null;

  const hasResults =
    results.tournaments.length > 0 ||
    results.fixtures.length > 0 ||
    results.players.length > 0 ||
    results.news.length > 0;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-arena-950/85 backdrop-blur-md animate-fadeIn"
      onClick={() => setIsSearchOpen(false)}
    >
      <div 
        className="relative w-full max-w-2xl bg-arena-900 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-white/[0.08] bg-arena-950/80">
          <Search className="w-5 h-5 text-slate-400 mr-3.5 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search teams, athletes, fixtures, grand prix, fighters..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          {query && (
            <button 
              onClick={() => setQuery('')} 
              className="p-1 text-slate-400 hover:text-white mr-2.5 rounded-lg hover:bg-white/10"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="px-2 py-1 rounded-md text-[11px] font-mono font-semibold bg-white/10 text-slate-300 hover:bg-white/20 transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="overflow-y-auto p-5 space-y-6">
          {!query && (
            <div className="py-12 text-center text-slate-400 text-xs space-y-2">
              <Command className="w-8 h-8 mx-auto text-slate-500 mb-2 opacity-60" />
              <p className="font-semibold text-slate-300">Quick Telemetry Command Palette</p>
              <p className="text-slate-500 max-w-xs mx-auto">
                Type keywords to query Premier League, NBA, F1, IPL Cricket &amp; Combat bouts.
              </p>
            </div>
          )}

          {query && !hasResults && (
            <div className="py-12 text-center text-slate-400 text-sm">
              <p>No telemetry results found for &ldquo;<span className="text-white font-semibold">{query}</span>&rdquo;</p>
            </div>
          )}

          {/* Tournaments */}
          {results.tournaments.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-400 mb-2.5">
                <Trophy className="w-3.5 h-3.5" />
                <span>Tournaments &amp; Leagues</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {results.tournaments.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigate(`/sport/${t.sport}`);
                    }}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-arena-850 hover:bg-arena-800 border border-white/5 hover:border-white/20 cursor-pointer transition-all group active:scale-98"
                  >
                    <img src={t.logo} alt={t.name} className="w-8 h-8 rounded-lg object-cover ring-1 ring-white/10 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate group-hover:text-rose-400 transition-colors">
                        {t.name}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">{t.country} • {t.season}</p>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Players & Drivers & Fighters */}
          {results.players.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                <Users className="w-3.5 h-3.5" />
                <span>Athletes &amp; Champions</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {results.players.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSelectedPlayer(p);
                    }}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-arena-850 hover:bg-arena-800 border border-white/5 hover:border-white/20 cursor-pointer transition-all group active:scale-98"
                  >
                    <img src={p.photo} alt={p.name} className="w-8 h-8 rounded-lg object-cover ring-1 ring-white/10 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate group-hover:text-amber-400 transition-colors">
                        {p.name} {p.flag}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">{p.position} {p.teamName ? `• ${p.teamName}` : ''}</p>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 bg-white/5 px-2 py-0.5 rounded-md flex-shrink-0">
                      Profile
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fixtures & Matches */}
          {results.fixtures.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Matches &amp; Bout Cards</span>
              </div>
              <div className="space-y-2">
                {results.fixtures.map((f) => (
                  <div
                    key={f.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSelectedMatch(f);
                    }}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-2xl bg-arena-850 hover:bg-arena-800 border border-white/5 hover:border-white/20 cursor-pointer transition-all active:scale-98"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <span>{f.homeTeam.name}</span>
                      <span className="text-rose-400 font-bold font-mono text-[11px]">VS</span>
                      <span>{f.awayTeam.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono tabular-nums">
                      <span className="truncate">{f.tournamentName}</span>
                      <span>•</span>
                      <span className="px-2 py-0.5 rounded-md bg-white/5 text-slate-200 border border-white/5 font-semibold">
                        {f.date} {f.time && `• ${f.time}`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* News Articles */}
          {results.news.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-400 mb-2.5">
                <Newspaper className="w-3.5 h-3.5" />
                <span>Editorial &amp; Dispatches</span>
              </div>
              <div className="space-y-2">
                {results.news.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSelectedNews(n);
                    }}
                    className="p-3 rounded-2xl bg-arena-850 hover:bg-arena-800 border border-white/5 hover:border-white/20 cursor-pointer transition-all active:scale-98"
                  >
                    <p className="text-xs font-bold text-white hover:text-blue-400 transition-colors truncate">
                      {n.title}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">{n.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
