import React, { useState } from 'react';
import { IFixture, SportType } from '../../types/sports';
import SpotlightCard from '../reactbits/SpotlightCard';
import { 
  Flame, 
  Clock, 
  MapPin, 
  ArrowRight, 
  Activity, 
  CalendarX, 
  Trophy, 
  Shield, 
  Calendar, 
  Timer, 
  Zap, 
  Flag, 
  Radio, 
  CheckCircle2, 
  Layers 
} from 'lucide-react';
import { useSports } from '../../context/SportsContext';
import { F1_LIVE_TIMING_TOWER, F1_CONSTRUCTOR_COLORS } from '../../services/mockData/f1Data';

interface ScheduleViewProps {
  fixtures: IFixture[];
  sport: SportType;
  accentColor: string;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  fixtures,
  sport,
  accentColor
}) => {
  const { setSelectedMatch } = useSports();
  const [filter, setFilter] = useState<'all' | 'live' | 'upcoming' | 'finished'>('all');

  const filtered = fixtures.filter((f) => {
    if (filter === 'all') return true;
    if (filter === 'live') return f.status === 'LIVE';
    if (filter === 'upcoming') return f.status === 'UPCOMING';
    if (filter === 'finished') return f.status === 'FINISHED';
    return true;
  });

  const liveCount = fixtures.filter((f) => f.status === 'LIVE').length;
  const upcomingCount = fixtures.filter((f) => f.status === 'UPCOMING').length;
  const finishedCount = fixtures.filter((f) => f.status === 'FINISHED').length;

  const isF1 = sport === 'formula1';
  const activeF1Race = isF1 ? (fixtures.find(f => f.status === 'LIVE') || fixtures[0]) : null;

  return (
    <div className="space-y-8">
      {/* Formula 1 Dedicated Live Race Control & Timing Tower */}
      {isF1 && activeF1Race && (
        <div className="bg-arena-900/90 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 blur-3xl rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />

          {/* Header Strip: Grand Prix Info & Track Status */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/[0.08] relative z-10">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400 shadow-inner">
                <Flag className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-red-400 font-mono">
                    FIA Formula 1 Live Race Control
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Track Clear
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight mt-0.5">
                  {activeF1Race.tournamentName}
                </h2>
                <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{activeF1Race.venue} • {activeF1Race.city}</span>
                </p>
              </div>
            </div>

            {/* Race Telemetry Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Lap Progress */}
              <div className="px-3.5 py-2 rounded-2xl bg-arena-950/80 border border-white/10 flex items-center gap-2.5 shadow-inner">
                <Timer className="w-4 h-4 text-amber-400" />
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Race Progress</div>
                  <div className="text-xs font-black font-mono text-white tabular-nums">
                    Lap 48 / 53 <span className="text-emerald-400 font-semibold">(90%)</span>
                  </div>
                </div>
              </div>

              {/* DRS Status */}
              <div className="px-3.5 py-2 rounded-2xl bg-arena-950/80 border border-white/10 flex items-center gap-2.5 shadow-inner">
                <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">DRS System</div>
                  <div className="text-xs font-black font-mono text-emerald-400 uppercase">
                    Enabled (Zones 1-3)
                  </div>
                </div>
              </div>

              {/* Purple Fastest Lap */}
              <div className="px-3.5 py-2 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center gap-2.5 shadow-lg">
                <Activity className="w-4 h-4 text-purple-400" />
                <div>
                  <div className="text-[10px] uppercase font-black text-purple-300 tracking-wider">Fastest Lap 🟣</div>
                  <div className="text-xs font-black font-mono text-white tabular-nums">
                    1:21.432 <span className="text-purple-300 font-semibold">(L. Norris)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Grand Prix Timing Tower (Live Paddock Tower) */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-red-500 animate-pulse" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-200 font-display">
                  Official Timing Tower — Top 10 Telemetry
                </h3>
              </div>
              <span className="text-[11px] font-mono text-slate-400">Interval / Pit Strategy</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {F1_LIVE_TIMING_TOWER.map((d) => (
                <div
                  key={d.pos}
                  className="flex items-center justify-between p-3 rounded-2xl bg-arena-950/70 hover:bg-arena-950 border border-white/5 hover:border-white/15 transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Position */}
                    <span className={`w-6 text-center font-mono font-black text-xs ${
                      d.pos === 1 ? 'text-amber-400' : d.pos === 2 ? 'text-slate-200' : d.pos === 3 ? 'text-amber-600' : 'text-slate-500'
                    }`}>
                      P{d.pos}
                    </span>

                    {/* Constructor Color Strip */}
                    <div
                      className="w-1 h-7 rounded-full flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: d.teamColor }}
                    />

                    {/* Driver & Team */}
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-black text-white font-mono">{d.code}</span>
                        <span className="text-xs font-semibold text-slate-300 truncate hidden sm:inline">{d.name}</span>
                        {d.fastestLap && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-purple-500/20 text-purple-300 border border-purple-500/30">
                            FL
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium block truncate -mt-0.5">
                        {d.team}
                      </span>
                    </div>
                  </div>

                  {/* Telemetry Numbers */}
                  <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                    {/* Tyre Compound Badge */}
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black border ${
                      d.tyre === 'S' ? 'bg-red-500/20 border-red-500 text-red-400' :
                      d.tyre === 'M' ? 'bg-amber-500/20 border-amber-500 text-amber-300' :
                      'bg-white/10 border-white/40 text-white'
                    }`}>
                      {d.tyre}
                    </span>

                    {/* Gap / Interval */}
                    <div className="text-right min-w-[70px]">
                      <div className={`font-black ${d.pos === 1 ? 'text-emerald-400' : 'text-white'}`}>
                        {d.gap}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {d.pitStops} {d.pitStops === 1 ? 'Stop' : 'Stops'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 bg-arena-900/80 p-2 rounded-2xl border border-white/[0.08] backdrop-blur-md overflow-x-auto no-scrollbar shadow-lg">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
            filter === 'all'
              ? 'bg-white text-arena-950 shadow-md scale-[1.01]'
              : 'bg-arena-950/80 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          {isF1 ? `All Grands Prix (${fixtures.length})` : `All Fixtures (${fixtures.length})`}
        </button>

        <button
          onClick={() => setFilter('live')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
            filter === 'live'
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25 scale-[1.01]'
              : 'bg-arena-950/80 text-rose-400 hover:bg-rose-500/10 border border-rose-500/20'
          }`}
        >
          <Flame className="w-3.5 h-3.5 fill-current animate-pulse" />
          <span>{isF1 ? `Active Race Weekend (${liveCount})` : `Live In-Play (${liveCount})`}</span>
        </button>

        <button
          onClick={() => setFilter('upcoming')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
            filter === 'upcoming'
              ? 'bg-white text-arena-950 shadow-md scale-[1.01]'
              : 'bg-arena-950/80 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          {isF1 ? `Upcoming Rounds (${upcomingCount})` : `Upcoming Schedule (${upcomingCount})`}
        </button>

        <button
          onClick={() => setFilter('finished')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap active:scale-95 ${
            filter === 'finished'
              ? 'bg-white text-arena-950 shadow-md scale-[1.01]'
              : 'bg-arena-950/80 text-slate-400 hover:text-white border border-white/5'
          }`}
        >
          {isF1 ? `Completed Grands Prix (${finishedCount})` : `Past Results (${finishedCount})`}
        </button>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center bg-arena-900/60 rounded-3xl border border-white/[0.08] p-8 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-slate-400">
            <CalendarX className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white font-display">No fixtures found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            There are currently no {filter} matches scheduled in this channel. Try viewing all fixtures.
          </p>
          <button
            onClick={() => setFilter('all')}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-all active:scale-95 mt-2"
          >
            View All Fixtures
          </button>
        </div>
      ) : (
        /* Fixtures Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          {filtered.map((fixture) => {
            const isLive = fixture.status === 'LIVE';

            return (
              <SpotlightCard
                key={fixture.id}
                spotlightColor={isLive ? 'rgba(244, 63, 94, 0.2)' : 'rgba(255, 255, 255, 0.12)'}
                className={`p-6 flex flex-col justify-between cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all bg-arena-900/85 shadow-xl ${
                  isLive ? 'border-rose-500/30 ring-1 ring-rose-500/20' : ''
                }`}
                onClick={() => setSelectedMatch(fixture)}
              >
                <div>
                  {/* Header (Tournament, Stage, Status) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={fixture.tournamentLogo}
                        alt={fixture.tournamentName}
                        className="w-6 h-6 rounded-md object-cover ring-1 ring-white/10 flex-shrink-0"
                      />
                      <span className="text-xs font-bold text-slate-200 truncate">
                        {fixture.tournamentName}
                      </span>
                      <span className="text-xs text-slate-500 flex-shrink-0">• {fixture.round}</span>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {/* Match Date & Kickoff Badge */}
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-arena-950/80 border border-white/[0.08] text-slate-300 font-mono text-[11px] tabular-nums shadow-inner">
                        <Calendar className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                        <span className="font-semibold text-white">{fixture.date}</span>
                        {fixture.time && <span className="text-slate-400">• {fixture.time}</span>}
                      </div>

                      {/* Status Pill */}
                      {isLive ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-black bg-rose-500 text-white flex items-center gap-1.5 animate-pulse shadow-md shadow-rose-500/30 flex-shrink-0">
                          <Flame className="w-3.5 h-3.5 fill-white" />
                          {fixture.liveStatusText || 'LIVE'}
                        </span>
                      ) : fixture.status === 'UPCOMING' ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-arena-950 text-amber-300 border border-amber-500/20 flex items-center gap-1 flex-shrink-0">
                          <Clock className="w-3 h-3 text-amber-400" />
                          UPCOMING
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-800/80 text-slate-300 border border-slate-700/50 flex-shrink-0">
                          FINAL
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Formula 1 Grand Prix Card Body vs Standard Opponents Grid */}
                  {isF1 ? (
                    <div className="space-y-4 my-5">
                      {/* Grand Prix Details Strip */}
                      <div className="p-4 rounded-2xl bg-arena-950/85 border border-white/10 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Flag className="w-4 h-4 text-red-500" />
                            <span className="text-xs font-black text-white font-display">
                              {fixture.venue}
                            </span>
                          </div>
                          <span className="text-[10px] font-mono font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">
                            53 Laps • 306.72 km
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono flex items-center justify-between pt-1.5 border-t border-white/5">
                          <span>Lap Record: 1:21.046 (Barrichello)</span>
                          <span className="text-slate-300 font-semibold">{fixture.time}</span>
                        </div>
                      </div>

                      {/* 3-Day Race Weekend Flow */}
                      <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                        <div className="p-2 rounded-xl bg-arena-950/70 border border-white/5">
                          <div className="text-[10px] text-slate-500 uppercase">Friday</div>
                          <div className="text-xs font-bold text-slate-300">FP1 &amp; FP2</div>
                        </div>
                        <div className="p-2 rounded-xl bg-arena-950/70 border border-white/5">
                          <div className="text-[10px] text-slate-500 uppercase">Saturday</div>
                          <div className="text-xs font-bold text-amber-300">Qualifying</div>
                        </div>
                        <div className="p-2 rounded-xl bg-red-600/15 border border-red-500/30">
                          <div className="text-[10px] text-red-400 uppercase font-bold">Sunday</div>
                          <div className="text-xs font-black text-white">Grand Prix</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Match Opponents Grid (Football, Basketball, Cricket, Combat) */
                    <div className="grid grid-cols-7 items-center gap-4 my-6">
                      {/* Home Team */}
                      <div className="col-span-3 flex flex-col items-center text-center space-y-2">
                        <div className="w-14 h-14 rounded-2xl bg-arena-950 border border-white/10 p-2 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                          <img
                            src={fixture.homeTeam.logo}
                            alt={fixture.homeTeam.name}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>
                        <span className="text-xs sm:text-sm font-extrabold text-white leading-tight">
                          {fixture.homeTeam.name}
                        </span>
                        {fixture.homeTeam.record && (
                          <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                            {fixture.homeTeam.record}
                          </span>
                        )}
                      </div>

                      {/* Center Score / Versus Display */}
                      <div className="col-span-1 flex flex-col items-center justify-center text-center">
                        {fixture.score.home !== undefined && fixture.score.away !== undefined ? (
                          <div className="flex flex-col items-center">
                            <div className="text-2xl sm:text-3xl font-black font-mono text-white tracking-tight px-3 py-1 bg-arena-950 rounded-xl border border-white/10 shadow-inner tabular-nums">
                              {fixture.score.home} - {fixture.score.away}
                            </div>
                            {fixture.score.quarters && (
                              <span className="text-[10px] text-slate-400 font-mono mt-1 tabular-nums">
                                Q4 Live
                              </span>
                            )}
                          </div>
                        ) : fixture.score.combatDetails ? (
                          <div className="text-center">
                            <span className="text-xs font-mono font-bold text-rose-400 block tabular-nums">
                              R{fixture.score.combatDetails.round}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {fixture.score.combatDetails.weightClass?.split(' ')[0]}
                            </span>
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-arena-950 border border-white/10 flex items-center justify-center text-xs font-black text-rose-500 font-mono shadow-inner">
                            VS
                          </div>
                        )}
                      </div>

                      {/* Away Team */}
                      <div className="col-span-3 flex flex-col items-center text-center space-y-2">
                        <div className="w-14 h-14 rounded-2xl bg-arena-950 border border-white/10 p-2 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                          <img
                            src={fixture.awayTeam.logo}
                            alt={fixture.awayTeam.name}
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>
                        <span className="text-xs sm:text-sm font-extrabold text-white leading-tight">
                          {fixture.awayTeam.name}
                        </span>
                        {fixture.awayTeam.record && (
                          <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                            {fixture.awayTeam.record}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Specific Sport Sub-metrics (Cricket Overs, Combat details) */}
                  {fixture.score.overs && (
                    <div className="p-3 rounded-xl bg-arena-950/80 border border-white/5 text-xs text-slate-300 flex items-center justify-between font-mono mb-4 tabular-nums">
                      <span>Target: {fixture.score.overs.target}</span>
                      <span className="text-amber-400 font-semibold">{fixture.score.overs.rrr}</span>
                    </div>
                  )}
                </div>

                {/* Bottom Footer Details & Match Link */}
                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 truncate pr-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                    <span className="truncate">{fixture.venue}, {fixture.city}</span>
                  </div>

                  <div className="flex items-center gap-1 font-bold text-white group-hover:text-rose-400 transition-colors flex-shrink-0">
                    <span>Match Room</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
