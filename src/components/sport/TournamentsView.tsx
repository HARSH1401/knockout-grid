import React, { useState } from 'react';
import { ITournament, SportType } from '../../types/sports';
import { SafeImage } from '../common/SafeImage';
import { Trophy, Search, Users, Globe2, X, ArrowUpRight } from 'lucide-react';

interface TournamentsViewProps {
  tournaments: ITournament[];
  sport: SportType;
  accentColor: string;
  onSelectTournament?: (tournament: ITournament) => void;
}

export const TournamentsView: React.FC<TournamentsViewProps> = ({
  tournaments,
  sport,
  accentColor,
  onSelectTournament,
}) => {
  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState<string>('all');

  const filtered = tournaments.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.country.toLowerCase().includes(search.toLowerCase());
    const matchesTier =
      tierFilter === 'all' ||
      t.tier.toLowerCase() === tierFilter.toLowerCase() ||
      (t.category && t.category.toLowerCase() === tierFilter.toLowerCase());
    return matchesSearch && matchesTier;
  });

  const categories = ['all', ...Array.from(new Set(tournaments.map((t) => t.category || t.tier)))];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-arena-900 p-3 rounded-xl border border-white/[0.08]">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-arena-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter competitions, circuits, or series..."
            className="w-full pl-9 pr-9 py-2 rounded-lg bg-arena-950 border border-white/[0.08] text-xs text-white placeholder-arena-500 focus:outline-none focus:border-white/25"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="p-1 text-arena-400 hover:text-white absolute right-2 top-1/2 -translate-y-1/2"
              aria-label="Clear filter"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 bg-arena-950 p-1 rounded-lg border border-white/[0.06] overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setTierFilter(cat)}
              className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                tierFilter === cat
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'text-arena-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-14 text-center bg-arena-900 rounded-xl border border-white/[0.08] p-6 space-y-3">
          <Trophy className="w-6 h-6 mx-auto text-arena-500" />
          <h3 className="text-sm font-semibold text-white">No competitions matched</h3>
          <p className="text-xs text-arena-400 max-w-sm mx-auto">
            Try clearing your search or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setTierFilter('all');
            }}
            className="px-3.5 py-1.5 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filtered.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectTournament && onSelectTournament(t)}
              className="broadcast-card text-left rounded-xl p-4 sm:p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <SafeImage
                      src={t.logo}
                      alt={t.name}
                      className="w-10 h-10 rounded-lg object-contain bg-arena-950 p-1.5 border border-white/[0.08] flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
                        {t.name}
                      </h3>
                      <p className="text-[11px] text-arena-400 flex items-center gap-1 mt-0.5 truncate">
                        <span>{t.flag}</span>
                        <span className="truncate">{t.country}</span>
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] text-arena-300 border border-white/[0.07] flex-shrink-0">
                    {t.type}
                  </span>
                </div>

                {t.description && (
                  <p className="text-xs text-arena-400 leading-relaxed line-clamp-2 mb-4">
                    {t.description}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] gap-2">
                <div className="flex items-center gap-3 text-arena-400 font-mono tabular-nums min-w-0">
                  <span className="flex items-center gap-1 flex-shrink-0">
                    <Users className="w-3 h-3" />
                    {sport === 'racing'
                      ? t.teamsCount > 0
                        ? `${t.teamsCount} Events`
                        : t.category || t.tier
                      : `${t.teamsCount} ${sport === 'combat' ? 'Bouts' : 'Teams'}`}
                  </span>
                  <span className="flex items-center gap-1 truncate">
                    <Globe2 className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{t.season}</span>
                  </span>
                </div>

                <span
                  className="text-[11px] font-medium flex items-center gap-0.5 flex-shrink-0"
                  style={{ color: accentColor }}
                >
                  <span>{t.currentStage}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
