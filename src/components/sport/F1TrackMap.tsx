import React, { useMemo, useState } from 'react';
import { IF1CarPosition, IF1TimingRow, IF1TrackPoint } from '../../types/sports';
import { Navigation, Radio, Tags } from 'lucide-react';

interface F1TrackMapProps {
  circuit: string;
  sessionStatus: 'LIVE' | 'COMPLETED' | 'UPCOMING';
  trackOutline: IF1TrackPoint[];
  carPositions: IF1CarPosition[];
  rows: IF1TimingRow[];
  selectedDriverNumber: number | null;
  onSelectDriver: (driverNumber: number | null) => void;
  snapshotTime?: string;
  trackLengthMeters?: number;
  trackFlag?: string;
  restricted?: boolean;
}

const SVG_W = 600;
const SVG_H = 380;
const PAD = 38;

export const F1TrackMap: React.FC<F1TrackMapProps> = ({
  circuit,
  sessionStatus,
  trackOutline,
  carPositions,
  rows,
  selectedDriverNumber,
  onSelectDriver,
  snapshotTime,
  trackLengthMeters,
  trackFlag,
  restricted = false,
}) => {
  const [showAllLabels, setShowAllLabels] = useState(false);

  const projection = useMemo(() => {
    const pts = trackOutline.length > 0 ? trackOutline : carPositions;
    if (pts.length === 0) return null;

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const p of pts) {
      const py = -p.y;
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }

    const spanX = Math.max(1e-6, maxX - minX);
    const spanY = Math.max(1e-6, maxY - minY);
    const innerW = SVG_W - PAD * 2;
    const innerH = SVG_H - PAD * 2;
    const scale = Math.min(innerW / spanX, innerH / spanY);
    const offsetX = PAD + (innerW - spanX * scale) / 2;
    const offsetY = PAD + (innerH - spanY * scale) / 2;

    const project = (x: number, y: number) => ({
      sx: offsetX + (x - minX) * scale,
      sy: offsetY + (-y - minY) * scale,
    });

    const pathD =
      trackOutline.length > 1
        ? trackOutline
            .map((p, idx) => {
              const { sx, sy } = project(p.x, p.y);
              return `${idx === 0 ? 'M' : 'L'}${sx.toFixed(1)},${sy.toFixed(1)}`;
            })
            .join(' ') + ' Z'
        : '';

    const sfPoint = trackOutline.length > 0 ? project(trackOutline[0].x, trackOutline[0].y) : null;

    return { project, pathD, sfPoint };
  }, [trackOutline, carPositions]);

  const focusedRow = useMemo(() => {
    if (selectedDriverNumber !== null) {
      return rows.find((r) => r.driverNumber === selectedDriverNumber) || rows[0] || null;
    }
    return rows[0] || null;
  }, [rows, selectedDriverNumber]);

  return (
    <div className="bg-arena-950 rounded-xl border border-white/[0.08] p-3.5 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2 min-w-0">
          <Navigation className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
          <span className="text-[11px] font-mono font-semibold text-white truncate uppercase">
            {circuit} CIRCUIT MAP
          </span>
          {carPositions.length > 0 ? (
            <span className="text-[10px] font-mono text-arena-500 tabular-nums hidden sm:inline">
              · {carPositions.length} cars
            </span>
          ) : trackLengthMeters ? (
            <span className="text-[10px] font-mono text-arena-500 tabular-nums hidden sm:inline">
              · {(trackLengthMeters / 1000).toFixed(2)} km
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-1.5">
          {trackFlag && (
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold border ${
                trackFlag.toUpperCase() === 'GREEN'
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  : trackFlag.toUpperCase() === 'YELLOW'
                  ? 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                  : 'bg-rose-500/15 border-rose-500/35 text-rose-300'
              }`}
            >
              {trackFlag}
            </span>
          )}
          {carPositions.length > 0 && (
            <button
              type="button"
              onClick={() => setShowAllLabels((v) => !v)}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono border transition-colors ${
                showAllLabels
                  ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300'
                  : 'bg-arena-900 border-white/[0.08] text-arena-400 hover:text-white'
              }`}
              title="Toggle all driver code tags on track"
            >
              <Tags className="w-3 h-3" />
              <span>{showAllLabels ? 'All Tags' : 'Top Tags'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive SVG Circuit HUD */}
      <div className="relative my-2 flex-1 flex items-center justify-center rounded-lg bg-[#07080a] border border-white/[0.05] overflow-hidden min-h-[250px]">
        {projection ? (
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="w-full aspect-[600/380] max-h-[340px] select-none block"
            role="img"
            aria-label={`Live car positions on ${circuit}`}
          >
            <defs>
              <pattern id="f1-track-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.035)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width={SVG_W} height={SVG_H} fill="url(#f1-track-grid)" />

            {/* Outer Track Casing + Centerline */}
            {projection.pathD && (
              <>
                <path
                  d={projection.pathD}
                  fill="none"
                  stroke="#1c2331"
                  strokeWidth="15"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <path
                  d={projection.pathD}
                  fill="none"
                  stroke={carPositions.length === 0 ? '#7dd3fc' : '#64748b'}
                  strokeOpacity={carPositions.length === 0 ? 0.75 : 1}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Start / Finish Gate Marker */}
            {projection.sfPoint && (
              <g>
                <circle
                  cx={projection.sfPoint.sx}
                  cy={projection.sfPoint.sy}
                  r="5.5"
                  fill="#07080a"
                  stroke="#f4f5f7"
                  strokeWidth="1.5"
                />
                <text
                  x={projection.sfPoint.sx + 9}
                  y={projection.sfPoint.sy + 3}
                  fill="#9da6b8"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  S/F
                </text>
              </g>
            )}

            {/* Car Dots & Callouts */}
            {carPositions.map((car) => {
              const { sx, sy } = projection.project(car.x, car.y);
              const isSelected = selectedDriverNumber === car.driverNumber;
              const isLeader = car.pos === 1;
              const showLabel = showAllLabels || isSelected || car.pos <= 3;

              return (
                <g
                  key={car.driverNumber}
                  onClick={() =>
                    onSelectDriver(isSelected ? null : car.driverNumber)
                  }
                  style={{
                    transform: `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`,
                    transition: 'transform 0.75s linear',
                    cursor: 'pointer',
                  }}
                >
                  {(isSelected || isLeader) && (
                    <circle
                      r={isSelected ? 11 : 9}
                      fill="none"
                      stroke={isSelected ? '#22d3ee' : car.teamColor}
                      strokeWidth="1.5"
                      strokeOpacity="0.65"
                    />
                  )}
                  <circle
                    r={isSelected ? 6 : 5}
                    fill={car.teamColor}
                    stroke="#07080a"
                    strokeWidth="1.5"
                  />
                  {showLabel && (
                    <g transform="translate(8, -11)">
                      <rect
                        width="32"
                        height="14"
                        rx="3"
                        fill={isSelected ? '#0e1726' : '#0d0f13'}
                        fillOpacity="0.92"
                        stroke={isSelected ? '#22d3ee' : car.teamColor}
                        strokeWidth="1"
                      />
                      <text
                        x="16"
                        y="10"
                        textAnchor="middle"
                        fill="#f4f5f7"
                        fontSize="8.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="700"
                      >
                        {car.code}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        ) : (
          <div className="p-6 text-center text-xs font-mono text-arena-500">
            Waiting for track GPS telemetry coordinates...
          </div>
        )}

        {/* Top-Right Status Stamp */}
        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-arena-900/90 border border-white/[0.08] text-[10px] font-mono text-arena-400 flex items-center gap-1.5">
          <Radio
            className={`w-2.5 h-2.5 ${
              carPositions.length > 0
                ? sessionStatus === 'LIVE'
                  ? 'text-rose-400 animate-pulse'
                  : 'text-emerald-400'
                : 'text-amber-400'
            }`}
          />
          <span>
            {carPositions.length > 0
              ? sessionStatus === 'LIVE'
                ? 'LIVE GPS'
                : snapshotTime
                ? `TRACK SNAPSHOT · ${new Date(snapshotTime).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}`
                : 'CIRCUIT MAP'
              : restricted
              ? 'CIRCUIT LAYOUT · CAR GPS GATED'
              : 'CIRCUIT LAYOUT'}
          </span>
        </div>
      </div>

      {/* Selected / Leader Telemetry Readout Bar */}
      {focusedRow && (
        <div className="p-2.5 rounded-lg bg-arena-900 border border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-1 h-5 rounded-full flex-shrink-0"
              style={{ backgroundColor: focusedRow.teamColor }}
            />
            <span className="font-semibold text-white">
              P{focusedRow.pos} {focusedRow.code}
            </span>
            <span className="text-arena-400 truncate">#{focusedRow.driverNumber} · {focusedRow.team}</span>
          </div>
          <div className="flex items-center gap-2.5 tabular-nums text-arena-300 flex-shrink-0">
            {focusedRow.lastLap || focusedRow.bestLap ? (
              <span>
                {focusedRow.lastLap ? 'LAST' : 'BEST'}{' '}
                <strong className="text-white">
                  {focusedRow.lastLap || focusedRow.bestLap}
                </strong>
              </span>
            ) : (
              <>
                <span>
                  GAP <strong className="text-white">{focusedRow.gap}</strong>
                </span>
                {focusedRow.interval && (
                  <span>
                    INT <strong className="text-cyan-300">{focusedRow.interval}</strong>
                  </span>
                )}
                {focusedRow.qualiBest && (
                  <span className="hidden sm:inline">
                    QUALI <strong className="text-white">{focusedRow.qualiBest}</strong>
                  </span>
                )}
              </>
            )}
            {focusedRow.speedTrap && (
              <span className="text-cyan-300">{focusedRow.speedTrap} km/h</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
