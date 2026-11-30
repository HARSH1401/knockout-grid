import React, { useState } from 'react';
import { IPlayer, ITeam, SportType } from '../../types/sports';
import { useSports } from '../../context/useSports';
import { SafeImage } from '../common/SafeImage';
import { getConstructorColor } from '../../services/sportsService';
import { RACING_SERIES } from '../../services/apiConfig';
import { Search, ArrowUpRight, X, UserX } from 'lucide-react';

interface TeamsPlayersViewProps {
  teams: ITeam[];
  players: IPlayer[];
  sport: SportType;
  accentColor: string;
  selectedLeague?: string;
  onLeagueChange?: (slug: string) => void;
}

export const TeamsPlayersView: React.FC<TeamsPlayersViewProps> = ({
  teams,
  players,
  sport,
  accentColor: _accentColor,
  selectedLeague = 'all',
  onLeagueChange,
}) => {
  const { setSelectedPlayer } = useSports();
  const [search, setSearch] = useState('');
  const [selectedTeamFilter, setSelectedTeamFilter] = useState<string>('all');
  const isRacing = sport === 'racing';
  const activeSeriesSlug = selectedLeague === 'all' ? 'f1' : selectedLeague;

  const filteredPlayers = players.filter((p) => {
    const q = search.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(q) ||
      p.position.toLowerCase().includes(q) ||
      (p.teamName && p.teamName.toLowerCase().includes(q));

    if (selectedTeamFilter === 'all') return matchesSearch;
    const team = teams.find((t) => t.id === selectedTeamFilter);
    const matchesTeam =
      p.teamId === selectedTeamFilter ||
      (team &&
        p.teamName &&
        (p.teamName.toLowerCase().includes(team.shortName.toLowerCase()) ||
          team.name.toLowerCase().includes(p.teamName.toLowerCase())));

    return matchesSearch && matchesTeam;
  });

  return (
    <div className="space-y-8">
      {/* Racing Series Switcher */}
      {isRacing && onLeagueChange && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {RACING_SERIES.map((series) => (
            <button
              key={series.slug}
              type="button"
              onClick={() => {
                setSelectedTeamFilter('all');
                onLeagueChange(series.slug);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors flex items-center gap-1.5 ${
                activeSeriesSlug === series.slug
                  ? 'bg-white text-zinc-950 border-white font-semibold'
                  : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
              }`}
            >
              <span>{series.flag}</span>
              <span>{series.shortName}</span>
            </button>
          ))}
        </div>
      )}

      {/* Teams / Constructors Grid */}
      {teams.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              {isRacing ? `Teams & Constructors (${teams.length})` : `Teams & Franchises (${teams.length})`}
            </h3>
            <span className="text-[11px] font-mono text-arena-500">Click to filter roster</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {teams.map((team) => {
              const teamColor = isRacing
                ? getConstructorColor(team.name, team.primaryColor)
                : team.primaryColor || '#3f3f46';
              const isSelected = selectedTeamFilter === team.id;

              return (
                <div
                  key={team.id}
                  onClick={() =>
                    setSelectedTeamFilter((prev) => (prev === team.id ? 'all' : team.id))
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedTeamFilter((prev) => (prev === team.id ? 'all' : team.id));
                    }
                  }}
                  className={`broadcast-card rounded-xl p-4 flex flex-col justify-between cursor-pointer relative overflow-hidden ${
                    isSelected ? 'border-white/50 bg-arena-850' : ''
                  }`}
                >
                  <div
                    className="h-0.5 w-full absolute top-0 left-0 right-0"
                    style={{ backgroundColor: teamColor }}
                  />
                  <div className="flex items-center gap-3">
                    <SafeImage
                      src={team.logo}
                      alt={team.name}
                      className="w-10 h-10 rounded-lg object-contain bg-arena-950 p-1.5 border border-white/[0.07] flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-semibold text-white truncate">
                        {team.name}
                      </h4>
                      <p className="text-[11px] font-mono text-arena-400 truncate">
                        {team.record || team.stadium || team.city || team.shortName}
                      </p>
                    </div>
                  </div>

                  {isRacing && team.roster && team.roster.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center gap-2">
                      {team.roster.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPlayer(p);
                          }}
                          className="flex-1 px-2.5 py-1.5 rounded-md bg-arena-950 hover:bg-arena-850 border border-white/[0.07] flex items-center gap-1.5 text-left transition-colors min-w-0"
                        >
                          <span className="text-[10px] font-mono font-semibold text-red-400">
                            #{p.number}
                          </span>
                          <span className="text-xs font-medium text-arena-200 truncate">
                            {p.name.split(' ').pop()}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Athletes / Drivers Directory */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-arena-900 p-3 rounded-xl border border-white/[0.08]">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-arena-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search athletes, drivers, positions, or teams..."
              className="w-full pl-9 pr-9 py-2 rounded-lg bg-arena-950 border border-white/[0.08] text-xs text-white placeholder-arena-500 focus:outline-none focus:border-white/25"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="p-1 text-arena-400 hover:text-white absolute right-2 top-1/2 -translate-y-1/2"
                aria-label="Clear athlete search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {selectedTeamFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedTeamFilter('all')}
              className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] text-xs font-medium text-white flex items-center gap-1.5 w-fit"
            >
              <X className="w-3.5 h-3.5 text-arena-400" />
              <span>Clear team filter</span>
            </button>
          )}
        </div>

        {filteredPlayers.length === 0 ? (
          <div className="py-14 text-center bg-arena-900 rounded-xl border border-white/[0.08] p-6 space-y-3">
            <UserX className="w-6 h-6 mx-auto text-arena-500" />
            <h3 className="text-sm font-semibold text-white">No athletes matched</h3>
            <p className="text-xs text-arena-400 max-w-sm mx-auto">
              Try clearing the team filter or search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setSelectedTeamFilter('all');
              }}
              className="px-3.5 py-1.5 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {filteredPlayers.map((player) => (
              <article
                key={player.id}
                onClick={() => setSelectedPlayer(player)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPlayer(player);
                  }
                }}
                className="broadcast-card rounded-xl p-4 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-start gap-3 mb-3">
                    <SafeImage
                      src={player.photo}
                      alt={player.name}
                      className="w-11 h-11 rounded-lg object-cover bg-arena-950 border border-white/[0.08] flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-sm font-semibold text-white truncate">
                          {player.name}
                        </h4>
                        {player.number !== undefined && (
                          <span className="text-[11px] font-mono text-arena-400 flex-shrink-0">
                            #{player.number}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-arena-400 truncate mt-0.5">{player.position}</p>
                      {player.teamName && (
                        <span className="text-[11px] text-arena-500 block truncate mt-0.5">
                          {player.teamName}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-arena-950 p-2.5 rounded-lg border border-white/[0.06] mb-3 font-mono text-xs tabular-nums">
                    {Object.entries(player.stats)
                      .slice(0, 2)
                      .map(([key, val]) => (
                        <div key={key} className="min-w-0">
                          <span className="text-[10px] text-arena-500 block truncate">{key}</span>
                          <span className="font-semibold text-white text-xs truncate block">{val}</span>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-arena-500">
                  <span className="truncate font-mono">
                    {player.age ? `Age ${player.age}` : player.nickname || 'Active'}
                  </span>
                  <span className="font-medium text-arena-300 group-hover:text-white flex items-center gap-0.5 flex-shrink-0 transition-colors">
                    Profile <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
