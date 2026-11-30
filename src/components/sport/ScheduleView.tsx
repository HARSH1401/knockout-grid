import React, { useState, useEffect, useCallback } from 'react';
import { IFixture, IF1SessionTelemetry, SportType } from '../../types/sports';
import { FixtureCard } from './FixtureCard';
import { F1TelemetryDeck } from './F1TelemetryDeck';
import { FOOTBALL_LEAGUES, RACING_SERIES } from '../../services/apiConfig';
import { sportsService } from '../../services/sportsService';
import { useSports } from '../../context/useSports';
import { CalendarX, Star, X } from 'lucide-react';

interface ScheduleViewProps {
  fixtures: IFixture[];
  sport: SportType;
  accentColor: string;
  selectedLeague?: string;
  onLeagueChange?: (slug: string) => void;
  tournamentFilter?: { id: string; name: string } | null;
  onClearTournamentFilter?: () => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  fixtures,
  sport,
  selectedLeague = 'all',
  onLeagueChange,
  tournamentFilter,
  onClearTournamentFilter,
}) => {
  const { favorites, refreshVersion } = useSports();
  const [filter, setFilter] = useState<'all' | 'live' | 'upcoming' | 'finished' | 'pinned'>('all');
  const [f1Telemetry, setF1Telemetry] = useState<IF1SessionTelemetry | null>(null);
  const [livePollEnabled, setLivePollEnabled] = useState(true);
  const [refreshingTelemetry, setRefreshingTelemetry] = useState(false);

  const isRacing = sport === 'racing';
  const showOpenF1Tower = isRacing && (selectedLeague === 'all' || selectedLeague === 'f1');

  const loadTelemetry = useCallback(async (force = false) => {
    setRefreshingTelemetry(true);
    try {
      const data = await sportsService.getF1LatestSessionTelemetry(force);
      if (data) setF1Telemetry(data);
    } finally {
      setRefreshingTelemetry(false);
    }
  }, []);

  useEffect(() => {
    if (!showOpenF1Tower) return;
    let cancelled = false;
    sportsService.getF1LatestSessionTelemetry().then((data) => {
      if (!cancelled) setF1Telemetry(data);
    });
    return () => {
      cancelled = true;
    };
  }, [showOpenF1Tower, refreshVersion]);

  // Auto-poll live OpenF1 lap/sector/location telemetry every 8s when session is LIVE
  useEffect(() => {
    if (!showOpenF1Tower || !livePollEnabled || f1Telemetry?.status !== 'LIVE') return;
    const id = setInterval(() => {
      loadTelemetry(true);
    }, 8000);
    return () => clearInterval(id);
  }, [showOpenF1Tower, livePollEnabled, f1Telemetry?.status, loadTelemetry]);

  const baseFixtures = tournamentFilter
    ? fixtures.filter((f) => f.tournamentId === tournamentFilter.id || f.leagueSlug === tournamentFilter.id)
    : fixtures;

  const filtered = baseFixtures.filter((f) => {
    if (filter === 'all') return true;
    if (filter === 'live') return f.status === 'LIVE';
    if (filter === 'upcoming') return f.status === 'UPCOMING';
    if (filter === 'finished') return f.status === 'FINISHED';
    if (filter === 'pinned') return favorites.includes(f.id);
    return true;
  });

  const liveCount = baseFixtures.filter((f) => f.status === 'LIVE').length;
  const upcomingCount = baseFixtures.filter((f) => f.status === 'UPCOMING').length;
  const finishedCount = baseFixtures.filter((f) => f.status === 'FINISHED').length;
  const pinnedCount = baseFixtures.filter((f) => favorites.includes(f.id)).length;

  return (
    <div className="space-y-5">
      {/* Formula 1 OpenF1 Pit Wall Telemetry + Track Radar */}
      {showOpenF1Tower && f1Telemetry && (
        <F1TelemetryDeck
          telemetry={f1Telemetry}
          livePollEnabled={livePollEnabled}
          onToggleLivePoll={() => setLivePollEnabled((v) => !v)}
          onRefresh={() => loadTelemetry(true)}
          refreshing={refreshingTelemetry}
        />
      )}

      {/* Football League Filter */}
      {sport === 'football' && onLeagueChange && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => onLeagueChange('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
              selectedLeague === 'all'
                ? 'bg-white text-zinc-950 border-white font-semibold'
                : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
            }`}
          >
            All Top Leagues
          </button>
          {FOOTBALL_LEAGUES.map((lg) => (
            <button
              key={lg.slug}
              type="button"
              onClick={() => onLeagueChange(lg.slug)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors flex items-center gap-1.5 ${
                selectedLeague === lg.slug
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

      {/* Racing Series Filter */}
      {isRacing && onLeagueChange && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => onLeagueChange('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors ${
              selectedLeague === 'all'
                ? 'bg-white text-zinc-950 border-white font-semibold'
                : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
            }`}
          >
            All Series
          </button>
          {RACING_SERIES.map((series) => (
            <button
              key={series.slug}
              type="button"
              onClick={() => onLeagueChange(series.slug)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap border transition-colors flex items-center gap-1.5 ${
                selectedLeague === series.slug
                  ? 'bg-white text-zinc-950 border-white font-semibold'
                  : 'bg-arena-900 text-arena-400 hover:text-white border-white/[0.08]'
              }`}
            >
              <span>{series.flag}</span>
              <span>{series.shortName}</span>
            </button>
          ))}
        </div>
      )}

      {/* Active Competition Filter Notice */}
      {tournamentFilter && onClearTournamentFilter && (
        <div className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-arena-900 border border-white/[0.12] text-xs">
          <span className="text-arena-300">
            Filtered by competition: <strong className="text-white">{tournamentFilter.name}</strong>
          </span>
          <button
            type="button"
            onClick={onClearTournamentFilter}
            className="inline-flex items-center gap-1 text-arena-300 hover:text-white font-medium"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      )}

      {/* Segmented Status Controls */}
      <div className="flex items-center gap-1 bg-arena-900 p-1 rounded-lg border border-white/[0.08] w-fit max-w-full overflow-x-auto no-scrollbar">
        {[
          { id: 'all', label: isRacing ? `All Races (${baseFixtures.length})` : `All (${baseFixtures.length})` },
          { id: 'live', label: `Live (${liveCount})`, live: true },
          { id: 'upcoming', label: `Upcoming (${upcomingCount})` },
          { id: 'finished', label: `Completed (${finishedCount})` },
          { id: 'pinned', label: `Watchlist (${pinnedCount})`, star: true },
        ].map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'text-arena-400 hover:text-white'
              }`}
            >
              {tab.live && (
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-rose-600' : 'bg-rose-500'}`} />
              )}
              {tab.star && <Star className="w-3 h-3 text-amber-400" />}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Empty State or Grid */}
      {filtered.length === 0 ? (
        <div className="py-14 text-center bg-arena-900 rounded-xl border border-white/[0.08] p-6 space-y-3">
          <CalendarX className="w-6 h-6 mx-auto text-arena-500" />
          <h3 className="text-sm font-semibold text-white">No events in this view</h3>
          <p className="text-xs text-arena-400 max-w-sm mx-auto">
            {filter === 'pinned'
              ? 'Click the star icon on any event card to save it to your watchlist.'
              : isRacing && baseFixtures.length === 0 && selectedLeague !== 'all'
              ? `No active calendar or live timing session returned right now for ${
                  RACING_SERIES.find((s) => s.slug === selectedLeague)?.name || selectedLeague
                }. Check Headlines for dispatches or switch back to All Series.`
              : `No ${filter} fixtures are currently listed for this selection.`}
          </p>
          {isRacing && baseFixtures.length === 0 && selectedLeague !== 'all' && onLeagueChange ? (
            <button
              type="button"
              onClick={() => onLeagueChange('all')}
              className="px-3.5 py-1.5 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
            >
              Back to All Series
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="px-3.5 py-1.5 rounded-lg bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
            >
              Show All Fixtures
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((fixture) => (
            <FixtureCard key={fixture.id} fixture={fixture} />
          ))}
        </div>
      )}
    </div>
  );
};
