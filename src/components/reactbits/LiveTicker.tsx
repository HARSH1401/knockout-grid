import React from 'react';
import { IFixture } from '../../types/sports';
import { Flame, Radio } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LiveTickerProps {
  fixtures: IFixture[];
  speed?: number;
}

const LiveTicker: React.FC<LiveTickerProps> = ({ fixtures, speed = 35 }) => {
  if (!fixtures || fixtures.length === 0) return null;

  // Duplicate for seamless infinite loop
  const displayItems = [...fixtures, ...fixtures, ...fixtures];

  return (
    <div className="w-full bg-arena-900/90 border-y border-white/5 backdrop-blur-md overflow-hidden relative z-20 select-none py-2 flex items-center">
      {/* Live Badge Pillar */}
      <div className="flex-shrink-0 px-4 py-0.5 z-10 bg-arena-950/90 border-r border-white/10 flex items-center gap-2 text-xs font-black text-rose-400 tracking-wider shadow-lg">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
        </span>
        <Radio className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">LIVE ARENA</span>
      </div>

      {/* Scrolling Content */}
      <div 
        className="flex gap-8 whitespace-nowrap animate-marquee items-center pl-4"
        style={{ animationDuration: `${speed}s` }}
      >
        {displayItems.map((fixture, idx) => {
          let scoreText = '';
          if (fixture.score.home !== undefined && fixture.score.away !== undefined) {
            scoreText = `${fixture.score.home} - ${fixture.score.away}`;
          } else if (fixture.score.f1Details) {
            scoreText = `Lap ${fixture.score.f1Details.lap}/${fixture.score.f1Details.totalLaps} (${fixture.score.f1Details.gap})`;
          } else if (fixture.score.overs) {
            scoreText = `${fixture.score.overs.awayOvers || fixture.score.overs.homeOvers}`;
          } else if (fixture.score.combatDetails) {
            scoreText = `Round ${fixture.score.combatDetails.round} of ${fixture.score.combatDetails.maxRounds}`;
          }

          return (
            <Link
              key={`${fixture.id}-${idx}`}
              to={`/sport/${fixture.sport}`}
              className="inline-flex items-center gap-3 px-3 py-1 rounded-lg bg-arena-850/80 hover:bg-arena-800 border border-white/5 hover:border-white/20 transition-all text-xs text-slate-200 group flex-shrink-0"
            >
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/5 text-slate-400 border border-white/5">
                {fixture.sport}
              </span>

              <span className="font-semibold text-white flex items-center gap-1.5">
                <span>{fixture.homeTeam.code || fixture.homeTeam.name.split(' ')[0]}</span>
                <span className="text-rose-400 font-extrabold font-mono px-1 bg-rose-500/10 rounded">
                  {scoreText || 'VS'}
                </span>
                <span>{fixture.awayTeam.code || fixture.awayTeam.name.split(' ')[0]}</span>
              </span>

              {fixture.liveStatusText && (
                <span className="text-[11px] font-medium text-amber-400 flex items-center gap-1">
                  <Flame className="w-3 h-3 text-amber-400" />
                  {fixture.liveStatusText}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default LiveTicker;
