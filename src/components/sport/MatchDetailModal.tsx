import React, { useEffect, useState } from 'react';
import { useSports } from '../../context/useSports';
import { SafeImage } from '../common/SafeImage';
import { F1TrackMap } from './F1TrackMap';
import { sportsService } from '../../services/sportsService';
import { IF1SessionTelemetry, IF1TrackPoint } from '../../types/sports';
import { X, MapPin, Activity, Calendar, Star, ExternalLink, Trophy, Crosshair } from 'lucide-react';
import { evaluatePickOutcome } from '../../utils/gamification';

const telemetryMatchesGpFixture = (
  tel: IF1SessionTelemetry | null,
  match: { status: string; venue?: string; city?: string; tournamentName?: string }
): tel is IF1SessionTelemetry => {
  if (!tel) return false;
  if (match.status === 'LIVE' && tel.status === 'LIVE') return true;
  const hay = `${match.venue || ''} ${match.city || ''} ${match.tournamentName || ''}`.toLowerCase();
  const tokens = `${tel.circuit} ${tel.country}`
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4 && !['circuit', 'international', 'grand', 'prix'].includes(w));
  return tokens.some((tok) => hay.includes(tok));
};

export const MatchDetailModal: React.FC = () => {
  const { selectedMatch } = useSports();
  if (!selectedMatch) return null;
  return <MatchDetailModalContent key={selectedMatch.id} />;
};

