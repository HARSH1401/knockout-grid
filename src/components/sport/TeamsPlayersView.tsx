import React, { useState } from 'react';
import { IPlayer, ITeam, SportType } from '../../types/sports';
import TiltedCard from '../reactbits/TiltedCard';
import SpotlightCard from '../reactbits/SpotlightCard';
import { useSports } from '../../context/SportsContext';
import { Search, Sparkles, Users, ArrowRight, X, UserX } from 'lucide-react';
import { F1_CONSTRUCTOR_COLORS, F1_CONSTRUCTOR_STANDINGS } from '../../services/mockData/f1Data';

interface TeamsPlayersViewProps {
  teams: ITeam[];
  players: IPlayer[];
  sport: SportType;
  accentColor: string;
}

export const TeamsPlayersView: React.FC<TeamsPlayersViewProps> = ({
  teams,
  players,
  sport,
  accentColor
}) => {
  const { setSelectedPlayer } = useSports();
  const [search, setSearch] = useState('');
  const [selectedTeamFilter, setSelectedTeamFilter] = useState<string>('all');
  const isF1 = sport === 'formula1';

  const filteredPlayers = players.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.position.toLowerCase().includes(search.toLowerCase()) ||
      (p.teamName && p.teamName.toLowerCase().includes(search.toLowerCase()));
    const matchesTeam =
      selectedTeamFilter === 'all' || p.teamId === selectedTeamFilter;
    return matchesSearch && matchesTeam;
  });

  return (
    <div className="space-y-10">
      {/* Formula 1 Constructors Showcase vs Standard MVPs */}
      {isF1 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-red-500" />
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-white font-display">
                Official 2026 Formula 1 Constructors &amp; Garages
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">10 Official Teams</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
            {teams.map((team) => {
              const teamColor = F1_CONSTRUCTOR_COLORS[team.id] || '#E8002D';

              return (
                <SpotlightCard
                  key={team.id}
                  spotlightColor="rgba(255, 255, 255, 0.12)"
                  className="p-6 flex flex-col justify-between bg-arena-900/85 shadow-xl hover:scale-[1.01] transition-all relative overflow-hidden group"
                >
                  {/* Top Color Accent Line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1.5 shadow-md"
                    style={{ backgroundColor: teamColor }}
                  />

                  <div>
                    {/* Team Header */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-12 h-12 rounded-2xl bg-arena-950 border border-white/10 flex items-center justify-center p-2 shadow-inner"
                          style={{ borderColor: `${teamColor}40` }}
                        >
                          <img
                            src={team.logo}
                            alt={team.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-white font-display leading-tight group-hover:text-red-400 transition-colors">
                            {team.name}
                          </h4>
                          <span className="text-[11px] text-slate-400 font-mono">
                            {team.city}, {team.country}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Team Specs */}
                    <div className="space-y-2 p-3 rounded-2xl bg-arena-950/80 border border-white/5 text-xs font-mono mb-4">
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-slate-500">Team Principal:</span>
                        <span className="font-bold text-white">{team.manager}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-slate-500">World Titles:</span>
                        <span className="font-bold text-amber-400">{team.championships} Titles</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-slate-500">Base HQ:</span>
                        <span className="text-slate-300 truncate max-w-[140px]">{team.stadium}</span>
                      </div>
                    </div>
                  </div>

                  {/* Driver Lineup Pills */}
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 font-mono block mb-1.5">
                      Driver Pairing
                    </span>
                    <div className="flex items-center gap-2">
                      {team.roster && team.roster.length > 0 ? (
                        team.roster.map((p) => (
                          <div
                            key={p.id}
                            onClick={() => setSelectedPlayer(p)}
                            className="flex-1 p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 cursor-pointer transition-all flex items-center gap-2"
                          >
                            <span className="text-[10px] font-black font-mono text-red-400">
                              #{p.number}
                            </span>
                            <span className="text-xs font-bold text-slate-200 truncate">
                              {p.name.split(' ').pop()}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="text-xs font-mono text-slate-400 py-1">
                          Official Paddock Lineup
                        </div>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      ) : (
        /* Standard Featured Star Athletes / MVPs (3D Tilted Cards) */
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white font-display">
              {sport === 'combat'
                ? 'Undisputed World Champions'
                : 'Franchise MVPs & Elite Athletes'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
            {players.slice(0, 5).map((player) => (
              <TiltedCard
                key={player.id}
                imageSrc={player.photo}
                altText={player.name}
                captionText={`${player.name} ${player.flag}`}
                subtitle={`${player.position} ${player.teamName ? `• ${player.teamName}` : ''}`}
                badge={player.nickname || 'STAR ATHLETE'}
                onClick={() => setSelectedPlayer(player)}
                className="h-[320px]"
              />
            ))}
          </div>
        </div>
      )}

      {/* Roster & Player Stats Directory */}
      <div className="space-y-4">
        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-arena-900/80 p-4 rounded-2xl border border-white/[0.08] backdrop-blur-md shadow-lg">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search athletes by name, position or team..."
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

          {teams.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setSelectedTeamFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
                  selectedTeamFilter === 'all'
                    ? 'bg-white text-arena-950 shadow-md scale-[1.01]'
                    : 'bg-arena-950/80 text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                All Franchises
              </button>
              {teams.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTeamFilter(t.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
                    selectedTeamFilter === t.id
                      ? 'bg-white text-arena-950 shadow-md scale-[1.01]'
                      : 'bg-arena-950/80 text-slate-400 hover:text-white border border-white/5'
                  }`}
                >
                  {t.shortName}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Empty State */}
        {filteredPlayers.length === 0 ? (
          <div className="py-16 text-center bg-arena-900/60 rounded-3xl border border-white/[0.08] p-8 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-400">
              <UserX className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white font-display">No athletes found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              No athletes matched your search criteria. Try checking your spelling or clearing the filters.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedTeamFilter('all');
              }}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-all active:scale-95 mt-2"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Players Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {filteredPlayers.map((player) => (
              <SpotlightCard
                key={player.id}
                spotlightColor="rgba(255, 255, 255, 0.12)"
                className="p-5 flex flex-col justify-between cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all bg-arena-900/80 shadow-xl"
                onClick={() => setSelectedPlayer(player)}
              >
                <div>
                  <div className="flex items-start gap-3.5 mb-4">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden bg-arena-950 border border-white/10 flex-shrink-0 shadow-md ring-1 ring-white/5">
                      <img
                        src={player.photo}
                        alt={player.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="text-sm font-extrabold text-white truncate font-display">
                          {player.name}
                        </h4>
                        <span className="text-sm flex-shrink-0">{player.flag}</span>
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">
                        {player.position}
                      </p>
                      {player.teamName && (
                        <span className="text-[11px] font-semibold text-slate-300 block truncate mt-0.5">
                          {player.teamName}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Key Stat Badges */}
                  <div className="grid grid-cols-2 gap-2 bg-arena-950/70 p-3 rounded-xl border border-white/5 mb-4 font-mono text-xs tabular-nums">
                    {Object.entries(player.stats).slice(0, 2).map(([key, val]) => (
                      <div key={key}>
                        <span className="text-[10px] text-slate-500 block truncate">{key}</span>
                        <span className="font-bold text-white text-xs">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
                  <span className="tabular-nums">Age: {player.age} • {player.height}</span>
                  <span className="font-bold text-white flex items-center gap-1 hover:text-rose-400 transition-colors flex-shrink-0">
                    Full Analytics <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
