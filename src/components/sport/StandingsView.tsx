import React, { useState, useEffect } from 'react';
import { IStanding, SportType, F1ConstructorStanding } from '../../types/sports';
import { SafeImage } from '../common/SafeImage';
import { Trophy, Crown, Users, Columns, TrendingUp, TrendingDown } from 'lucide-react';
import { F1_CONSTRUCTOR_STANDINGS } from '../../services/mockData/f1Data';
import { FOOTBALL_LEAGUES, CRICKET_STANDINGS_LEAGUES, RACING_STANDINGS_SERIES } from '../../services/apiConfig';
import { sportsService, getConstructorColor, CombatDivisionRanking } from '../../services/sportsService';
import { useSports } from '../../context/useSports';

interface StandingsViewProps {
  standings: IStanding[];
  sport: SportType;
  accentColor: string;
  selectedLeague?: string;
  onLeagueChange?: (slug: string) => void;
}

export const StandingsView: React.FC<StandingsViewProps> = ({
  standings,
  sport,
  accentColor,
  selectedLeague,
  onLeagueChange,
}) => {
  const { refreshVersion } = useSports();
  const [conferenceTab, setConferenceTab] = useState<'East' | 'West'>('East');
  const [f1ViewMode, setF1ViewMode] = useState<'both' | 'drivers' | 'constructors'>('both');
  const [constructorStandings, setConstructorStandings] = useState<F1ConstructorStanding[]>(F1_CONSTRUCTOR_STANDINGS);
  const [combatDivisions, setCombatDivisions] = useState<CombatDivisionRanking[]>([]);
  const [selectedCombatDivId, setSelectedCombatDivId] = useState<string>('');

  const isRacing = sport === 'racing';
  const activeRacingLeague =
    selectedLeague && RACING_STANDINGS_SERIES.some((r) => r.slug === selectedLeague)
      ? selectedLeague
      : 'f1';
  const isF1Standings = isRacing && activeRacingLeague === 'f1';
  const isCombat = sport === 'combat';

  useEffect(() => {
    let cancelled = false;
    if (isF1Standings) {
      sportsService.getF1ConstructorStandings().then((data) => {
        if (!cancelled && data && data.length > 0) {
          setConstructorStandings(data);
        }
      });
    }
    if (isCombat) {
      sportsService.getCombatRankings().then((divs) => {
        if (!cancelled && divs.length > 0) {
          setCombatDivisions(divs);
          setSelectedCombatDivId((prev) =>
            divs.some((d) => d.id === prev) ? prev : divs[0].id
          );
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [isF1Standings, isCombat, refreshVersion]);

  const activeCombatDivision = combatDivisions.find((d) => d.id === selectedCombatDivId) || combatDivisions[0];

  const hasConferences =
    sport === 'basketball' ||
    (sport === 'football' &&
      standings.some((s) => s.conference === 'East' || s.conference === 'West'));

  const displayStandings = hasConferences
    ? standings.filter((s) => s.conference === conferenceTab)
    : isCombat && activeCombatDivision
    ? activeCombatDivision.entries
    : standings;

  const seasonBadge = displayStandings[0]?.seasonLabel || `${new Date().getFullYear()} Season`;

  const activeFootballLeague =
    selectedLeague && selectedLeague !== 'all' ? selectedLeague : 'eng.1';
  const activeCricketLeague =
    selectedLeague && CRICKET_STANDINGS_LEAGUES.some((c) => c.id === selectedLeague)
      ? selectedLeague
      : '19430';

  return (
    <div className="space-y-4">
      {/* Football League Switcher */}
      {sport === 'football' && onLeagueChange && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {FOOTBALL_LEAGUES.map((lg) => (
            <button
              key={lg.slug}
              type="button"
              onClick={() => onLeagueChange(lg.slug)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors flex items-center gap-1.5 ${
                activeFootballLeague === lg.slug
                  ? 'bg-white text-zinc-950 border-white font-semibold'
                  : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
              }`}
            >
              <span>{lg.flag}</span>
              <span>{lg.shortName}</span>
            </button>
          ))}
        </div>
      )}

      {/* Racing Championship Switcher */}
      {isRacing && onLeagueChange && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {RACING_STANDINGS_SERIES.map((rg) => (
            <button
              key={rg.slug}
              type="button"
              onClick={() => onLeagueChange(rg.slug)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
                activeRacingLeague === rg.slug
                  ? 'bg-white text-zinc-950 border-white font-semibold'
                  : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
              }`}
            >
              {rg.shortName}
            </button>
          ))}
        </div>
      )}

      {/* Cricket Standings Series Switcher */}
      {sport === 'cricket' && onLeagueChange && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {CRICKET_STANDINGS_LEAGUES.map((lg) => (
            <button
              key={lg.id}
              type="button"
              onClick={() => onLeagueChange(lg.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
                activeCricketLeague === lg.id
                  ? 'bg-white text-zinc-950 border-white font-semibold'
                  : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
              }`}
            >
              {lg.name}
            </button>
          ))}
        </div>
      )}

      {/* Conference Switcher (NBA / MLS) */}
      {hasConferences && (
        <div className="flex items-center gap-1 bg-arena-900 p-1 rounded-lg border border-white/[0.08] w-fit">
          {(['East', 'West'] as const).map((conf) => (
            <button
              key={conf}
              type="button"
              onClick={() => setConferenceTab(conf)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                conferenceTab === conf
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'text-arena-400 hover:text-white'
              }`}
            >
              {conf}ern Conference
            </button>
          ))}
        </div>
      )}

      {/* Combat Division Selector */}
      {isCombat && combatDivisions.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {combatDivisions.slice(0, 12).map((div) => (
            <button
              key={div.id}
              type="button"
              onClick={() => setSelectedCombatDivId(div.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
                activeCombatDivision?.id === div.id
                  ? 'bg-white text-zinc-950 border-white font-semibold'
                  : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
              }`}
            >
              {div.name.replace(' Rankings', '').replace(' (Up to ', ' (').replace(' pounds)', ' lbs)')}
            </button>
          ))}
        </div>
      )}

      {/* Formula 1 View Switcher */}
      {isF1Standings && (
        <div className="flex items-center gap-1 bg-arena-900 p-1 rounded-lg border border-white/[0.08] w-fit max-w-full overflow-x-auto no-scrollbar">
          {[
            { id: 'both', label: 'Side-by-Side', icon: Columns },
            { id: 'drivers', label: 'Drivers (WDC)', icon: Trophy },
            { id: 'constructors', label: 'Constructors (WCC)', icon: Users },
          ].map((opt) => {
            const Icon = opt.icon;
            const active = f1ViewMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setF1ViewMode(opt.id as typeof f1ViewMode)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'text-arena-400 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* F1 DUAL STANDINGS */}
      {isF1Standings ? (
        <div
          className={`grid gap-4 ${
            f1ViewMode === 'both' ? 'grid-cols-1 xl:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {(f1ViewMode === 'both' || f1ViewMode === 'drivers') && (
            <div className="bg-arena-900 rounded-xl border border-white/[0.08] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="px-4 py-3.5 border-b border-white/[0.07] bg-white/[0.02] flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      World Drivers&apos; Championship
                    </h3>
                    <p className="text-[11px] text-arena-400 font-mono">
                      {standings.length} drivers · {seasonBadge}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-arena-300 bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.08]">
                    WDC
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-white/[0.015] text-arena-500 font-mono text-[10px] uppercase border-b border-white/[0.06]">
                      <tr>
                        <th className="py-2.5 pl-4 w-11 text-center">Pos</th>
                        <th className="py-2.5 px-3 min-w-[160px]">Driver</th>
                        <th className="py-2.5 px-2 text-center">Wins</th>
                        <th className="py-2.5 px-2 text-center hidden sm:table-cell">Pod</th>
                        <th className="py-2.5 pr-4 text-right text-arena-200">Pts</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05] text-arena-200">
                      {standings.map((row) => {
                        const teamColor = getConstructorColor(row.constructorName || row.teamId);
                        const leaderPts = standings[0]?.points || 0;
                        const gap = leaderPts - row.points;

                        return (
                          <tr
                            key={`wdc-${row.teamName}-${row.rank}`}
                            className="hover:bg-white/[0.025] transition-colors"
                          >
                            <td className="py-2.5 pl-4 text-center font-mono font-semibold tabular-nums">
                              <span
                                className={
                                  row.rank === 1
                                    ? 'text-amber-400'
                                    : row.rank <= 3
                                    ? 'text-white'
                                    : 'text-arena-500'
                                }
                              >
                                {row.rank}
                              </span>
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                  className="w-0.5 h-6 rounded-full flex-shrink-0"
                                  style={{ backgroundColor: teamColor }}
                                />
                                {row.headshot && (
                                  <SafeImage
                                    src={row.headshot}
                                    alt={row.teamName}
                                    className="w-7 h-7 rounded-md object-cover bg-arena-950 border border-white/[0.08] flex-shrink-0 hidden sm:block"
                                  />
                                )}
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 font-semibold text-white">
                                    {row.driverNumber ? (
                                      <span className="font-mono text-arena-400 text-[10px]">
                                        #{row.driverNumber}
                                      </span>
                                    ) : null}
                                    <span className="truncate">{row.teamName}</span>
                                  </div>
                                  <p className="text-[10px] text-arena-500 font-mono truncate">
                                    {row.constructorName}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-2.5 px-2 text-center font-mono text-emerald-400 tabular-nums">
                              {row.wins ?? 0}
                            </td>
                            <td className="py-2.5 px-2 text-center font-mono text-arena-400 tabular-nums hidden sm:table-cell">
                              {row.podiums ?? 0}
                            </td>
                            <td className="py-2.5 pr-4 text-right font-mono tabular-nums">
                              <div className="font-semibold text-white text-[13px]">{row.points}</div>
                              <div className="text-[10px] text-arena-500">
                                {gap === 0 ? 'Leader' : `-${gap}`}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="px-4 py-2.5 border-t border-white/[0.06] bg-white/[0.015] flex items-center justify-between text-[11px] text-arena-400 font-mono">
                <span>Leader: {standings[0]?.teamName}</span>
                <span className="text-white font-semibold">{standings[0]?.points} PTS</span>
              </div>
            </div>
          )}

          {(f1ViewMode === 'both' || f1ViewMode === 'constructors') && (
            <div className="bg-arena-900 rounded-xl border border-white/[0.08] overflow-hidden flex flex-col justify-between">
              <div>
                <div className="px-4 py-3.5 border-b border-white/[0.07] bg-white/[0.02] flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      World Constructors&apos; Championship
                    </h3>
                    <p className="text-[11px] text-arena-400 font-mono">
                      {constructorStandings.length} teams · {seasonBadge}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-arena-300 bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.08]">
                    WCC
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-white/[0.015] text-arena-500 font-mono text-[10px] uppercase border-b border-white/[0.06]">
                      <tr>
                        <th className="py-2.5 pl-4 w-11 text-center">Pos</th>
                        <th className="py-2.5 px-3 min-w-[160px]">Constructor</th>
                        <th className="py-2.5 px-2 text-center hidden md:table-cell">Drivers</th>
                        <th className="py-2.5 px-2 text-center">Wins</th>
                        <th className="py-2.5 pr-4 text-right text-arena-200">Pts</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05] text-arena-200">
                      {constructorStandings.map((team) => {
                        const leaderPoints = constructorStandings[0]?.points || 1;
                        const gapToLeader = leaderPoints - team.points;
                        const pct = Math.max(4, Math.round((team.points / leaderPoints) * 100));

                        return (
                          <tr
                            key={`wcc-${team.name}`}
                            className="hover:bg-white/[0.025] transition-colors"
                          >
                            <td className="py-2.5 pl-4 text-center font-mono font-semibold tabular-nums">
                              <span
                                className={
                                  team.rank === 1
                                    ? 'text-amber-400'
                                    : team.rank <= 3
                                    ? 'text-white'
                                    : 'text-arena-500'
                                }
                              >
                                {team.rank}
                              </span>
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                  className="w-0.5 h-6 rounded-full flex-shrink-0"
                                  style={{ backgroundColor: team.color }}
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="font-semibold text-white truncate">
                                    {team.shortName || team.name}
                                  </div>
                                  <div className="w-full max-w-[120px] h-1 bg-arena-950 rounded-full overflow-hidden mt-1">
                                    <div
                                      className="h-full rounded-full"
                                      style={{ width: `${pct}%`, backgroundColor: team.color }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-2.5 px-2 text-center font-mono text-arena-400 text-[11px] hidden md:table-cell truncate">
                              {team.drivers}
                            </td>
                            <td className="py-2.5 px-2 text-center font-mono text-emerald-400 tabular-nums">
                              {team.wins}
                            </td>
                            <td className="py-2.5 pr-4 text-right font-mono tabular-nums">
                              <div className="font-semibold text-white text-[13px]">{team.points}</div>
                              <div className="text-[10px] text-arena-500">
                                {gapToLeader === 0 ? 'Leader' : `-${gapToLeader}`}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="px-4 py-2.5 border-t border-white/[0.06] bg-white/[0.015] flex items-center justify-between text-[11px] text-arena-400 font-mono">
                <span>Top Constructor: {constructorStandings[0]?.name}</span>
                <span className="text-white font-semibold">{constructorStandings[0]?.points} PTS</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* STANDARD DATA TABLE */
        <div className="bg-arena-900 rounded-xl border border-white/[0.08] overflow-hidden">
          <div className="px-4 sm:px-5 py-3.5 border-b border-white/[0.07] bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: accentColor }}
              />
              <div>
                <h3 className="text-sm font-semibold text-white">
                  {isCombat
                    ? activeCombatDivision?.name || 'Official UFC Rankings'
                    : hasConferences
                    ? `${conferenceTab}ern Conference`
                    : isRacing
                    ? RACING_STANDINGS_SERIES.find((r) => r.slug === activeRacingLeague)?.name ||
                      'Driver Standings'
                    : sport === 'cricket'
                    ? 'Cricket Standings'
                    : 'League Standings'}
                </h3>
                <p className="text-[11px] text-arena-400 font-mono">{seasonBadge}</p>
              </div>
            </div>

            <span className="text-[11px] font-mono text-arena-400 bg-white/[0.03] px-2.5 py-0.5 rounded border border-white/[0.07] w-fit">
              {displayStandings.length} entries
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead className="bg-white/[0.015] text-arena-500 font-mono text-[10px] uppercase border-b border-white/[0.06]">
                <tr>
                  <th className="py-3 pl-4 sm:pl-5 w-12 text-center">#</th>
                  <th className="py-3 px-3 min-w-[180px]">
                    {isCombat ? 'Fighter' : isRacing ? 'Driver' : 'Team'}
                  </th>

                  {isCombat ? (
                    <>
                      <th className="py-3 px-3 text-center">Record</th>
                      <th className="py-3 px-3 text-center">Defenses</th>
                      <th className="py-3 pr-4 sm:pr-5 text-center">Trend</th>
                    </>
                  ) : isRacing ? (
                    <>
                      <th className="py-3 px-3 text-center">Starts</th>
                      <th className="py-3 px-3 text-center">Gap</th>
                      <th className="py-3 pr-4 sm:pr-5 text-right text-arena-200">PTS</th>
                    </>
                  ) : sport === 'basketball' ? (
                    <>
                      <th className="py-3 px-3 text-center">W</th>
                      <th className="py-3 px-3 text-center">L</th>
                      <th className="py-3 px-3 text-center">PCT</th>
                      <th className="py-3 px-3 text-center">GB</th>
                      <th className="py-3 px-3 text-center hidden sm:table-cell">L10</th>
                      <th className="py-3 pr-4 sm:pr-5 text-center">STRK</th>
                    </>
                  ) : (
                    <>
                      <th className="py-3 px-2.5 text-center">P</th>
                      <th className="py-3 px-2.5 text-center">W</th>
                      <th className="py-3 px-2.5 text-center">D</th>
                      <th className="py-3 px-2.5 text-center">L</th>
                      {sport === 'football' && (
                        <>
                          <th className="py-3 px-2.5 text-center hidden md:table-cell">GF</th>
                          <th className="py-3 px-2.5 text-center hidden md:table-cell">GA</th>
                          <th className="py-3 px-2.5 text-center">GD</th>
                        </>
                      )}
                      {sport === 'cricket' && (
                        <th className="py-3 px-2.5 text-center">NRR</th>
                      )}
                      <th className="py-3 pr-4 sm:pr-5 text-right text-arena-200">PTS</th>
                    </>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-white/[0.05] text-arena-200">
                {displayStandings.map((row) => {
                  const isLeader = row.rank === 1;
                  return (
                    <tr
                      key={`${row.teamId}-${row.rank}`}
                      className="hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="py-2.5 pl-4 sm:pl-5 text-center font-mono text-xs font-semibold tabular-nums">
                        <div className="inline-flex items-center gap-1.5">
                          {row.noteColor && (
                            <span
                              className="w-1 h-4 rounded-full"
                              style={{ backgroundColor: row.noteColor }}
                              title={row.note}
                            />
                          )}
                          <span
                            className={
                              isLeader
                                ? 'text-amber-400'
                                : row.rank <= 4
                                ? 'text-white'
                                : 'text-arena-500'
                            }
                          >
                            {isCombat && row.isChampion && row.rank === 1 ? 'C' : row.rank}
                          </span>
                        </div>
                      </td>

                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <SafeImage
                            src={isCombat && row.headshot ? row.headshot : row.teamLogo}
                            alt={row.teamName}
                            className="w-7 h-7 rounded-md object-cover bg-arena-950 p-0.5 border border-white/[0.08] flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 font-semibold text-white text-xs sm:text-[13px] truncate">
                              <span className="truncate">{row.teamName}</span>
                              {row.isChampion && (
                                <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />
                              )}
                            </div>
                            {(row.note || row.division) && (
                              <p className="text-[11px] text-arena-500 truncate">
                                {row.note || row.division}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      {isCombat ? (
                        <>
                          <td className="py-2.5 px-3 text-center font-mono text-xs font-semibold text-white tabular-nums">
                            {row.won}-{row.lost}
                            {row.drawn ? `-${row.drawn}` : ''}
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono text-xs text-amber-300 tabular-nums">
                            {row.defenses ?? 0}
                          </td>
                          <td className="py-2.5 pr-4 sm:pr-5 text-center font-mono text-xs">
                            {row.trend && row.trend !== '-' ? (
                              <span
                                className={`inline-flex items-center gap-0.5 font-semibold ${
                                  row.trend.startsWith('+') || row.trend.toLowerCase().includes('up')
                                    ? 'text-emerald-400'
                                    : 'text-rose-400'
                                }`}
                              >
                                {row.trend.startsWith('-') ? (
                                  <TrendingDown className="w-3 h-3" />
                                ) : (
                                  <TrendingUp className="w-3 h-3" />
                                )}
                                {row.trend}
                              </span>
                            ) : (
                              <span className="text-arena-600">—</span>
                            )}
                          </td>
                        </>
                      ) : isRacing ? (
                        <>
                          <td className="py-2.5 px-3 text-center font-mono text-xs text-arena-400 tabular-nums">
                            {row.played}
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono text-xs text-arena-400 tabular-nums">
                            {(displayStandings[0]?.points ?? 0) - row.points === 0
                              ? 'Leader'
                              : `-${(displayStandings[0]?.points ?? 0) - row.points}`}
                          </td>
                          <td className="py-2.5 pr-4 sm:pr-5 text-right font-mono font-bold text-white text-[13px] tabular-nums">
                            {row.points}
                          </td>
                        </>
                      ) : sport === 'basketball' ? (
                        <>
                          <td className="py-2.5 px-3 text-center font-mono text-xs font-semibold text-emerald-400 tabular-nums">
                            {row.won}
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono text-xs text-rose-400 tabular-nums">
                            {row.lost}
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono text-xs font-semibold text-white tabular-nums">
                            {row.winPercent || (row.played > 0 ? (row.won / row.played).toFixed(3) : '.000')}
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono text-xs text-arena-400 tabular-nums">
                            {row.gamesBehind || '—'}
                          </td>
                          <td className="py-2.5 px-3 text-center font-mono text-xs text-arena-400 tabular-nums hidden sm:table-cell">
                            {row.lastTen || '—'}
                          </td>
                          <td className="py-2.5 pr-4 sm:pr-5 text-center font-mono text-xs text-amber-300 tabular-nums">
                            {row.streak || '—'}
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="py-2.5 px-2.5 text-center font-mono text-xs text-arena-400 tabular-nums">
                            {row.played}
                          </td>
                          <td className="py-2.5 px-2.5 text-center font-mono text-xs font-semibold text-emerald-400 tabular-nums">
                            {row.won}
                          </td>
                          <td className="py-2.5 px-2.5 text-center font-mono text-xs text-arena-400 tabular-nums">
                            {row.drawn ?? 0}
                          </td>
                          <td className="py-2.5 px-2.5 text-center font-mono text-xs text-rose-400 tabular-nums">
                            {row.lost}
                          </td>
                          {sport === 'football' && (
                            <>
                              <td className="py-2.5 px-2.5 text-center font-mono text-xs text-arena-400 hidden md:table-cell tabular-nums">
                                {row.goalsFor ?? 0}
                              </td>
                              <td className="py-2.5 px-2.5 text-center font-mono text-xs text-arena-400 hidden md:table-cell tabular-nums">
                                {row.goalsAgainst ?? 0}
                              </td>
                              <td className="py-2.5 px-2.5 text-center font-mono text-xs font-medium text-white tabular-nums">
                                {(row.goalDiff ?? 0) > 0 ? `+${row.goalDiff}` : row.goalDiff ?? 0}
                              </td>
                            </>
                          )}
                          {sport === 'cricket' && (
                            <td className="py-2.5 px-2.5 text-center font-mono text-xs text-amber-300 tabular-nums">
                              {row.nrr !== undefined
                                ? row.nrr > 0
                                  ? `+${row.nrr.toFixed(3)}`
                                  : row.nrr.toFixed(3)
                                : '—'}
                            </td>
                          )}
                          <td className="py-2.5 pr-4 sm:pr-5 text-right font-mono font-bold text-white text-[13px] tabular-nums">
                            {row.points}
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {sport === 'football' && (
            <div className="px-4 sm:px-5 py-2.5 border-t border-white/[0.06] bg-white/[0.015] flex flex-wrap items-center gap-4 text-[11px] text-arena-400">
              {Array.from(
                new Map(
                  displayStandings
                    .filter((r) => r.note && r.noteColor)
                    .map((r) => [r.note!, r.noteColor!])
                ).entries()
              ).map(([note, color]) => (
                <div key={note} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: color }} />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