const MatchDetailModalContent: React.FC = () => {
  const { selectedMatch, setSelectedMatch, favorites, toggleFavorite, picks, setMatchPick } = useSports();
  const [circuitMap, setCircuitMap] = useState<{ points: IF1TrackPoint[]; lengthMeters?: number } | null>(null);
  const [gpTelemetry, setGpTelemetry] = useState<IF1SessionTelemetry | null>(null);
  const [selectedDriverNum, setSelectedDriverNum] = useState<number | null>(null);

  useEffect(() => {
    if (!selectedMatch) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMatch(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMatch, setSelectedMatch]);

  useEffect(() => {
    if (!selectedMatch || selectedMatch.sport !== 'racing' || selectedMatch.leagueSlug !== 'f1') {
      return;
    }

    let cancelled = false;
    const loadRaceContext = async (force = false) => {
      const [mapRes, telRes] = await Promise.all([
        sportsService.getF1CircuitMapByQuery(
          selectedMatch.venue || '',
          selectedMatch.city || '',
          selectedMatch.tournamentName || ''
        ),
        sportsService.getF1LatestSessionTelemetry(force),
      ]);
      if (cancelled) return;
      setCircuitMap(mapRes.points.length > 0 ? mapRes : null);
      setGpTelemetry(telemetryMatchesGpFixture(telRes, selectedMatch) ? telRes : null);
    };

    loadRaceContext(false);
    const interval =
      selectedMatch.status === 'LIVE'
        ? setInterval(() => {
            loadRaceContext(true);
          }, 10000)
        : null;

    return () => {
      cancelled = true;
      if (interval) clearInterval(interval);
    };
  }, [selectedMatch]);

  if (!selectedMatch) return null;

  const isLive = selectedMatch.status === 'LIVE';
  const isFinished = selectedMatch.status === 'FINISHED';
  const isPinned = favorites.includes(selectedMatch.id);
  const currentPick = picks[selectedMatch.id];
  const pickOutcome = evaluatePickOutcome(selectedMatch, currentPick);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={() => setSelectedMatch(null)}
      role="dialog"
      aria-modal="true"
      aria-label={`${selectedMatch.homeTeam.name} vs ${selectedMatch.awayTeam.name}`}
    >
      <div
        className={`relative w-full ${
          selectedMatch.sport === 'racing' && selectedMatch.leagueSlug === 'f1'
            ? 'max-w-3xl'
            : 'max-w-2xl'
        } bg-arena-900 border border-white/[0.12] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-arena-950 gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <SafeImage
              src={selectedMatch.tournamentLogo}
              alt={selectedMatch.tournamentName}
              className="w-8 h-8 rounded-md object-contain bg-arena-900 p-1 border border-white/[0.08] flex-shrink-0"
            />
            <div className="min-w-0">
              <span className="text-xs sm:text-sm font-semibold text-white block truncate">
                {selectedMatch.tournamentName}
              </span>
              <div className="flex items-center gap-2 text-[11px] text-arena-400 font-mono mt-0.5">
                <span className="truncate">{selectedMatch.round}</span>
                <span>·</span>
                <span className="flex items-center gap-1 text-arena-300 flex-shrink-0">
                  <Calendar className="w-3 h-3 text-arena-400" />
                  {selectedMatch.date}
                  {selectedMatch.time ? ` · ${selectedMatch.time}` : ''}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => toggleFavorite(selectedMatch.id)}
              className={`p-2 rounded-lg border transition-colors ${
                isPinned
                  ? 'bg-amber-500/15 border-amber-500/35 text-amber-400'
                  : 'bg-arena-900 border-white/[0.08] text-arena-400 hover:text-white'
              }`}
              aria-label={isPinned ? 'Unpin match' : 'Pin match'}
            >
              <Star className={`w-4 h-4 ${isPinned ? 'fill-amber-400' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setSelectedMatch(null)}
              className="p-2 text-arena-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
              aria-label="Close match details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          {selectedMatch.sport === 'racing' ? (
            <div className="space-y-4">
              <div className="p-4 sm:p-5 rounded-xl bg-arena-950 border border-white/[0.07] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {selectedMatch.tournamentName}
                    </h3>
                    <p className="text-xs text-arena-400 font-mono mt-0.5">
                      {selectedMatch.venue}
                      {selectedMatch.city ? ` · ${selectedMatch.city}` : ''}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold w-fit ${
                      isLive
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/35'
                        : 'bg-white/[0.05] text-arena-300 border border-white/[0.08]'
                    }`}
                  >
                    {selectedMatch.liveStatusText || selectedMatch.status}
                  </span>
                </div>

                {selectedMatch.score.f1Details?.sessions && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-arena-300">
                      Weekend Sessions
                    </h4>
                    <div className="divide-y divide-white/[0.06] rounded-lg border border-white/[0.07] overflow-hidden">
                      {selectedMatch.score.f1Details.sessions.map((s, idx) => (
                        <div
                          key={`${s.name}-${idx}`}
                          className="flex items-center justify-between px-3.5 py-2.5 bg-arena-900 text-xs"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-mono font-semibold text-white w-12">{s.name}</span>
                            <span className="text-arena-400 font-mono">
                              {s.date} · {s.time}
                            </span>
                          </div>
                          <div>
                            {s.winner ? (
                              <span className="text-emerald-400 font-medium">{s.winner}</span>
                            ) : (
                              <span className="font-mono text-[11px] text-arena-400">
                                {s.state === 'in' ? 'LIVE' : s.state === 'post' ? 'Final' : 'Scheduled'}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(gpTelemetry?.trackOutline.length || circuitMap?.points.length) && (
                  <F1TrackMap
                    circuit={gpTelemetry?.circuit || selectedMatch.venue}
                    sessionStatus={
                      gpTelemetry?.status ||
                      (isLive ? 'LIVE' : isFinished ? 'COMPLETED' : 'UPCOMING')
                    }
                    trackOutline={
                      gpTelemetry?.trackOutline.length
                        ? gpTelemetry.trackOutline
                        : circuitMap?.points || []
                    }
                    carPositions={gpTelemetry?.carPositions || []}
                    rows={gpTelemetry?.rows || []}
                    selectedDriverNumber={selectedDriverNum}
                    onSelectDriver={setSelectedDriverNum}
                    snapshotTime={gpTelemetry?.snapshotTime}
                    trackLengthMeters={gpTelemetry?.trackLengthMeters || circuitMap?.lengthMeters}
                    trackFlag={gpTelemetry?.trackFlag}
                    restricted={gpTelemetry?.restricted ?? isLive}
                  />
                )}

                {gpTelemetry && gpTelemetry.rows.length > 0 ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-semibold text-arena-300">
                        {gpTelemetry.status === 'LIVE' ? 'Live Running Order & Timings' : `${gpTelemetry.sessionName} Classification`}
                      </h4>
                      {gpTelemetry.updatedAt && (
                        <span className="text-[10px] font-mono text-arena-500">
                          Synced {gpTelemetry.updatedAt}
                        </span>
                      )}
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-white/[0.07] bg-arena-900">
                      <table className="w-full text-left text-[11px] font-mono tabular-nums">
                        <thead className="bg-white/[0.02] text-arena-500 text-[10px] uppercase border-b border-white/[0.06]">
                          <tr>
                            <th className="py-2 pl-3 pr-1.5 w-8 text-center">POS</th>
                            <th className="py-2 px-2">DRIVER</th>
                            <th className="py-2 px-1.5 text-center">LAPS</th>
                            <th className="py-2 px-1.5 text-center hidden sm:table-cell">PITS</th>
                            <th className="py-2 px-2 text-right">
                              {gpTelemetry.rows.some((r) => Boolean(r.lastLap || r.bestLap))
                                ? 'BEST/LAST'
                                : 'QUALI'}
                            </th>
                            <th className="py-2 px-2 text-right hidden sm:table-cell">INT</th>
                            <th className="py-2 pl-2 pr-3 text-right">GAP</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.05] text-arena-200">
                          {gpTelemetry.rows.map((r) => {
                            const isSelected = selectedDriverNum === r.driverNumber;
                            return (
                              <tr
                                key={`${r.driverNumber}-${r.pos}`}
                                onClick={() =>
                                  setSelectedDriverNum(isSelected ? null : r.driverNumber)
                                }
                                className={`cursor-pointer transition-colors ${
                                  isSelected ? 'bg-cyan-500/10' : 'hover:bg-white/[0.03]'
                                }`}
                              >
                                <td className="py-1.5 pl-3 pr-1.5 text-center font-semibold">
                                  <span className={r.pos === 1 ? 'text-amber-400' : 'text-arena-400'}>
                                    {r.pos}
                                  </span>
                                </td>
                                <td className="py-1.5 px-2">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span
                                      className="w-0.5 h-4 rounded-full flex-shrink-0"
                                      style={{ backgroundColor: r.teamColor }}
                                    />
                                    <span className="font-bold text-white">{r.code}</span>
                                    <span className="text-arena-400 truncate hidden sm:inline">
                                      {r.name}
                                    </span>
                                  </div>
                                </td>
                                <td className="py-1.5 px-1.5 text-center text-arena-300">
                                  {r.laps || '—'}
                                </td>
                                <td className="py-1.5 px-1.5 text-center hidden sm:table-cell text-arena-400">
                                  {r.pitStops !== undefined ? r.pitStops : '—'}
                                </td>
                                <td className="py-1.5 px-2 text-right text-cyan-300">
                                  {r.lastLap || r.bestLap || r.qualiBest || '—'}
                                </td>
                                <td className="py-1.5 px-2 text-right hidden sm:table-cell text-arena-400">
                                  {r.interval || '—'}
                                </td>
                                <td className="py-1.5 pl-2 pr-3 text-right font-semibold">
                                  <span
                                    className={
                                      r.pos === 1
                                        ? 'text-emerald-400'
                                        : r.dnf
                                        ? 'text-rose-400'
                                        : 'text-white'
                                    }
                                  >
                                    {r.gap}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  selectedMatch.score.f1Details?.podium &&
                  selectedMatch.score.f1Details.podium.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-arena-300">
                        Classification
                      </h4>
                      <div className="space-y-1.5">
                        {selectedMatch.score.f1Details.podium.map((p) => (
                          <div
                            key={p.pos}
                            className="flex items-center justify-between px-3 py-2 rounded-lg bg-arena-900 border border-white/[0.06] text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`font-mono font-semibold w-6 ${
                                  p.pos === 1 ? 'text-amber-400' : 'text-arena-400'
                                }`}
                              >
                                P{p.pos}
                              </span>
                              {p.flag && (
                                <SafeImage
                                  src={p.flag}
                                  alt={p.name}
                                  className="w-4 h-3 rounded-[2px] object-cover"
                                />
                              )}
                              <div className="min-w-0">
                                <span className="font-semibold text-white">{p.name}</span>
                                {p.team && (
                                  <span className="text-[11px] text-arena-400 ml-2">{p.team}</span>
                                )}
                              </div>
                            </div>
                            {p.gap ? (
                              <span className="font-mono text-[11px] text-arena-300">{p.gap}</span>
                            ) : p.pos === 1 ? (
                              <Trophy className="w-3.5 h-3.5 text-amber-400" />
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          ) : selectedMatch.sport === 'cricket' ? (
            <div className="p-4 sm:p-5 rounded-xl bg-arena-950 border border-white/[0.07] space-y-4">
              <div className="space-y-2">
                {[
                  { team: selectedMatch.homeTeam, score: selectedMatch.score.cricketDetails?.homeScore },
                  { team: selectedMatch.awayTeam, score: selectedMatch.score.cricketDetails?.awayScore },
                ].map(({ team, score }, idx) => (
                  <div
                    key={`${team.id}-${idx}`}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg bg-arena-900 border border-white/[0.07]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <SafeImage
                        src={team.logo}
                        alt={team.name}
                        className="w-8 h-8 rounded-md object-contain bg-arena-950 p-1 flex-shrink-0"
                      />
                      <span className="text-sm font-semibold text-white truncate">{team.name}</span>
                    </div>
                    <span className="font-mono font-semibold text-sm text-white tabular-nums flex-shrink-0">
                      {score || 'Yet to bat'}
                    </span>
                  </div>
                ))}
              </div>

              {(selectedMatch.score.cricketDetails?.sessionText ||
                selectedMatch.score.cricketDetails?.tossOrNote) && (
                <div className="p-3 rounded-lg bg-arena-900 border border-white/[0.07] text-xs space-y-1">
                  {selectedMatch.score.cricketDetails?.sessionText && (
                    <div className="font-mono font-semibold text-sky-400">
                      {selectedMatch.score.cricketDetails.sessionText}
                    </div>
                  )}
                  {selectedMatch.score.cricketDetails?.tossOrNote && (
                    <div className="text-arena-300">
                      {selectedMatch.score.cricketDetails.tossOrNote}
                    </div>
                  )}
                </div>
              )}

              {selectedMatch.score.cricketDetails?.innings &&
                selectedMatch.score.cricketDetails.innings.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-arena-300">Innings Summary</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedMatch.score.cricketDetails.innings.map((inn, i) => (
                        <div
                          key={i}
                          className="p-2.5 rounded-lg bg-arena-900 border border-white/[0.07] flex items-center justify-between text-xs"
                        >
                          <span className="font-medium text-arena-200 truncate pr-2">{inn.team}</span>
                          <span className="font-mono font-semibold text-white tabular-nums">
                            {inn.score} {inn.overs ? `(${inn.overs})` : ''}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          ) : (
            <div className="p-4 sm:p-5 rounded-xl bg-arena-950 border border-white/[0.07]">
              <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4">
                <div className="flex flex-col items-center text-center space-y-2 min-w-0">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-arena-900 border border-white/[0.08] p-2 flex items-center justify-center">
                    <SafeImage
                      src={selectedMatch.homeTeam.logo}
                      alt={selectedMatch.homeTeam.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-tight">
                    {selectedMatch.homeTeam.name}
                  </h3>
                  {selectedMatch.homeTeam.record && (
                    <span className="text-[11px] font-mono text-arena-400 tabular-nums">
                      {selectedMatch.homeTeam.record}
                    </span>
                  )}
                </div>

                <div className="flex flex-col items-center justify-center text-center flex-shrink-0">
                  {selectedMatch.score.home !== undefined && selectedMatch.score.away !== undefined ? (
                    <div className="text-2xl sm:text-3xl font-bold font-mono text-white px-3.5 py-1.5 bg-arena-900 rounded-lg border border-white/[0.1] tabular-nums whitespace-nowrap">
                      {selectedMatch.score.home} - {selectedMatch.score.away}
                    </div>
                  ) : (
                    <div className="px-3 py-2 rounded-lg bg-arena-900 border border-white/[0.08] text-xs font-mono font-semibold text-arena-300">
                      VS
                    </div>
                  )}
                  <span
                    className={`text-[11px] font-mono font-medium mt-2 ${
                      isLive ? 'text-rose-400' : 'text-arena-400'
                    }`}
                  >
                    {selectedMatch.liveStatusText || selectedMatch.status}
                  </span>
                </div>

                <div className="flex flex-col items-center text-center space-y-2 min-w-0">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-arena-900 border border-white/[0.08] p-2 flex items-center justify-center">
                    <SafeImage
                      src={selectedMatch.awayTeam.logo}
                      alt={selectedMatch.awayTeam.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-tight">
                    {selectedMatch.awayTeam.name}
                  </h3>
                  {selectedMatch.awayTeam.record && (
                    <span className="text-[11px] font-mono text-arena-400 tabular-nums">
                      {selectedMatch.awayTeam.record}
                    </span>
                  )}
                </div>
              </div>

              {selectedMatch.score.linescores && selectedMatch.score.linescores.length > 0 && (
                <div className="mt-5 pt-4 border-t border-white/[0.07] overflow-x-auto">
                  <table className="w-full text-xs font-mono tabular-nums text-center">
                    <thead className="text-arena-500 border-b border-white/[0.06]">
                      <tr>
                        <th className="py-2 text-left">TEAM</th>
                        {selectedMatch.score.linescores.map((q) => (
                          <th key={q.label} className="py-2 px-2">
                            {q.label}
                          </th>
                        ))}
                        <th className="py-2 pl-2 text-right text-white">T</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05] text-arena-200">
                      <tr>
                        <td className="py-2 text-left font-semibold text-white">
                          {selectedMatch.homeTeam.code || selectedMatch.homeTeam.name}
                        </td>
                        {selectedMatch.score.linescores.map((q) => (
                          <td key={q.label} className="py-2 px-2">
                            {q.home}
                          </td>
                        ))}
                        <td className="py-2 pl-2 text-right font-semibold text-white">
                          {selectedMatch.score.home ?? '-'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 text-left font-semibold text-white">
                          {selectedMatch.awayTeam.code || selectedMatch.awayTeam.name}
                        </td>
                        {selectedMatch.score.linescores.map((q) => (
                          <td key={q.label} className="py-2 px-2">
                            {q.away}
                          </td>
                        ))}
                        <td className="py-2 pl-2 text-right font-semibold text-white">
                          {selectedMatch.score.away ?? '-'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {selectedMatch.score.leaders && selectedMatch.score.leaders.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedMatch.score.leaders.slice(0, 4).map((l, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-arena-900 border border-white/[0.07] text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <SafeImage
                          src={l.headshot}
                          alt={l.player}
                          className="w-7 h-7 rounded-full object-cover bg-arena-950 border border-white/[0.08] flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-white truncate">{l.player}</div>
                          <div className="text-[10px] font-mono text-arena-400">{l.category}</div>
                        </div>
                      </div>
                      <span className="font-mono font-semibold text-orange-400 flex-shrink-0">
                        {l.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {selectedMatch.sport === 'combat' && selectedMatch.score.combatDetails && (
                <div className="mt-4 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-arena-300">
                  <span>Weight: {selectedMatch.score.combatDetails.weightClass}</span>
                  <span>Scheduled: {selectedMatch.score.combatDetails.maxRounds} Rounds</span>
                  {selectedMatch.score.combatDetails.winner && (
                    <span className="text-emerald-400 font-semibold">
                      Winner: {selectedMatch.score.combatDetails.winner}
                    </span>
                  )}
                </div>
              )}

              {(!isFinished || currentPick) && (
                <div className="mt-4 pt-4 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-arena-400">
                    <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
                    <span>
                      {isFinished
                        ? pickOutcome === 'won'
                          ? 'Prediction Verified (+35 XP)'
                          : 'Prediction Missed'
                        : currentPick
                        ? 'Prediction Locked (+15 XP)'
                        : 'Lock Winner Prediction (+15 XP)'}
                    </span>
                  </div>
                  {!isFinished && (
                    <div className="flex items-center gap-1.5">
                      {(['home', 'away'] as const).map((side) => {
                        const tm = side === 'home' ? selectedMatch.homeTeam : selectedMatch.awayTeam;
                        const active = currentPick === side;
                        return (
                          <button
                            key={side}
                            type="button"
                            onClick={() => setMatchPick(selectedMatch.id, side)}
                            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold border transition-colors ${
                              active
                                ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300'
                                : 'bg-arena-900 border-white/[0.08] text-arena-300 hover:text-white hover:border-white/[0.2]'
                            }`}
                          >
                            {tm.code || tm.name.split(' ').slice(0, 2).join(' ')}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {selectedMatch.keyEvents && selectedMatch.keyEvents.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-arena-300 mb-2.5">
                <Activity className="w-3.5 h-3.5 text-rose-400" />
                <span>Match Events</span>
              </div>
              <div className="space-y-1.5">
                {selectedMatch.keyEvents.map((evt, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-lg bg-arena-950 border border-white/[0.06]"
                  >
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-white/[0.05] text-white border border-white/[0.08] flex-shrink-0 tabular-nums">
                      {evt.minute || '·'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white flex items-center gap-2">
                        <span>{evt.player}</span>
                        <span className="text-[10px] uppercase font-mono text-arena-300 px-1.5 py-0.2 bg-white/[0.05] rounded border border-white/[0.08]">
                          {evt.type}
                        </span>
                      </p>
                      <p className="text-xs text-arena-400 mt-0.5">{evt.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3 text-xs text-arena-400">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-arena-500" />
              <span>
                {selectedMatch.venue}
                {selectedMatch.city ? `, ${selectedMatch.city}` : ''}
              </span>
            </div>

            {selectedMatch.externalUrl && (
              <a
                href={selectedMatch.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white hover:underline font-medium"
              >
                <span>ESPN Match Center</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
