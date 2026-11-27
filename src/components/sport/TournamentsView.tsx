import React, { useState } from 'react';
import { ITournament, SportType } from '../../types/sports';
import SpotlightCard from '../reactbits/SpotlightCard';
import { Trophy, Search, Users, Globe2, X, AlertCircle } from 'lucide-react';

interface TournamentsViewProps {
  tournaments: ITournament[];
  sport: SportType;
  accentColor: string;
  onSelectTournament?: (tournamentId: string) => void;
}

export const TournamentsView: React.FC<TournamentsViewProps> = ({
  tournaments,
  sport,
  accentColor,
  onSelectTournament
}) => {
  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState<string>('all');

  const filtered = tournaments.filter((t) => {
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.country.toLowerCase().includes(search.toLowerCase());
    const matchesTier = tierFilter === 'all' || t.tier.toLowerCase() === tierFilter.toLowerCase() || (t.category && t.category.toLowerCase() === tierFilter.toLowerCase());
    return matchesSearch && matchesTier;
  });

  const categories = ['all', ...Array.from(new Set(tournaments.map((t) => t.category || t.tier)))];

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-arena-900/80 p-4 rounded-2xl border border-white/[0.08] backdrop-blur-md shadow-lg">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tournaments, leagues, cups..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-arena-950/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition-colors shadow-inner"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="p-1 text-slate-400 hover:text-white absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setTierFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap active:scale-95 ${
                tierFilter === cat
                  ? 'bg-white text-arena-950 shadow-md scale-[1.01]'
                  : 'bg-arena-950/80 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center bg-arena-900/60 rounded-3xl border border-white/[0.08] p-8 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-400">
            <Trophy className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white font-display">No tournaments found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            No competitions matched your search. Try broadening your keywords.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setTierFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-all active:scale-95 mt-2"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        /* Tournaments Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
          {filtered.map((t) => (
            <SpotlightCard
              key={t.id}
              spotlightColor="rgba(255, 255, 255, 0.14)"
              className="p-6 flex flex-col justify-between hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer bg-arena-900/85 shadow-xl"
              onClick={() => onSelectTournament && onSelectTournament(t.id)}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-arena-950 border border-white/10 flex-shrink-0 shadow-md ring-1 ring-white/5">
                      <img src={t.logo} alt={t.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-extrabold text-white font-display leading-snug truncate">
                        {t.name}
                      </h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <span>{t.flag}</span>
                        <span className="truncate">{t.country}</span>
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/10 text-white border border-white/10 shadow-sm flex-shrink-0">
                    {t.type}
                  </span>
                </div>

                {t.description && (
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-4">
                    {t.description}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                <div className="flex items-center gap-4 text-slate-300 font-semibold tabular-nums">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-500" />
                    {t.teamsCount} {sport === 'formula1' ? 'Drivers/Teams' : 'Clubs'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe2 className="w-3.5 h-3.5 text-slate-500" />
                    {t.season}
                  </span>
                </div>

                <span
                  className="text-xs font-bold flex items-center gap-1 hover:underline"
                  style={{ color: accentColor }}
                >
                  <span>{t.currentStage}</span>
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
};
