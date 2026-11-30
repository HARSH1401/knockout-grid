import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSports } from '../../context/useSports';

export const Footer: React.FC = () => {
  const { apiStatus } = useSports();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-arena-950 border-t border-white/[0.08] py-8 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <Link to="/" className="flex items-center gap-2 text-white font-display font-bold">
            <span className="w-6 h-6 rounded bg-white text-zinc-950 flex items-center justify-center text-[10px]">
              KG
            </span>
            <span>KnockoutGrid</span>
          </Link>
          <span className="text-zinc-700">|</span>
          <div className="flex flex-wrap items-center gap-3 text-arena-400">
            <Link to="/sport/football" className="hover:text-white transition-colors">
              Football
            </Link>
            <Link to="/sport/basketball" className="hover:text-white transition-colors">
              Basketball
            </Link>
            <Link to="/sport/racing" className="hover:text-white transition-colors">
              Racing
            </Link>
            <Link to="/sport/cricket" className="hover:text-white transition-colors">
              Cricket
            </Link>
            <Link to="/sport/combat" className="hover:text-white transition-colors">
              Combat
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-arena-500">
          <a
            href="https://www.espn.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-arena-300 transition-colors"
          >
            <span>ESPN</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span>·</span>
          <a
            href="https://openf1.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-arena-300 transition-colors"
          >
            <span>OpenF1</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span>·</span>
          <span>
            {apiStatus.dataSource === 'demo'
              ? 'Demo'
              : apiStatus.dataSource === 'fallback'
              ? 'Cached'
              : 'Live Sync'}
          </span>
          {apiStatus.lastSyncedAt && (
            <>
              <span>·</span>
              <span className="tabular-nums">{apiStatus.lastSyncedAt}</span>
            </>
          )}
          <button
            type="button"
            onClick={scrollToTop}
            className="ml-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-arena-900 hover:bg-arena-850 border border-white/[0.08] text-arena-300 hover:text-white transition-colors"
          >
            <ArrowUp className="w-3 h-3" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
