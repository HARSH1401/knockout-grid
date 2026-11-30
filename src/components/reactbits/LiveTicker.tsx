import React from 'react';
import { IFixture } from '../../types/sports';
import { useSports } from '../../context/useSports';
import { getCompactScoreLabel } from '../../utils/fixtureFormat';

interface LiveTickerProps {
  fixtures: IFixture[];
  isLiveSet: boolean;
  speed?: number;
}

const LiveTicker: React.FC<LiveTickerProps> = ({ fixtures, isLiveSet, speed = 44 }) => {
  const { setSelectedMatch } = useSports();

  if (!fixtures || fixtures.length === 0) return null;

  const displayItems = [...fixtures, ...fixtures];

  return (
    <div className="w-full bg-[#0c0c0f] border-b border-white/[0.06] overflow-hidden relative z-20 select-none h-9 flex items-center">
      <div className="flex-shrink-0 px-3 sm:px-4 h-full z-10 bg-arena-950 border-r border-white/[0.08] flex items-center gap-2 text-[10px] font-mono font-semibold tracking-wider uppercase">
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isLiveSet ? 'bg-rose-500 animate-pulse' : 'bg-emerald-400'
          }`}
        />
        <span className={isLiveSet ? 'text-rose-400' : 'text-arena-300'}>
          {isLiveSet ? 'Live' : 'Slate'}
        </span>
      </div>

      <div className="flex-1 overflow-hidden">
        <div
          className="flex gap-2.5 whitespace-nowrap animate-marquee items-center pl-3 w-max"
          style={{ animationDuration: `${speed}s` }}
        >
          {displayItems.map((fixture, idx) => {
            const scoreLabel = getCompactScoreLabel(fixture);
            const homeLabel = fixture.homeTeam.code || fixture.homeTeam.name.split(' ').slice(0, 2).join(' ');
            const awayLabel = fixture.awayTeam.code || fixture.awayTeam.name.split(' ').slice(0, 2).join(' ');

            return (
              <button
                key={`${fixture.id}-${idx}`}
                type="button"
                onClick={() => setSelectedMatch(fixture)}
                className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] transition-colors text-[11px] text-arena-200 flex-shrink-0"
              >
                <span className="text-[10px] font-mono uppercase text-arena-500">
                  {fixture.sport === 'racing' ? (fixture.leagueSlug || 'RACE').toUpperCase() : fixture.sport}
                </span>

                <span className="font-medium text-white flex items-center gap-1.5">
                  <span>{homeLabel}</span>
                  <span className="font-mono font-semibold text-[10px] px-1.5 py-0.2 rounded bg-arena-950 text-zinc-100 border border-white/[0.08] tabular-nums">
                    {scoreLabel}
                  </span>
                  {fixture.sport !== 'racing' && <span>{awayLabel}</span>}
                </span>

                {fixture.liveStatusText && (
                  <span className="text-[10px] font-mono text-arena-400">
                    {fixture.liveStatusText}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LiveTicker;
