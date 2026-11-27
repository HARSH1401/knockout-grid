import React, { useEffect } from 'react';
import { useSports } from '../../context/SportsContext';
import { X, Flame, Clock, MapPin, Activity, Trophy, ShieldAlert, Award, Calendar } from 'lucide-react';

export const MatchDetailModal: React.FC = () => {
  const { selectedMatch, setSelectedMatch } = useSports();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMatch(null);
    };
    if (selectedMatch) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMatch, setSelectedMatch]);

  if (!selectedMatch) return null;

  const isLive = selectedMatch.status === 'LIVE';

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-arena-950/85 backdrop-blur-md animate-fadeIn"
      onClick={() => setSelectedMatch(null)}
    >
      <div 
        className="relative w-full max-w-2xl bg-arena-900 border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-arena-950/70">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={selectedMatch.tournamentLogo}
              alt={selectedMatch.tournamentName}
              className="w-7 h-7 rounded-lg object-cover ring-1 ring-white/10 flex-shrink-0"
            />
            <div className="min-w-0">
              <span className="text-xs sm:text-sm font-bold text-white block truncate">
                {selectedMatch.tournamentName}
              </span>
              <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono mt-0.5">
                <span className="truncate">{selectedMatch.round}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-slate-300 font-semibold">
                  <Calendar className="w-3 h-3 text-rose-400" />
                  {selectedMatch.date} {selectedMatch.time && `• ${selectedMatch.time}`}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setSelectedMatch(null)}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-all active:scale-95"
            aria-label="Close match details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Formula 1 Grand Prix Control Hub vs Standard Scoreboard */}
          {selectedMatch.sport === 'formula1' ? (
            <div className="space-y-4">
              {/* Grand Prix Banner & Telemetry Header */}
              <div className="p-6 rounded-2xl bg-arena-950/80 border border-white/[0.08] shadow-inner space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-red-400 font-mono">
                      FIA Formula One Race Control
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-white font-display">
                      {selectedMatch.tournamentName}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      {selectedMatch.venue} • {selectedMatch.city}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {isLive ? (
                      <span className="px-3 py-1 rounded-full text-xs font-black bg-red-600 text-white flex items-center gap-1.5 animate-pulse shadow-lg shadow-red-600/30">
                        <Flame className="w-3.5 h-3.5 fill-white" />
                        LAP 48/53 LIVE
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-white border border-white/10">
                        {selectedMatch.status}
                      </span>
                    )}
                  </div>
                </div>

                {/* Circuit Specifications */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center font-mono">
                  <div className="p-3 rounded-xl bg-arena-900 border border-white/5">
                    <div className="text-[10px] text-slate-500 uppercase">Race Distance</div>
                    <div className="text-xs font-black text-white">306.72 km</div>
                  </div>
                  <div className="p-3 rounded-xl bg-arena-900 border border-white/5">
                    <div className="text-[10px] text-slate-500 uppercase">Total Laps</div>
                    <div className="text-xs font-black text-white">53 Laps</div>
                  </div>
                  <div className="p-3 rounded-xl bg-arena-900 border border-white/5">
                    <div className="text-[10px] text-slate-500 uppercase">DRS Zones</div>
                    <div className="text-xs font-black text-emerald-400">3 Detection</div>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-500/15 border border-purple-500/30">
                    <div className="text-[10px] text-purple-300 uppercase font-black">Lap Record</div>
                    <div className="text-xs font-black text-white">1:21.046</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Scoreboard Hub for 1v1 Sports */
            <div className="p-6 rounded-2xl bg-arena-950/80 border border-white/[0.08] shadow-inner">
              <div className="grid grid-cols-7 items-center gap-4">
                {/* Home Team */}
                <div className="col-span-3 flex flex-col items-center text-center space-y-2">
                  <div className="w-16 h-16 rounded-2xl bg-arena-900 border border-white/10 p-2.5 flex items-center justify-center shadow-lg">
                    <img
                      src={selectedMatch.homeTeam.logo}
                      alt={selectedMatch.homeTeam.name}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  <h3 className="text-sm font-extrabold text-white leading-tight">
                    {selectedMatch.homeTeam.name}
                  </h3>
                  {selectedMatch.homeTeam.record && (
                    <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                      {selectedMatch.homeTeam.record}
                    </span>
                  )}
                </div>

                {/* Score / Center */}
                <div className="col-span-1 flex flex-col items-center justify-center text-center">
                  {selectedMatch.score.home !== undefined && selectedMatch.score.away !== undefined ? (
                    <div className="text-3xl font-black font-mono text-white tracking-tight px-3 py-1.5 bg-arena-900 rounded-xl border border-white/10 tabular-nums shadow-inner">
                      {selectedMatch.score.home} - {selectedMatch.score.away}
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-arena-900 border border-white/10 flex items-center justify-center text-xs font-black text-rose-500 font-mono shadow-inner">
                      VS
                    </div>
                  )}
                  {isLive && (
                    <span className="text-[10px] font-bold text-rose-400 flex items-center gap-1 mt-2 animate-pulse">
                      <Flame className="w-3 h-3 fill-rose-500" />
                      {selectedMatch.liveStatusText || 'IN PLAY'}
                    </span>
                  )}
                </div>

                {/* Away Team */}
                <div className="col-span-3 flex flex-col items-center text-center space-y-2">
                  <div className="w-16 h-16 rounded-2xl bg-arena-900 border border-white/10 p-2.5 flex items-center justify-center shadow-lg">
                    <img
                      src={selectedMatch.awayTeam.logo}
                      alt={selectedMatch.awayTeam.name}
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                  <h3 className="text-sm font-extrabold text-white leading-tight">
                    {selectedMatch.awayTeam.name}
                  </h3>
                  {selectedMatch.awayTeam.record && (
                    <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                      {selectedMatch.awayTeam.record}
                    </span>
                  )}
                </div>
              </div>

              {/* Venue & Odds Strip */}
              <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-1.5 truncate pr-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                  <span className="truncate">{selectedMatch.venue}, {selectedMatch.city}</span>
                </div>

                {selectedMatch.homeTeam.odds && (
                  <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums flex-shrink-0">
                    <span>Odds: {selectedMatch.homeTeam.odds} (1)</span>
                    <span>•</span>
                    <span>{selectedMatch.awayTeam.odds} (2)</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Key Timeline Events */}
          {selectedMatch.keyEvents && selectedMatch.keyEvents.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                <Activity className="w-4 h-4 text-rose-400" />
                <span>Live Telemetry Match Progression</span>
              </div>

              <div className="space-y-2.5">
                {selectedMatch.keyEvents.map((evt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-arena-850 border border-white/5"
                  >
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-white/10 text-white flex-shrink-0 tabular-nums">
                      {evt.minute}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span>{evt.player}</span>
                        <span className="text-[10px] uppercase font-bold text-rose-400 px-1.5 py-0.2 bg-rose-500/10 rounded">
                          {evt.type}
                        </span>
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{evt.description}</p>
                    </div>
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
