import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSports } from '../../context/SportsContext';
import { Search, Key, Swords, Trophy, Flame, Gauge, Shield, Menu, X, Radio } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { setIsSearchOpen, setIsSettingsOpen, apiStatus } = useSports();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sportsNav = [
    { id: 'football', name: 'Football', path: '/sport/football', icon: Trophy, activeColor: 'text-emerald-400', activeBg: 'bg-emerald-500/10 border-emerald-500/30' },
    { id: 'basketball', name: 'Basketball', path: '/sport/basketball', icon: Flame, activeColor: 'text-orange-400', activeBg: 'bg-orange-500/10 border-orange-500/30' },
    { id: 'formula1', name: 'Formula 1', path: '/sport/formula1', icon: Gauge, activeColor: 'text-red-400', activeBg: 'bg-red-500/10 border-red-500/30' },
    { id: 'cricket', name: 'Cricket', path: '/sport/cricket', icon: Shield, activeColor: 'text-blue-400', activeBg: 'bg-blue-500/10 border-blue-500/30' },
    { id: 'combat', name: 'Combat Sports', path: '/sport/combat', icon: Swords, activeColor: 'text-rose-400', activeBg: 'bg-rose-500/10 border-rose-500/30' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-arena-950/80 backdrop-blur-2xl border-b border-white/[0.08] transition-colors duration-200">
      <div className="max-w-[1760px] 2xl:max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-2xl p-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 via-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-500/25 group-hover:scale-105 group-active:scale-95 transition-all duration-300 ring-1 ring-white/20">
            <Swords className="w-5 h-5 text-white stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight font-display text-white">
                KNOCKOUT<span className="text-rose-500">GRID</span>
              </span>
              <span className="px-1.5 py-0.5 rounded-md text-[9px] font-mono font-extrabold tracking-wider bg-rose-500/15 text-rose-300 border border-rose-500/30">
                ARENA
              </span>
            </div>
            <p className="text-[10px] font-medium text-slate-400 tracking-wider uppercase -mt-0.5">
              Live Sports Telemetry
            </p>
          </div>
        </Link>

        {/* Desktop Sports Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-arena-900/80 p-1.5 rounded-full border border-white/[0.08] shadow-inner backdrop-blur-md">
          {sportsNav.map((s) => {
            const Icon = s.icon;
            const isActive = location.pathname === s.path;

            return (
              <Link
                key={s.id}
                to={s.path}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95 ${
                  isActive
                    ? `${s.activeBg} ${s.activeColor} shadow-sm border font-bold`
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.06] border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? s.activeColor : 'text-slate-400'}`} />
                <span>{s.name}</span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls (Search, API status, Mobile toggle) */}
        <div className="flex items-center gap-2.5">
          {/* Quick Search Trigger */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-arena-900/90 hover:bg-arena-850 border border-white/10 hover:border-white/20 text-slate-300 text-xs transition-all active:scale-95 group shadow-sm"
            title="Search teams, athletes, fixtures (⌘K / Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-400 transition-colors" />
            <span className="hidden sm:inline text-slate-300 font-medium">Search arena</span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-arena-950/80 text-slate-400 rounded-md border border-white/10 shadow-inner">
              ⌘K
            </kbd>
          </button>

          {/* API Key / Live Mode Status Indicator */}
          <button
            onClick={() => setIsSettingsOpen(true)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all active:scale-95 shadow-sm ${
              apiStatus.isConfigured
                ? 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                : 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border-amber-500/30'
            }`}
            title="Configure API-Sports telemetry keys or toggle live feed"
          >
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                apiStatus.isConfigured ? 'bg-emerald-400' : 'bg-amber-400'
              }`} />
              <span className={`relative inline-flex rounded-full h-2 w-2 ${
                apiStatus.isConfigured ? 'bg-emerald-500' : 'bg-amber-500'
              }`} />
            </span>
            <Key className="w-3.5 h-3.5" />
            <span className="hidden md:inline">
              {apiStatus.isConfigured ? 'Live API' : 'Demo Feed'}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-arena-900 border border-white/10 text-slate-300 hover:text-white active:scale-95 transition-all"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-arena-950/95 backdrop-blur-2xl border-b border-white/10 px-4 py-4 space-y-2 animate-fadeIn shadow-2xl">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 pb-1">
            Sports Channels
          </div>
          {sportsNav.map((s) => {
            const Icon = s.icon;
            const isActive = location.pathname === s.path;
            return (
              <Link
                key={s.id}
                to={s.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? `${s.activeBg} ${s.activeColor} border font-bold`
                    : 'text-slate-300 hover:bg-arena-900 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{s.name}</span>
                </div>
                {isActive && (
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-white/10">Active</span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};
