import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSports } from '../../context/useSports';
import { ALL_ARENAS, SCOUT_TIERS } from '../../utils/gamification';
import { SportType } from '../../types/sports';
import { X, Crosshair, Star, Compass, CheckCircle2, Trophy, RotateCcw } from 'lucide-react';

const ARENA_LABELS: Record<SportType, { name: string; code: string }> = {
  football: { name: 'Football', code: '01' },
  racing: { name: 'Racing', code: '02' },
  basketball: { name: 'Basketball', code: '03' },
  cricket: { name: 'Cricket', code: '04' },
  combat: { name: 'Combat', code: '05' },
};

export const ScoutModal: React.FC = () => {
  const navigate = useNavigate();
  const { isScoutOpen, setIsScoutOpen, scout, resetScoutProgress } = useSports();

  useEffect(() => {
    if (!isScoutOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsScoutOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isScoutOpen, setIsScoutOpen]);

  if (!isScoutOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
      onClick={() => setIsScoutOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Scout telemetry dossier"
    >
      <div
        className="relative w-full max-w-lg hud-frame bg-arena-900 border border-white/[0.12] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-arena-950">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-mono text-xs font-bold">
              L{scout.tier.level}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-white">Telemetry Dossier</h3>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-white/[0.06] text-arena-200 border border-white/[0.08]">
                  {scout.tier.title.toUpperCase()}
                </span>
              </div>
              <p className="text-[11px] font-mono text-arena-400 tabular-nums">
                {scout.xp} XP · {scout.tier.nextXp ? `${scout.xpToNext} XP to LVL ${scout.tier.level + 1}` : 'Max Tier Reached'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsScoutOpen(false)}
            className="p-2 text-arena-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-colors"
            aria-label="Close telemetry dossier"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* XP Progress Rail */}
          <div className="p-4 rounded-xl bg-arena-950 border border-white/[0.07] space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-arena-400">RANK PROGRESSION</span>
              <span className="text-amber-400 font-semibold tabular-nums">{scout.progressPct}%</span>
            </div>
            <div className="w-full h-1.5 bg-arena-850 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-cyan-400 rounded-full transition-all duration-300"
                style={{ width: `${Math.max(4, scout.progressPct)}%` }}
              />
            </div>
            <div className="grid grid-cols-5 gap-1 pt-1">
              {SCOUT_TIERS.map((t) => {
                const unlocked = scout.tier.level >= t.level;
                return (
                  <div
                    key={t.level}
                    className={`text-center py-1 rounded text-[10px] font-mono border ${
                      unlocked
                        ? 'bg-white/[0.05] border-white/[0.12] text-white'
                        : 'bg-arena-900 border-white/[0.04] text-arena-500'
                    }`}
                  >
                    L{t.level}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Metrics */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-lg bg-arena-950 border border-white/[0.07] space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-arena-400">
                <Crosshair className="w-3 h-3 text-cyan-400" />
                <span>PICKS LOCKED</span>
              </div>
              <div className="text-lg font-bold font-mono text-white tabular-nums">
                {scout.picksCount}
              </div>
              <div className="text-[10px] font-mono text-arena-500 tabular-nums">
                {scout.accuracyPct !== null ? `${scout.accuracyPct}% acc` : '+15 XP each'}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-arena-950 border border-white/[0.07] space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-arena-400">
                <Star className="w-3 h-3 text-amber-400" />
                <span>WATCHLIST</span>
              </div>
              <div className="text-lg font-bold font-mono text-white tabular-nums">
                {scout.pinsCount}
              </div>
              <div className="text-[10px] font-mono text-arena-500 tabular-nums">
                +10 XP per pin
              </div>
            </div>

            <div className="p-3 rounded-lg bg-arena-950 border border-white/[0.07] space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-arena-400">
                <Trophy className="w-3 h-3 text-emerald-400" />
                <span>ACCURACY HITS</span>
              </div>
              <div className="text-lg font-bold font-mono text-white tabular-nums">
                {scout.correctPicks}
                <span className="text-xs text-arena-500">/{scout.resolvedPicks}</span>
              </div>
              <div className="text-[10px] font-mono text-arena-500 tabular-nums">
                +35 XP per win
              </div>
            </div>
          </div>

          {/* Arena Exploration Grid */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-arena-400">
              <span className="flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-emerald-400" />
                ARENAS SCANNED ({scout.arenasVisited.length}/5)
              </span>
              <span className="text-arena-500">+25 XP / arena</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {ALL_ARENAS.map((arena) => {
                const visited = scout.arenasVisited.includes(arena);
                const meta = ARENA_LABELS[arena];
                return (
                  <button
                    key={arena}
                    type="button"
                    onClick={() => {
                      setIsScoutOpen(false);
                      navigate(`/sport/${arena}`);
                    }}
                    className={`p-2.5 rounded-lg border text-left transition-colors ${
                      visited
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-white'
                        : 'bg-arena-950 border-white/[0.07] text-arena-400 hover:border-white/[0.18] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span>{meta.code}</span>
                      {visited && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                    </div>
                    <div className="text-xs font-medium mt-1 truncate">{meta.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-arena-500">
            <span className="font-mono">Lock picks on fixture cards or pin events to earn XP.</span>
            {scout.xp > 0 && (
              <button
                type="button"
                onClick={resetScoutProgress}
                className="inline-flex items-center gap-1 text-arena-400 hover:text-white font-mono transition-colors flex-shrink-0 ml-2"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
