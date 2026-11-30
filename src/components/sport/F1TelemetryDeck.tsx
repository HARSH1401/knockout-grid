import React, { useState } from 'react';
import { IF1SectorTime, IF1SectorTone, IF1SessionTelemetry } from '../../types/sports';
import { SafeImage } from '../common/SafeImage';
import { F1TrackMap } from './F1TrackMap';
import { Flag, Radio, RefreshCw, AlertTriangle, SlidersHorizontal } from 'lucide-react';
import { useSports } from '../../context/useSports';

interface F1TelemetryDeckProps {
  telemetry: IF1SessionTelemetry;
  livePollEnabled: boolean;
  onToggleLivePoll: () => void;
  onRefresh: () => void;
  refreshing?: boolean;
}

const sectorColorClass = (tone?: IF1SectorTone): string => {
  if (tone === 'purple') return 'text-purple-400 font-semibold';
  if (tone === 'green') return 'text-emerald-400 font-semibold';
  if (tone === 'yellow') return 'text-zinc-200';
  return 'text-arena-500';
};

const renderSectorCell = (cell?: IF1SectorTime, pendingLabel = '—') => {
  if (!cell?.display) {
    return <span className="text-arena-600">{pendingLabel}</span>;
  }
  return <span className={sectorColorClass(cell.tone)}>{cell.display}</span>;
};

