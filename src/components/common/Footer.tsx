import React from 'react';
import { Swords, ExternalLink, Activity, ShieldCheck, ArrowUp, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-arena-950/90 border-t border-white/[0.08] py-14 px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 mt-24 relative z-10">
      <div className="max-w-[1760px] 2xl:max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 via-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-500/20 ring-1 ring-white/20">
              <Swords className="w-4 h-4 text-white" />
            </div>
            <span className="font-extrabold text-xl font-display tracking-tight text-white">
              KNOCKOUT<span className="text-rose-500">GRID</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-md leading-relaxed">
            Multi-sport telemetry and live analytics suite broadcasting real-time match telemetry, official tournament leaderboards, squad rosters, and breaking sports journalism.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href="https://www.api-football.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-arena-900/80 border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition-all"
            >
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
              <span>API-Sports Telemetry Feed</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <a
              href="https://reactbits.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-arena-900/80 border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition-all"
            >
              <Cpu className="w-3.5 h-3.5 text-rose-400" />
              <span>ReactBits Motion Suite</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Sports Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 font-display">
            Sports Channels
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-400">
            <li>
              <Link to="/sport/football" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                <span>Football (Soccer)</span>
              </Link>
            </li>
            <li>
              <Link to="/sport/basketball" className="hover:text-orange-400 transition-colors flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-orange-400" />
                <span>Basketball (NBA)</span>
              </Link>
            </li>
            <li>
              <Link to="/sport/formula1" className="hover:text-red-400 transition-colors flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-red-400" />
                <span>Formula 1 Championship</span>
              </Link>
            </li>
            <li>
              <Link to="/sport/cricket" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-blue-400" />
                <span>Cricket (IPL & World Cup)</span>
              </Link>
            </li>
            <li>
              <Link to="/sport/combat" className="hover:text-rose-400 transition-colors flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-rose-400" />
                <span>Combat (Boxing & MMA)</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Architecture & Telemetry Specs */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 font-display">
            Platform Telemetry
          </h4>
          <div className="space-y-3 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>React 19 + TypeScript 6 + Vite 8</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400 flex-shrink-0" />
              <span>GSAP 3D Shaders & Canvas Grids</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Zero-Downtime Telemetry Failover</span>
            </div>
            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-arena-900 hover:bg-arena-850 border border-white/10 text-slate-300 hover:text-white transition-all active:scale-95 shadow-sm"
              >
                <ArrowUp className="w-3.5 h-3.5 text-rose-400" />
                <span>Back to top</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p className="text-slate-400">
          © 2026 KnockoutGrid Telemetry Arena. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-slate-400 font-mono text-[11px] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            LIVE TELEMETRY: 12ms
          </span>
          <span>•</span>
          <span>POLL RATE: 30s</span>
        </div>
      </div>
    </footer>
  );
};
