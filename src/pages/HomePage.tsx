import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSports } from '../context/useSports';
import { SportType } from '../types/sports';
import { Trophy, Flame, Gauge, Shield, Swords, ArrowUpRight } from 'lucide-react';

interface SportPortalOption {
  id: SportType;
  name: string;
  tagline: string;
  leagues: string;
  accentHex: string;
  iconBg: string;
  iconColor: string;
  spanClass: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SPORT_OPTIONS: SportPortalOption[] = [
  {
    id: 'football',
    name: 'Football',
    tagline: 'Matchday scoreboards, live events, and top-flight league tables',
    leagues: 'Premier League · La Liga · Champions League · Serie A · Bundesliga · MLS',
    accentHex: '#10B981',
    iconBg: 'bg-emerald-500/10 border-emerald-500/25',
    iconColor: 'text-emerald-400',
    spanClass: 'md:col-span-3 min-h-[230px]',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    icon: Trophy,
  },
  {
    id: 'racing',
    name: 'Racing',
    tagline: 'OpenF1 live timing, IndyCar, NASCAR, MotoGP, Endurance & Rally',
    leagues: 'Formula 1 · IndyCar · NASCAR · MotoGP · WorldSBK · WEC · IMSA · Rally',
    accentHex: '#EF4444',
    iconBg: 'bg-red-500/10 border-red-500/25',
    iconColor: 'text-red-400',
    spanClass: 'md:col-span-3 min-h-[230px]',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
    icon: Gauge,
  },
  {
    id: 'basketball',
    name: 'Basketball',
    tagline: 'NBA matchups, quarter linescores, and conference standings',
    leagues: 'NBA · Eastern & Western Conferences',
    accentHex: '#F97316',
    iconBg: 'bg-orange-500/10 border-orange-500/25',
    iconColor: 'text-orange-400',
    spanClass: 'md:col-span-2 min-h-[210px]',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80',
    icon: Flame,
  },
  {
    id: 'cricket',
    name: 'Cricket',
    tagline: 'Live Tests, franchise T20 leagues, innings & WTC table',
    leagues: 'Test Series · ILT20 · BBL · WTC',
    accentHex: '#38BDF8',
    iconBg: 'bg-sky-500/10 border-sky-500/25',
    iconColor: 'text-sky-400',
    spanClass: 'md:col-span-2 min-h-[210px]',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80',
    icon: Shield,
  },
  {
    id: 'combat',
    name: 'Combat Sports',
    tagline: 'UFC fight cards, bout statuses, and P4P divisional rankings',
    leagues: 'UFC Main Card · Prelims · 24 Weight Lists',
    accentHex: '#F43F5E',
    iconBg: 'bg-rose-500/10 border-rose-500/25',
    iconColor: 'text-rose-400',
    spanClass: 'md:col-span-2 min-h-[210px]',
    image: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1200&q=80',
    icon: Swords,
  },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { slate, isSyncing, scout, setIsScoutOpen } = useSports();

  // Optional 1-5 number key shortcuts on the entry selector
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < SPORT_OPTIONS.length) {
        navigate(`/sport/${SPORT_OPTIONS[idx].id}`);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  return (
    <div className="relative min-h-screen flex flex-col justify-between px-4 sm:px-6 lg:px-8 py-8 overflow-hidden animate-fadeIn">
      {/* Architectural v0 Grid Backdrop */}
      <div className="absolute inset-0 v0-grid-bg pointer-events-none" aria-hidden="true" />

      {/* Minimal Top Brand Mark */}
      <header className="relative z-10 max-w-5xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-white text-zinc-950 flex items-center justify-center font-display font-bold text-xs tracking-tight">
            KG
          </div>
          <span className="font-display font-bold text-base tracking-tight text-white">
            KnockoutGrid
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsScoutOpen(true)}
            className="inline-flex items-center gap-2.5 px-2.5 py-1 rounded-full bg-arena-900 hover:bg-arena-850 border border-white/[0.08] hover:border-white/[0.18] text-[11px] font-mono text-arena-300 transition-colors"
            title="Open telemetry dossier & rank progress"
          >
            <span className="text-amber-400 font-semibold">L{scout.tier.level}</span>
            <span className="text-arena-400 hidden sm:inline">{scout.tier.title}</span>
            <span className="w-8 h-1 rounded-full bg-arena-850 overflow-hidden hidden sm:block">
              <span
                className="block h-full bg-gradient-to-r from-amber-400 to-cyan-400 rounded-full transition-all duration-300"
                style={{ width: `${Math.max(8, scout.progressPct)}%` }}
              />
            </span>
            <span className="text-white tabular-nums">{scout.xp} XP</span>
          </button>

          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-arena-900 border border-white/[0.08] text-[11px] font-mono text-arena-400">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                slate.live.length > 0 ? 'bg-rose-500 animate-pulse' : 'bg-emerald-400'
              }`}
            />
            <span>
              {isSyncing && slate.all.length === 0
                ? 'Syncing'
                : slate.live.length > 0
                ? `${slate.live.length} Live`
                : '5 Arenas'}
            </span>
          </div>
        </div>
      </header>

      {/* Focused Center Selection Gate */}
      <div className="relative z-10 max-w-5xl w-full mx-auto my-auto py-10 sm:py-14 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2.5">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-arena-400">
            SYS // SELECT ARENA
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight leading-[1.08]">
            Choose a sport to enter
          </h1>
          <p className="text-xs sm:text-sm text-arena-400 leading-relaxed font-mono">
            Live scoreboards · telemetry · tables · lock match picks for XP
          </p>
        </div>

        {/* Tactical Bento Grid of Sports */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3.5">
          {SPORT_OPTIONS.map((sport, index) => {
            const Icon = sport.icon;
            const liveCount = slate.liveCounts[sport.id] || 0;
            const totalForSport = slate.all.filter((f) => f.sport === sport.id).length;
            const visited = scout.arenasVisited.includes(sport.id);

            return (
              <Link
                key={sport.id}
                to={`/sport/${sport.id}`}
                className={`hud-frame group relative rounded-2xl bg-arena-900 border border-white/[0.08] hover:border-white/[0.22] overflow-hidden p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${sport.spanClass}`}
              >
                {/* Soft Atmospheric Image Corner */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <img
                    src={sport.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover opacity-[0.14] group-hover:opacity-[0.22] group-hover:scale-[1.03] transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-arena-900 via-arena-900/85 to-arena-900/55" />
                </div>

                {/* Top Row: Icon + Status Pill */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center ${sport.iconBg}`}
                    >
                      <Icon className={`w-4 h-4 ${sport.iconColor}`} />
                    </div>
                    <span className="hidden sm:inline-block text-[10px] font-mono text-arena-500 border border-white/[0.06] bg-white/[0.02] px-1.5 py-0.5 rounded tabular-nums">
                      0{index + 1}
                    </span>
                    {visited && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-400/90"
                        title="Arena scanned (+25 XP)"
                      />
                    )}
                  </div>

                  {liveCount > 0 ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                      {liveCount} Live
                    </span>
                  ) : totalForSport > 0 ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono text-arena-400 bg-white/[0.04] border border-white/[0.07] tabular-nums">
                      {totalForSport} Events
                    </span>
                  ) : null}
                </div>

                {/* Bottom Content: Title, Description, Action */}
                <div className="relative z-10 mt-8 space-y-2">
                  <div className="flex items-end justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
                        {sport.name}
                      </h2>
                      <p className="text-xs text-arena-400 line-clamp-2 leading-relaxed">
                        {sport.tagline}
                      </p>
                    </div>

                    <span className="w-8 h-8 rounded-full bg-white/[0.05] group-hover:bg-white text-arena-300 group-hover:text-zinc-950 border border-white/[0.08] flex items-center justify-center transition-colors flex-shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2 text-[11px] font-mono text-arena-500">
                    <span className="truncate">{sport.leagues}</span>
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0 opacity-75 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: sport.accentHex }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Minimal Hint Footer */}
      <div className="relative z-10 max-w-5xl w-full mx-auto flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-arena-500">
        <span>
          Press{' '}
          <kbd className="px-1.5 py-0.5 rounded bg-arena-900 border border-white/[0.08] text-arena-300">
            1
          </kbd>
          –
          <kbd className="px-1.5 py-0.5 rounded bg-arena-900 border border-white/[0.08] text-arena-300">
            5
          </kbd>{' '}
          to enter
        </span>
        <span className="text-arena-700">·</span>
        <button
          type="button"
          onClick={() => setIsScoutOpen(true)}
          className="hover:text-white transition-colors tabular-nums"
        >
          Arenas scanned: {scout.arenasVisited.length}/5
        </button>
      </div>
    </div>
  );
};
