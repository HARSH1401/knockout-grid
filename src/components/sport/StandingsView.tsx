import React, { useState, useEffect } from 'react';
import { IStanding, SportType } from '../../types/sports';
import { Trophy, Crown, Flame, ShieldAlert, Award, ChevronRight, Gauge, Zap, Users, LayoutGrid, Columns } from 'lucide-react';
import { F1_CONSTRUCTOR_STANDINGS, F1_CONSTRUCTOR_COLORS } from '../../services/mockData/f1Data';
import { sportsService } from '../../services/sportsService';

interface StandingsViewProps {
  standings: IStanding[];
  sport: SportType;
  accentColor: string;
}

export const StandingsView: React.FC<StandingsViewProps> = ({
  standings,
  sport,
  accentColor
}) => {
  const [conferenceTab, setConferenceTab] = useState<'East' | 'West'>('East');
  const [f1ViewMode, setF1ViewMode] = useState<'both' | 'drivers' | 'constructors'>('both');
  const [constructorStandings, setConstructorStandings] = useState(F1_CONSTRUCTOR_STANDINGS);

  useEffect(() => {
    if (sport === 'formula1') {
      sportsService.getF1ConstructorStandings().then((data) => {
        if (data && data.length > 0) {
          setConstructorStandings(data);
        }
      });
    }
  }, [sport]);

  const displayStandings =
    sport === 'basketball'
      ? standings.filter((s) => s.conference === conferenceTab)
      : standings;

  const isF1 = sport === 'formula1';

  return (
    <div className="space-y-6">
      {/* Basketball Conference Switcher */}
      {sport === 'basketball' && (
        <div className="flex items-center gap-2 bg-arena-900/80 p-1.5 rounded-2xl border border-white/[0.08] w-fit shadow-lg">
          <button
            onClick={() => setConferenceTab('East')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 ${
              conferenceTab === 'East'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Eastern Conference
          </button>
          <button
            onClick={() => setConferenceTab('West')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 ${
              conferenceTab === 'West'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Western Conference
          </button>
        </div>
      )}

      {/* Formula 1 View Mode Switcher */}
      {isF1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-arena-900/80 p-2 rounded-2xl border border-white/[0.08] backdrop-blur-md shadow-lg">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setF1ViewMode('both')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
                f1ViewMode === 'both'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'text-slate-400 hover:text-white bg-arena-950/60 border border-white/5'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Side-by-Side (WDC &amp; WCC)</span>
            </button>
            <button
              onClick={() => setF1ViewMode('drivers')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
                f1ViewMode === 'drivers'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'text-slate-400 hover:text-white bg-arena-950/60 border border-white/5'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Drivers Only (WDC)</span>
            </button>
            <button
              onClick={() => setF1ViewMode('constructors')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
                f1ViewMode === 'constructors'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'text-slate-400 hover:text-white bg-arena-950/60 border border-white/5'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Constructors Only (WCC)</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Auto-Responsive Layout</span>
          </div>
        </div>
      )}

      {/* FORMULA 1 DEDICATED SIDE-BY-SIDE / RESPONSIVE VIEW */}
      {isF1 ? (
        <div className={`grid gap-6 ${
          f1ViewMode === 'both' ? 'grid-cols-1 xl:grid-cols-2' : 'grid-cols-1'
        }`}>
          {/* Card 1: World Drivers' Championship (WDC) */}
          {(f1ViewMode === 'both' || f1ViewMode === 'drivers') && (
            <div className="bg-arena-900/85 rounded-3xl border border-white/[0.08] overflow-hidden shadow-2xl backdrop-blur-xl flex flex-col justify-between">
              <div>
                {/* Card Header */}
                <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-arena-950/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400 flex-shrink-0 shadow-inner">
                      <Trophy className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-extrabold text-white font-display truncate">
                        2026 World Drivers' Championship (WDC)
                      </h3>
                      <p className="text-[11px] text-slate-400 truncate">
                        Top 20 Formula 1 World Championship Standings
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-red-400 bg-red-600/10 px-2.5 py-1 rounded-xl border border-red-500/20 flex-shrink-0 font-bold">
                    WDC Points
                  </span>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-arena-950/90 text-slate-400 font-bold uppercase tracking-wider border-b border-white/[0.08]">
                      <tr>
                        <th className="py-3.5 pl-4 sm:pl-5 w-12 text-center">POS</th>
                        <th className="py-3.5 px-3 min-w-[160px]">DRIVER</th>
                        <th className="py-3.5 px-2 text-center">WINS</th>
                        <th className="py-3.5 px-2 text-center hidden sm:table-cell">POD</th>
                        <th className="py-3.5 pr-4 sm:pr-5 text-right font-black text-white">PTS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] font-medium text-slate-200">
                      {standings.map((row) => {
                        const isLeader = row.rank === 1;
                        const teamColor = row.teamId && F1_CONSTRUCTOR_COLORS[row.teamId] ? F1_CONSTRUCTOR_COLORS[row.teamId] : '#E8002D';

                        return (
                          <tr
                            key={`wdc-${row.teamId}-${row.rank}`}
                            className={`hover:bg-white/[0.04] transition-colors ${
                              isLeader ? 'bg-red-500/[0.03]' : ''
                            }`}
                          >
                            {/* Position */}
                            <td className="py-3 pl-4 sm:pl-5 text-center">
                              <span
                                className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs font-black font-mono tabular-nums ${
                                  row.rank === 1
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                                    : row.rank === 2
                                    ? 'bg-slate-300/20 text-slate-200 border border-slate-300/40'
                                    : row.rank === 3
                                    ? 'bg-amber-700/20 text-amber-500 border border-amber-600/40'
                                    : 'text-slate-500'
                                }`}
                              >
                                {row.rank}
                              </span>
                            </td>

                            {/* Driver Info */}
                            <td className="py-3 px-3">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                  className="w-1 h-7 rounded-full flex-shrink-0"
                                  style={{ backgroundColor: teamColor }}
                                />
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 font-bold text-white text-xs">
                                    <span className="font-mono text-red-400 text-[10px] font-black">
                                      #{row.driverNumber}
                                    </span>
                                    <span className="truncate">{row.teamName}</span>
                                    {row.driverCode && (
                                      <span className="font-mono text-[9px] font-black text-slate-300 bg-white/10 px-1 py-0.2 rounded">
                                        {row.driverCode}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[10px] text-slate-400 font-mono truncate">
                                    {row.constructorName}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* Wins */}
                            <td className="py-3 px-2 text-center font-mono font-bold text-emerald-400 tabular-nums">
                              {row.wins ?? 0}
                            </td>

                            {/* Podiums */}
                            <td className="py-3 px-2 text-center font-mono text-slate-300 tabular-nums hidden sm:table-cell">
                              {row.podiums ?? 0}
                            </td>

                            {/* Points */}
                            <td className="py-3 pr-4 sm:pr-5 text-right font-black font-mono text-white text-sm tabular-nums">
                              {row.points}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table Footer */}
              <div className="p-3.5 border-t border-white/[0.08] bg-arena-950/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Leader: {standings[0]?.teamName}</span>
                <span className="text-slate-300 font-semibold">{standings[0]?.points} PTS Total</span>
              </div>
            </div>
          )}

          {/* Card 2: World Constructors' Championship (WCC) */}
          {(f1ViewMode === 'both' || f1ViewMode === 'constructors') && (
            <div className="bg-arena-900/85 rounded-3xl border border-white/[0.08] overflow-hidden shadow-2xl backdrop-blur-xl flex flex-col justify-between">
              <div>
                {/* Card Header */}
                <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-arena-950/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400 flex-shrink-0 shadow-inner">
                      <Users className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-extrabold text-white font-display truncate">
                        2026 World Constructors' Championship (WCC)
                      </h3>
                      <p className="text-[11px] text-slate-400 truncate">
                        Official Garages &amp; Factory Championship
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono text-red-400 bg-red-600/10 px-2.5 py-1 rounded-xl border border-red-500/20 flex-shrink-0 font-bold">
                    WCC Points
                  </span>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-arena-950/90 text-slate-400 font-bold uppercase tracking-wider border-b border-white/[0.08]">
                      <tr>
                        <th className="py-3.5 pl-4 sm:pl-5 w-12 text-center">POS</th>
                        <th className="py-3.5 px-3 min-w-[160px]">CONSTRUCTOR</th>
                        <th className="py-3.5 px-2 text-center hidden md:table-cell">DRIVERS</th>
                        <th className="py-3.5 px-2 text-center">WINS</th>
                        <th className="py-3.5 pr-4 sm:pr-5 text-right font-black text-white">PTS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] font-medium text-slate-200">
                      {constructorStandings.map((team) => {
                        const isLeader = team.rank === 1;
                        const leaderPoints = constructorStandings[0]?.points || 1;
                        const gapToLeader = leaderPoints - team.points;
                        const pct = Math.max(12, Math.round((team.points / leaderPoints) * 100));

                        return (
                          <tr
                            key={`wcc-${team.name}`}
                            className={`hover:bg-white/[0.04] transition-colors ${
                              isLeader ? 'bg-red-500/[0.03]' : ''
                            }`}
                          >
                            {/* Position */}
                            <td className="py-3 pl-4 sm:pl-5 text-center">
                              <span
                                className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs font-black font-mono tabular-nums ${
                                  team.rank === 1
                                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                                    : team.rank === 2
                                    ? 'bg-slate-300/20 text-slate-200 border border-slate-300/40'
                                    : team.rank === 3
                                    ? 'bg-amber-700/20 text-amber-500 border border-amber-600/40'
                                    : 'text-slate-500'
                                }`}
                              >
                                {team.rank}
                              </span>
                            </td>

                            {/* Constructor Info */}
                            <td className="py-3 px-3">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div
                                  className="w-1 h-7 rounded-full flex-shrink-0"
                                  style={{ backgroundColor: team.color || '#E8002D' }}
                                />
                                <div className="min-w-0">
                                  <div className="font-bold text-white text-xs truncate">
                                    {team.shortName || team.name}
                                  </div>
                                  <p className="text-[10px] text-slate-400 font-mono truncate">
                                    {team.engine}
                                  </p>
                                </div>
                              </div>
                            </td>

                            {/* Drivers */}
                            <td className="py-3 px-2 text-center font-mono text-slate-300 text-[11px] hidden md:table-cell truncate">
                              {team.drivers}
                            </td>

                            {/* Wins */}
                            <td className="py-3 px-2 text-center font-mono font-bold text-emerald-400 tabular-nums">
                              {team.wins}
                            </td>

                            {/* Points & Progress Bar */}
                            <td className="py-3 pr-4 sm:pr-5 text-right font-mono tabular-nums">
                              <div className="font-black text-white text-sm">{team.points}</div>
                              <div className="text-[9px] text-slate-400">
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

              {/* Table Footer */}
              <div className="p-3.5 border-t border-white/[0.08] bg-arena-950/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Top Constructor: {constructorStandings[0]?.name}</span>
                <span className="text-slate-300 font-semibold">{constructorStandings[0]?.points} PTS</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* STANDARD SINGLE TABLE FOR OTHER SPORTS */
        <div className="bg-arena-900/85 rounded-3xl border border-white/[0.08] overflow-hidden shadow-2xl backdrop-blur-xl">
          <div className="p-4 sm:p-5 border-b border-white/[0.08] bg-arena-950/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-5 h-5 flex-shrink-0" style={{ color: accentColor }} />
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-white font-display">
                  {sport === 'combat'
                    ? 'Official Pound-for-Pound (P4P) Rankings'
                    : sport === 'cricket'
                    ? 'IPL Official Points Table & Net Run Rate'
                    : 'Official Championship Leaderboard'}
                </h3>
                <p className="text-[11px] text-slate-400">
                  Verified telemetry standings • Updated in real time
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-slate-300 bg-white/5 px-3 py-1 rounded-xl border border-white/10 shadow-inner">
                2025/2026 Season
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-arena-950/90 text-slate-400 font-bold uppercase tracking-wider border-b border-white/[0.08]">
                <tr>
                  <th className="py-4 pl-4 sm:pl-6 w-12 text-center">#</th>
                  <th className="py-4 px-4 min-w-[200px]">
                    {sport === 'combat' ? 'Fighter / Division' : 'Club / Team'}
                  </th>
                  <th className="py-4 px-3 text-center">P</th>
                  <th className="py-4 px-3 text-center">W</th>
                  {sport === 'football' && <th className="py-4 px-3 text-center">D</th>}
                  <th className="py-4 px-3 text-center">L</th>
                  {sport === 'football' && (
                    <>
                      <th className="py-4 px-3 text-center hidden md:table-cell">GF</th>
                      <th className="py-4 px-3 text-center hidden md:table-cell">GA</th>
                      <th className="py-4 px-3 text-center">GD</th>
                    </>
                  )}
                  {sport === 'cricket' && <th className="py-4 px-3 text-center">NRR</th>}
                  <th className="py-4 px-4 text-center font-black text-white">PTS</th>
                  <th className="py-4 pr-4 sm:pr-6 text-center hidden sm:table-cell">
                    {sport === 'combat' ? 'Streak' : 'Form'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] font-medium text-slate-200">
                {displayStandings.map((row) => {
                  const isLeader = row.rank === 1;
                  const isTopTier = row.rank <= 4;

                  return (
                    <tr
                      key={`${row.teamId}-${row.rank}`}
                      className={`hover:bg-white/[0.04] transition-colors ${
                        isLeader ? 'bg-white/[0.02]' : ''
                      }`}
                    >
                      {/* Rank Badge */}
                      <td className="py-4 pl-4 sm:pl-6 text-center">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-xs font-black font-mono tabular-nums ${
                            isLeader
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                              : isTopTier
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25'
                              : 'text-slate-500'
                          }`}
                        >
                          {row.rank}
                        </span>
                      </td>

                      {/* Team / Driver / Fighter Info */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg overflow-hidden bg-arena-950 border border-white/10 flex-shrink-0 flex items-center justify-center p-1 shadow-sm">
                            <img
                              src={row.teamLogo}
                              alt={row.teamName}
                              className="w-full h-full object-cover rounded-md"
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 font-bold text-white text-xs sm:text-sm">
                              <span>{row.teamName}</span>
                              {row.isChampion && (
                                <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400 truncate">
                              {row.division || (sport === 'cricket' ? 'IPL' : '')}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Played, Won, Drawn, Lost */}
                      <td className="py-4 px-3 text-center font-mono text-slate-300 tabular-nums">{row.played}</td>
                      <td className="py-4 px-3 text-center font-mono text-emerald-400 font-bold tabular-nums">{row.won}</td>
                      {sport === 'football' && (
                        <td className="py-4 px-3 text-center font-mono text-slate-400 tabular-nums">{row.drawn ?? 0}</td>
                      )}
                      <td className="py-4 px-3 text-center font-mono text-rose-400 tabular-nums">{row.lost}</td>

                      {/* Football GF, GA, GD */}
                      {sport === 'football' && (
                        <>
                          <td className="py-4 px-3 text-center font-mono text-slate-400 hidden md:table-cell tabular-nums">{row.goalsFor ?? 0}</td>
                          <td className="py-4 px-3 text-center font-mono text-slate-400 hidden md:table-cell tabular-nums">{row.goalsAgainst ?? 0}</td>
                          <td className="py-4 px-3 text-center font-mono font-bold text-white tabular-nums">
                            {(row.goalDiff ?? 0) > 0 ? `+${row.goalDiff}` : row.goalDiff ?? 0}
                          </td>
                        </>
                      )}

                      {/* Cricket NRR */}
                      {sport === 'cricket' && (
                        <td className="py-4 px-3 text-center font-mono text-amber-300 font-semibold tabular-nums">
                          {row.nrr ? (row.nrr > 0 ? `+${row.nrr.toFixed(3)}` : row.nrr.toFixed(3)) : '0.000'}
                        </td>
                      )}

                      {/* Points */}
                      <td className="py-4 px-4 text-center font-black font-mono text-white text-sm tabular-nums">
                        {row.points}
                      </td>

                      {/* Form / Streak */}
                      <td className="py-4 pr-4 sm:pr-6 text-center hidden sm:table-cell">
                        {row.streak ? (
                          <span className="text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                            {row.streak}
                          </span>
                        ) : row.form ? (
                          <div className="flex items-center justify-center gap-1">
                            {row.form.map((res, i) => (
                              <span
                                key={i}
                                className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-black font-mono text-white ${
                                  res === 'W'
                                    ? 'bg-emerald-500'
                                    : res === 'D'
                                    ? 'bg-slate-600'
                                    : 'bg-rose-500'
                                }`}
                              >
                                {res}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Footer Qualification Legend */}
          {sport === 'football' && (
            <div className="px-6 py-3 border-t border-white/[0.08] bg-arena-950/50 flex flex-wrap items-center gap-6 text-[11px] text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500/80" />
                <span>UEFA Champions League Qualification (1-4)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded bg-blue-500/80" />
                <span>UEFA Europa League Qualification (5)</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