export const F1TelemetryDeck: React.FC<F1TelemetryDeckProps> = ({
  telemetry,
  livePollEnabled,
  onToggleLivePoll,
  onRefresh,
  refreshing = false,
}) => {
  const { setIsSettingsOpen } = useSports();
  const isLive = telemetry.status === 'LIVE';
  const isRaceSession = /race|sprint/i.test(telemetry.sessionName);
  const hasSectorData = telemetry.rows.some((r) =>
    Boolean(r.sector1?.display || r.lastLap || r.bestLap)
  );
  const useCompactEspnTable = !hasSectorData;
  const showTrackMap =
    telemetry.trackOutline.length > 0 || telemetry.carPositions.length > 0 || !telemetry.restricted;
  const [lapMode, setLapMode] = useState<'latest' | 'best'>(
    isLive || isRaceSession ? 'latest' : 'best'
  );
  const [selectedDriverNumber, setSelectedDriverNumber] = useState<number | null>(null);

  return (
    <section className="hud-frame bg-arena-900 border border-white/[0.08] rounded-xl p-4 sm:p-5 space-y-4">
      {/* Header Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3.5 border-b border-white/[0.07]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-400 flex-shrink-0">
            <Flag className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-mono font-semibold text-red-400">
                OPENF1 PIT WALL TELEMETRY
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                  isLive
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    : 'bg-white/[0.04] text-emerald-400 border border-white/[0.08]'
                }`}
              >
                <Radio className="w-2.5 h-2.5" />
                {telemetry.status}
              </span>
              {telemetry.updatedAt && (
                <span className="text-[10px] font-mono text-arena-500 tabular-nums">
                  {telemetry.updatedAt}
                </span>
              )}
            </div>
            <h2 className="text-base sm:text-lg font-bold text-white font-display mt-0.5">
              {telemetry.circuit} — {telemetry.sessionName}
            </h2>
            <p className="text-[11px] text-arena-400 font-mono">
              {telemetry.country} · {telemetry.rows.length} Cars ·{' '}
              {useCompactEspnTable
                ? 'Live Intervals, Pit Stops & Circuit Radar'
                : 'S1 / S2 / S3 & Live Track Radar'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Lap Sector Mode Switch (only when sector/lap split telemetry exists) */}
          {!useCompactEspnTable && (
            <div className="flex items-center gap-1 bg-arena-950 p-1 rounded-lg border border-white/[0.08]">
              {[
                { id: 'latest', label: 'Latest / Live Lap' },
                { id: 'best', label: 'Best Sectors' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setLapMode(m.id as 'latest' | 'best')}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono font-medium transition-colors ${
                    lapMode === m.id
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-arena-400 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}

          {isLive && (
            <button
              type="button"
              onClick={onToggleLivePoll}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono border transition-colors ${
                livePollEnabled
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  : 'bg-arena-950 border-white/[0.08] text-arena-400 hover:text-white'
              }`}
              title="Auto-sync OpenF1 sectors and car GPS every 8 seconds"
            >
              {livePollEnabled ? '● 8s Live Poll ON' : 'Live Poll OFF'}
            </button>
          )}

          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-arena-950 hover:bg-arena-850 border border-white/[0.08] text-[11px] font-mono text-arena-300 hover:text-white disabled:opacity-50 transition-colors"
            title="Refresh telemetry"
          >
            <RefreshCw className={`w-3 h-3 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Sync</span>
          </button>
        </div>
      </div>

      {telemetry.restricted && (
        <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-amber-200 font-mono">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <span>
              Live F1 session active — OpenF1 locks car GPS &amp; S1/S2/S3 sector splits without an OpenF1 Bearer token until the race ends. Showing live circuit map, ESPN intervals/gaps, pit stops &amp; Qualifying pace.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-[11px] font-semibold text-amber-100 whitespace-nowrap w-fit transition-colors"
          >
            <SlidersHorizontal className="w-3 h-3" />
            <span>Add OpenF1 Token</span>
          </button>
        </div>
      )}

      {/* Main Split: Track Radar + Full Sector Timing Tower */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        {showTrackMap && (
          <div className="xl:col-span-5">
            <F1TrackMap
              circuit={telemetry.circuit}
              sessionStatus={telemetry.status}
              trackOutline={telemetry.trackOutline}
              carPositions={telemetry.carPositions}
              rows={telemetry.rows}
              selectedDriverNumber={selectedDriverNumber}
              onSelectDriver={setSelectedDriverNumber}
              snapshotTime={telemetry.snapshotTime}
              trackLengthMeters={telemetry.trackLengthMeters}
              trackFlag={telemetry.trackFlag}
              restricted={telemetry.restricted}
            />
          </div>
        )}

        <div className={`${showTrackMap ? 'xl:col-span-7' : 'xl:col-span-12'} bg-arena-950 rounded-xl border border-white/[0.08] overflow-hidden flex flex-col`}>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-[11px] font-mono tabular-nums">
              <thead className="bg-white/[0.02] text-arena-500 text-[10px] uppercase border-b border-white/[0.07]">
                {useCompactEspnTable ? (
                  <tr>
                    <th className="py-2.5 pl-3 pr-1.5 text-center w-9">POS</th>
                    <th className="py-2.5 px-2 min-w-[140px]">DRIVER</th>
                    <th className="py-2.5 px-2 text-center hidden sm:table-cell">STATUS</th>
                    <th className="py-2.5 px-1.5 text-center">LAPS</th>
                    <th className="py-2.5 px-1.5 text-center hidden sm:table-cell">PITS</th>
                    <th className="py-2.5 px-2 text-center hidden md:table-cell">GRID</th>
                    <th className="py-2.5 px-2 text-right">QUALI</th>
                    <th className="py-2.5 px-2 text-right hidden sm:table-cell">INT</th>
                    <th className="py-2.5 pl-2 pr-3 text-right text-arena-200">GAP</th>
                  </tr>
                ) : (
                  <tr>
                    <th className="py-2.5 pl-3 pr-1.5 text-center w-9">POS</th>
                    <th className="py-2.5 px-2 min-w-[130px]">DRIVER</th>
                    <th className="py-2.5 px-1.5 text-center hidden sm:table-cell">TYRE</th>
                    <th className="py-2.5 px-1.5 text-center">LAP</th>
                    <th className="py-2.5 px-2 text-right">S1</th>
                    <th className="py-2.5 px-2 text-right">S2</th>
                    <th className="py-2.5 px-2 text-right">S3</th>
                    <th className="py-2.5 px-2 text-right text-arena-200">
                      {lapMode === 'latest' ? 'FINAL LAP' : 'BEST LAP'}
                    </th>
                    <th className="py-2.5 px-2 text-right hidden md:table-cell">
                      {lapMode === 'latest' ? 'BEST' : 'LAST'}
                    </th>
                    <th className="py-2.5 pl-2 pr-3 text-right">GAP</th>
                  </tr>
                )}
              </thead>
              <tbody className="divide-y divide-white/[0.05] text-arena-200">
                {telemetry.rows.map((d) => {
                  const isSelected = selectedDriverNumber === d.driverNumber;
                  const s1 = lapMode === 'latest' ? d.sector1 : d.bestSector1;
                  const s2 = lapMode === 'latest' ? d.sector2 : d.bestSector2;
                  const s3 = lapMode === 'latest' ? d.sector3 : d.bestSector3;
                  const lapDisplay = lapMode === 'latest' ? d.lastLap || d.bestLap : d.bestLap;
                  const lapTone = lapMode === 'latest' ? d.lastLapTone : d.bestLapTone;

                  return (
                    <tr
                      key={`${d.driverNumber}-${d.pos}`}
                      onClick={() =>
                        setSelectedDriverNumber(isSelected ? null : d.driverNumber)
                      }
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-cyan-500/10'
                          : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="py-2 pl-3 pr-1.5 text-center font-semibold">
                        <span
                          className={
                            d.pos === 1
                              ? 'text-amber-400'
                              : d.pos <= 3
                              ? 'text-white'
                              : 'text-arena-400'
                          }
                        >
                          {d.pos}
                        </span>
                      </td>

                      <td className="py-2 px-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-0.5 h-5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: d.teamColor }}
                          />
                          {d.headshot && (
                            <SafeImage
                              src={d.headshot}
                              alt={d.name}
                              className="w-5 h-5 rounded object-cover bg-arena-900 border border-white/[0.08] flex-shrink-0 hidden md:block"
                              fallbackText={d.code}
                            />
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-white">{d.code}</span>
                              <span className="text-[10px] text-arena-500 hidden sm:inline">
                                #{d.driverNumber}
                              </span>
                              {d.isInLap && (
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse flex-shrink-0"
                                  title="Active flying lap"
                                />
                              )}
                            </div>
                            {useCompactEspnTable && (
                              <div className="text-[10px] text-arena-500 truncate hidden lg:block">
                                {d.team}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>

                      {useCompactEspnTable ? (
                        <>
                          <td className="py-2 px-2 text-center hidden sm:table-cell">
                            <span
                              className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-semibold border ${
                                d.dnf
                                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                                  : /pit/i.test(d.statusLabel || '')
                                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                                  : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                              }`}
                            >
                              {d.dnf
                                ? 'OUT'
                                : /pit/i.test(d.statusLabel || '')
                                ? 'PIT'
                                : d.statusLabel === 'On Track'
                                ? 'TRACK'
                                : (d.statusLabel || 'RUN').toUpperCase().slice(0, 6)}
                            </span>
                          </td>

                          <td className="py-2 px-1.5 text-center text-arena-300">
                            {d.laps || '—'}
                          </td>

                          <td className="py-2 px-1.5 text-center hidden sm:table-cell text-arena-400">
                            {d.pitStops !== undefined ? d.pitStops : '—'}
                          </td>

                          <td className="py-2 px-2 text-center hidden md:table-cell">
                            {d.gridDelta !== undefined ? (
                              <span
                                className={
                                  d.gridDelta > 0
                                    ? 'text-emerald-400'
                                    : d.gridDelta < 0
                                    ? 'text-rose-400'
                                    : 'text-arena-500'
                                }
                                title={d.startPos ? `Started P${d.startPos}` : undefined}
                              >
                                {d.gridDelta > 0
                                  ? `▲${d.gridDelta}`
                                  : d.gridDelta < 0
                                  ? `▼${Math.abs(d.gridDelta)}`
                                  : '—'}
                              </span>
                            ) : (
                              <span className="text-arena-600">—</span>
                            )}
                          </td>

                          <td
                            className="py-2 px-2 text-right text-cyan-300 font-medium"
                            title={d.qualiDetail}
                          >
                            {d.qualiBest || <span className="text-arena-600">—</span>}
                          </td>

                          <td className="py-2 px-2 text-right hidden sm:table-cell text-arena-400">
                            {d.interval || <span className="text-arena-600">—</span>}
                          </td>

                          <td className="py-2 pl-2 pr-3 text-right font-semibold">
                            <span
                              className={
                                d.pos === 1
                                  ? 'text-emerald-400'
                                  : d.dnf
                                  ? 'text-rose-400'
                                  : 'text-white'
                              }
                            >
                              {d.gap}
                            </span>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="py-2 px-1.5 text-center hidden sm:table-cell">
                            {d.tyre ? (
                              <span className="inline-flex items-center gap-1">
                                <span
                                  className={`w-4 h-4 rounded-full inline-flex items-center justify-center text-[9px] font-bold border ${
                                    d.tyre === 'S'
                                      ? 'bg-red-500/15 border-red-500/50 text-red-400'
                                      : d.tyre === 'M'
                                      ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                                      : d.tyre === 'H'
                                      ? 'bg-white/10 border-white/40 text-white'
                                      : 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                                  }`}
                                >
                                  {d.tyre}
                                </span>
                                {d.tyreAge && (
                                  <span className="text-[9px] text-arena-500">{d.tyreAge}L</span>
                                )}
                              </span>
                            ) : (
                              <span className="text-arena-600">—</span>
                            )}
                          </td>

                          <td className="py-2 px-1.5 text-center text-arena-400">
                            {d.currentLap || d.laps || '—'}
                          </td>

                          <td className="py-2 px-2 text-right">
                            {renderSectorCell(s1)}
                          </td>
                          <td className="py-2 px-2 text-right">
                            {renderSectorCell(s2, d.isInLap && s1 ? '...' : '—')}
                          </td>
                          <td className="py-2 px-2 text-right">
                            {renderSectorCell(s3, d.isInLap && s2 ? '...' : '—')}
                          </td>

                          <td className="py-2 px-2 text-right font-semibold">
                            {lapDisplay ? (
                              <span className={sectorColorClass(lapTone)}>{lapDisplay}</span>
                            ) : (
                              <span className="text-arena-600">—</span>
                            )}
                          </td>

                          <td className="py-2 px-2 text-right hidden md:table-cell text-arena-400">
                            {lapMode === 'latest'
                              ? d.bestLap || '—'
                              : d.lastLap || '—'}
                          </td>

                          <td className="py-2 pl-2 pr-3 text-right">
                            <span className={d.pos === 1 ? 'text-emerald-400 font-semibold' : 'text-arena-300'}>
                              {d.gap}
                            </span>
                          </td>
                        </>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-3.5 py-2 border-t border-white/[0.06] bg-white/[0.015] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-arena-500">
            {useCompactEspnTable ? (
              <div className="flex flex-wrap items-center gap-3">
                <span>GAP &amp; INT: ESPN Live Timing</span>
                <span>QUALI: Weekend Best (Q1–Q3)</span>
                <span className="text-emerald-400">▲ Grid Gain</span>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-purple-400" /> Session Best
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> Personal Best
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-zinc-300" /> Completed
                </span>
              </div>
            )}
            <span>Click any driver row to inspect telemetry</span>
          </div>
        </div>
      </div>
    </section>
  );
};
