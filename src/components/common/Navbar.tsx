import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSports } from '../../context/useSports';
import { SportType } from '../../types/sports';
import { Search, SlidersHorizontal, Trophy, Flame, Gauge, Shield, Swords, Menu, X, RefreshCw, LayoutGrid } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { setIsSearchOpen, setIsSettingsOpen, setIsScoutOpen, scout, apiStatus, slate, isSyncing, refreshNow } = useSports();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sportsNav: {
    id: SportType;
    name: string;
    path: string;
    icon: React.ComponentType<{ className?: string }>;
    dotColor: string;
    activeClass: string;
  }[] = [
    { id: 'football', name: 'Football', path: '/sport/football', icon: Trophy, dotColor: 'bg-emerald-400', activeClass: 'bg-white/[0.08] text-white border-white/[0.14]' },
    { id: 'basketball', name: 'Basketball', path: '/sport/basketball', icon: Flame, dotColor: 'bg-orange-400', activeClass: 'bg-white/[0.08] text-white border-white/[0.14]' },
    { id: 'racing', name: 'Racing', path: '/sport/racing', icon: Gauge, dotColor: 'bg-red-400', activeClass: 'bg-white/[0.08] text-white border-white/[0.14]' },
    { id: 'cricket', name: 'Cricket', path: '/sport/cricket', icon: Shield, dotColor: 'bg-sky-400', activeClass: 'bg-white/[0.08] text-white border-white/[0.14]' },
    { id: 'combat', name: 'Combat', path: '/sport/combat', icon: Swords, dotColor: 'bg-rose-400', activeClass: 'bg-white/[0.08] text-white border-white/[0.14]' },
  ];

  const feedLabel =
    apiStatus.dataSource === 'demo'
      ? 'Demo'
      : apiStatus.dataSource === 'fallback'
      ? 'Cached'
      : 'Live';

  return (
    <header className="sticky top-0 z-40 w-full bg-arena-950/90 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Brand + Entry Gate Return */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md py-1"
            title="Back to sport selector"
          >
            <div className="w-7 h-7 rounded-md bg-white text-zinc-950 flex items-center justify-center font-display font-bold text-xs tracking-tight group-hover:bg-zinc-200 transition-colors">
              KG
            </div>
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white hidden sm:inline">
              KnockoutGrid
            </span>
          </Link>

          <span className="text-zinc-700 hidden sm:inline font-light">/</span>

          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-medium text-arena-400 hover:text-white hover:bg-white/[0.05] transition-colors"
            title="View all 5 sport arenas"
          >
            <LayoutGrid className="w-3 h-3" />
            <span>Arenas</span>
          </Link>
        </div>

        {/* Center: Internal Sport Switcher */}
        <nav
          aria-label="Switch sport arena"
          className="hidden lg:flex items-center gap-1 bg-arena-900 p-1 rounded-lg border border-white/[0.08]"
        >
          {sportsNav.map((s) => {
            const Icon = s.icon;
            const isActive = location.pathname === s.path;
            const liveCount = slate.liveCounts[s.id] || 0;

            return (
              <Link
                key={s.id}
                to={s.path}
                className={`flex items-center gap-2 px-3 py-1 rounded-md text-xs font-medium transition-colors border ${
                  isActive
                    ? s.activeClass
                    : 'text-arena-400 hover:text-zinc-100 hover:bg-white/[0.04] border-transparent'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? s.dotColor : 'bg-zinc-600'}`} />
                <Icon className="w-3.5 h-3.5 opacity-80" />
                <span>{s.name}</span>
                {liveCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/25 tabular-nums">
                    {liveCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsScoutOpen(true)}
            className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg bg-arena-900 hover:bg-arena-850 border border-white/[0.08] hover:border-white/[0.16] text-[11px] font-mono transition-colors"
            title={`Scout Rank: ${scout.tier.title} (${scout.xp} XP)`}
          >
            <span className="text-amber-400 font-semibold">L{scout.tier.level}</span>
            <span className="w-7 h-1 rounded-full bg-arena-850 overflow-hidden hidden md:block">
              <span
                className="block h-full bg-gradient-to-r from-amber-400 to-cyan-400 rounded-full"
                style={{ width: `${Math.max(8, scout.progressPct)}%` }}
              />
            </span>
            <span className="text-arena-200 tabular-nums">{scout.xp} XP</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-arena-900 hover:bg-arena-850 border border-white/[0.08] hover:border-white/[0.15] text-arena-400 hover:text-white text-xs transition-colors"
            title="Search matches, teams, athletes (⌘K / Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline-flex items-center px-1.5 py-0.2 text-[10px] font-mono bg-arena-950 text-arena-400 rounded border border-white/[0.08]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={refreshNow}
            disabled={isSyncing}
            className="p-1.5 rounded-lg bg-arena-900 hover:bg-arena-850 border border-white/[0.08] hover:border-white/[0.15] text-arena-400 hover:text-white disabled:opacity-60 transition-colors"
            title={apiStatus.lastSyncedAt ? `Synced at ${apiStatus.lastSyncedAt}. Refresh` : 'Refresh live feeds'}
            aria-label="Refresh live data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-white' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-arena-900 hover:bg-arena-850 border border-white/[0.08] hover:border-white/[0.15] text-xs font-medium text-arena-300 transition-colors"
            title="Feed diagnostics & settings"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                apiStatus.dataSource === 'demo'
                  ? 'bg-amber-400'
                  : apiStatus.dataSource === 'fallback'
                  ? 'bg-zinc-400'
                  : 'bg-emerald-400'
              }`}
            />
            <SlidersHorizontal className="w-3.5 h-3.5 sm:hidden" />
            <span className="hidden sm:inline font-mono text-[11px]">{feedLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-lg bg-arena-900 border border-white/[0.08] text-arena-300 hover:text-white transition-colors"
            aria-label="Switch sport menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Sport Switcher Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-arena-900 border-b border-white/[0.08] px-4 py-3 space-y-1 animate-fadeIn">
          <div className="text-[10px] font-mono uppercase tracking-wider text-arena-500 px-2 pb-1">
            Switch Sport
          </div>
          {sportsNav.map((s) => {
            const Icon = s.icon;
            const isActive = location.pathname === s.path;
            const liveCount = slate.liveCounts[s.id] || 0;

            return (
              <Link
                key={s.id}
                to={s.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                  isActive
                    ? s.activeClass
                    : 'text-arena-300 hover:bg-white/[0.04] hover:text-white border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? s.dotColor : 'bg-zinc-600'}`} />
                  <Icon className="w-3.5 h-3.5" />
                  <span>{s.name}</span>
                </div>
                {liveCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/25">
                    {liveCount} Live
                  </span>
                )}
              </Link>
            );
          })}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-arena-400 hover:text-white border-t border-white/[0.06] mt-2 pt-2.5"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Back to Sport Selector</span>
          </Link>
        </div>
      )}
    </header>
  );
};
