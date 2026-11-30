import React from 'react';
import { IFixture } from '../../types/sports';
import { useSports } from '../../context/useSports';
import { SafeImage } from '../common/SafeImage';
import { MapPin, Star, ArrowUpRight, Flag, Trophy, CheckCircle2 } from 'lucide-react';
import { evaluatePickOutcome } from '../../utils/gamification';

interface FixtureCardProps {
  fixture: IFixture;
  showSportTag?: boolean;
}

export const FixtureCard: React.FC<FixtureCardProps> = ({ fixture, showSportTag = false }) => {
  const { setSelectedMatch, favorites, toggleFavorite, picks, setMatchPick } = useSports();
  const isLive = fixture.status === 'LIVE';
  const isFinished = fixture.status === 'FINISHED';
  const isPinned = favorites.includes(fixture.id);
  const userPick = picks[fixture.id];
  const pickOutcome = evaluatePickOutcome(fixture, userPick);
  const canPick = fixture.sport !== 'racing' && !isFinished;

  const sportLabel =
    fixture.sport === 'racing'
      ? (fixture.leagueSlug || 'RACE').toUpperCase()
      : fixture.sport.charAt(0).toUpperCase() + fixture.sport.slice(1);

  return (
    <article
      onClick={() => setSelectedMatch(fixture)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setSelectedMatch(fixture);
        }
      }}
      className={`broadcast-card rounded-xl p-4 flex flex-col justify-between cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
        isLive ? 'border-rose-500/35' : ''
      }`}
    >
      <div>
        {/* Top Meta */}
        <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 min-w-0">
            <SafeImage
              src={fixture.tournamentLogo}
              alt={fixture.tournamentName}
              className="w-4 h-4 rounded object-contain bg-arena-950 flex-shrink-0"
            />
            {showSportTag && (
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-white/[0.04] text-arena-300 border border-white/[0.08] flex-shrink-0">
                {sportLabel}
              </span>
            )}
            <span className="text-xs font-medium text-arena-300 truncate">
              {fixture.tournamentName}
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                {fixture.liveStatusText || 'LIVE'}
              </span>
            ) : isFinished ? (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-white/[0.04] text-arena-400 border border-white/[0.07]">
                {fixture.liveStatusText || 'Final'}
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono text-arena-300 bg-white/[0.03] border border-white/[0.07] tabular-nums">
                {fixture.date}
                {fixture.time ? ` · ${fixture.time}` : ''}
              </span>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(fixture.id);
              }}
              className={`p-1 rounded-md hover:bg-white/[0.06] transition-colors ${
                isPinned ? 'text-amber-400' : 'text-arena-500 hover:text-arena-300'
              }`}
              aria-label={isPinned ? 'Unpin match' : 'Pin match'}
              title={isPinned ? 'Remove from watchlist' : 'Pin to watchlist'}
            >
              <Star className={`w-3.5 h-3.5 ${isPinned ? 'fill-amber-400' : ''}`} />
            </button>
          </div>
        </div>

        {/* Sport Body */}
        {fixture.sport === 'racing' ? (
          <div className="space-y-3 my-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-red-400 font-medium">
                  <Flag className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{fixture.city || fixture.round}</span>
                </div>
                <p className="text-sm font-semibold text-white mt-0.5 leading-snug line-clamp-1">
                  {fixture.venue}
                </p>
              </div>
              {fixture.liveStatusText && (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-arena-950 border border-white/[0.08] text-arena-300 flex-shrink-0 max-w-[140px] truncate">
                  {fixture.liveStatusText}
                </span>
              )}
            </div>

            {fixture.score.f1Details?.podium && fixture.score.f1Details.podium.length > 0 && (
              <div className="p-2.5 rounded-lg bg-arena-950 border border-white/[0.06] space-y-1.5">
                {fixture.score.f1Details.podium.slice(0, 3).map((p) => (
                  <div key={`${p.pos}-${p.name}`} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`font-mono font-semibold text-[11px] w-5 ${
                          p.pos === 1 ? 'text-amber-400' : 'text-arena-500'
                        }`}
                      >
                        P{p.pos}
                      </span>
                      {p.flag && (
                        <SafeImage
                          src={p.flag}
                          alt={p.name}
                          className="w-4 h-3 rounded-[2px] object-cover flex-shrink-0"
                        />
                      )}
                      <span className="font-medium text-white truncate">{p.name}</span>
                      {p.team && (
                        <span className="text-[10px] text-arena-500 truncate hidden sm:inline">
                          · {p.team}
                        </span>
                      )}
                    </div>
                    {p.gap ? (
                      <span className="font-mono text-[10px] text-arena-400 flex-shrink-0">
                        {p.gap}
                      </span>
                    ) : p.pos === 1 ? (
                      <Trophy className="w-3 h-3 text-amber-400 flex-shrink-0" />
                    ) : null}
                  </div>
                ))}
              </div>
            )}

            {fixture.score.f1Details?.sessions && fixture.score.f1Details.sessions.length > 0 && (
              <div className="grid grid-cols-5 gap-1.5 pt-1">
                {fixture.score.f1Details.sessions.slice(0, 5).map((s, idx) => (
                  <div
                    key={`${s.name}-${idx}`}
                    className={`px-1.5 py-1.5 rounded-md text-center border text-[10px] font-mono ${
                      s.state === 'in'
                        ? 'bg-rose-500/15 border-rose-500/35 text-rose-300 font-semibold'
                        : s.state === 'post'
                        ? 'bg-arena-950 border-white/[0.06] text-emerald-400'
                        : 'bg-arena-950 border-white/[0.06] text-arena-400'
                    }`}
                    title={s.winner ? `${s.name}: ${s.winner}` : `${s.name}: ${s.date} ${s.time}`}
                  >
                    <div className="font-semibold truncate">{s.name}</div>
                    <div className="text-[9px] opacity-80 truncate">
                      {s.state === 'in' ? 'LIVE' : s.state === 'post' ? 'DONE' : s.time || s.date}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : fixture.sport === 'cricket' ? (
          <div className="space-y-2.5 my-1">
            {[
              {
                team: fixture.homeTeam,
                score: fixture.score.cricketDetails?.homeScore,
              },
              {
                team: fixture.awayTeam,
                score: fixture.score.cricketDetails?.awayScore,
              },
            ].map(({ team, score }, idx) => (
              <div
                key={`${team.id}-${idx}`}
                className="flex items-center justify-between gap-3 py-2 px-2.5 rounded-lg bg-arena-950 border border-white/[0.06]"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <SafeImage
                    src={team.logo}
                    alt={team.name}
                    className="w-6 h-6 rounded object-contain bg-arena-900 p-0.5 flex-shrink-0"
                  />
                  <span
                    className={`text-xs font-semibold truncate ${
                      team.winner ? 'text-white' : 'text-arena-200'
                    }`}
                  >
                    {team.name}
                  </span>
                </div>
                <span className="font-mono font-semibold text-xs text-white tabular-nums flex-shrink-0">
                  {score || (fixture.status === 'UPCOMING' ? '—' : 'Yet to bat')}
                </span>
              </div>
            ))}

              {(fixture.summary || fixture.round) && (
                <p className="text-[11px] font-mono text-sky-300/90 truncate pt-0.5">
                  {fixture.summary || fixture.round}
                </p>
              )}
            </div>
          ) : (
            /* Football, Basketball, Combat Matchup */
            <div className="space-y-2.5 my-2">
              <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                <div className="flex flex-col items-center text-center space-y-1.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-lg bg-arena-950 p-1.5 flex items-center justify-center border transition-colors ${
                      userPick === 'home' ? 'border-cyan-400/60' : 'border-white/[0.07]'
                    }`}
                  >
                    <SafeImage
                      src={fixture.homeTeam.logo}
                      alt={fixture.homeTeam.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span
                    className={`text-xs font-semibold leading-tight line-clamp-2 w-full ${
                      fixture.homeTeam.winner ? 'text-white' : 'text-arena-200'
                    }`}
                  >
                    {fixture.homeTeam.name}
                  </span>
                  {fixture.homeTeam.record && (
                    <span className="text-[10px] font-mono text-arena-500 tabular-nums">
                      {fixture.homeTeam.record}
                    </span>
                  )}
                </div>

                <div className="flex flex-col items-center justify-center flex-shrink-0">
                  {fixture.score.home !== undefined && fixture.score.away !== undefined ? (
                    <div className="px-3 py-1.5 rounded-lg bg-arena-950 border border-white/[0.09] font-mono font-bold text-lg sm:text-xl text-white tabular-nums tracking-tight whitespace-nowrap">
                      {fixture.score.home} <span className="text-arena-500">-</span> {fixture.score.away}
                    </div>
                  ) : fixture.sport === 'combat' && fixture.score.combatDetails?.round && isLive ? (
                    <div className="px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/35 text-xs font-mono font-semibold text-rose-300 whitespace-nowrap">
                      R{fixture.score.combatDetails.round}/{fixture.score.combatDetails.maxRounds}
                    </div>
                  ) : (
                    <div className="px-2.5 py-1 rounded-lg bg-arena-950 border border-white/[0.07] text-[11px] font-mono font-medium text-arena-400 whitespace-nowrap">
                      VS
                    </div>
                  )}

                  {fixture.sport === 'combat' && fixture.score.combatDetails?.weightClass && (
                    <span className="text-[10px] font-mono text-arena-500 mt-1 text-center">
                      {fixture.score.combatDetails.weightClass}
                    </span>
                  )}
                  {fixture.sport === 'basketball' && fixture.score.currentQuarter && isLive && (
                    <span className="text-[10px] font-mono text-orange-400 mt-1 font-medium">
                      {fixture.score.currentQuarter}
                    </span>
                  )}
                </div>

                <div className="flex flex-col items-center text-center space-y-1.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-lg bg-arena-950 p-1.5 flex items-center justify-center border transition-colors ${
                      userPick === 'away' ? 'border-cyan-400/60' : 'border-white/[0.07]'
                    }`}
                  >
                    <SafeImage
                      src={fixture.awayTeam.logo}
                      alt={fixture.awayTeam.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span
                    className={`text-xs font-semibold leading-tight line-clamp-2 w-full ${
                      fixture.awayTeam.winner ? 'text-white' : 'text-arena-200'
                    }`}
                  >
                    {fixture.awayTeam.name}
                  </span>
                  {fixture.awayTeam.record && (
                    <span className="text-[10px] font-mono text-arena-500 tabular-nums">
                      {fixture.awayTeam.record}
                    </span>
                  )}
                </div>
              </div>

            </div>
          )}

        {canPick && (
          <div className="flex items-center justify-between gap-2 pt-2 mt-2 border-t border-white/[0.05]">
            <span className="text-[10px] font-mono text-arena-500">
              {userPick ? 'PICK LOCKED' : 'LOCK PICK · +15 XP'}
            </span>
            <div className="flex items-center gap-1">
              {(['home', 'away'] as const).map((side) => {
                const tm = side === 'home' ? fixture.homeTeam : fixture.awayTeam;
                const picked = userPick === side;
                return (
                  <button
                    key={side}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMatchPick(fixture.id, side);
                    }}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border transition-colors ${
                      picked
                        ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300'
                        : 'bg-arena-950 border-white/[0.08] text-arena-400 hover:text-white hover:border-white/[0.2]'
                    }`}
                  >
                    {tm.code || tm.name.split(' ')[0].slice(0, 6)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {pickOutcome && (pickOutcome === 'won' || pickOutcome === 'lost') && (
          <div className="flex items-center justify-between text-[10px] font-mono pt-2 mt-2 border-t border-white/[0.05]">
            <span className="text-arena-500">YOUR PICK</span>
            <span
              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border font-semibold ${
                pickOutcome === 'won'
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  : 'bg-white/[0.03] border-white/[0.08] text-arena-400'
              }`}
            >
              {pickOutcome === 'won' && <CheckCircle2 className="w-3 h-3" />}
              {pickOutcome === 'won' ? 'HIT +35 XP' : 'MISSED'}
            </span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="pt-3 mt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-arena-500 gap-2">
        <div className="flex items-center gap-1.5 truncate min-w-0">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">
            {fixture.venue}
            {fixture.city ? `, ${fixture.city}` : ''}
          </span>
        </div>
        <span className="inline-flex items-center gap-0.5 font-medium text-arena-300 group-hover:text-white transition-colors flex-shrink-0">
          <span>Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </article>
  );
};
