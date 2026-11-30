import React from 'react';
import { SportInfo } from '../../types/sports';
import { Trophy, Calendar, BarChart3, Users, Newspaper } from 'lucide-react';

interface SportHeroProps {
  sportInfo: SportInfo;
  activeTab: 'tournaments' | 'schedule' | 'standings' | 'teams' | 'news';
  onTabChange: (tab: 'tournaments' | 'schedule' | 'standings' | 'teams' | 'news') => void;
  liveMatchCount: number;
  totalFixturesCount: number;
}

interface TabItem {
  id: 'tournaments' | 'schedule' | 'standings' | 'teams' | 'news';
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const SportHero: React.FC<SportHeroProps> = ({
  sportInfo,
  activeTab,
  onTabChange,
  liveMatchCount,
  totalFixturesCount,
}) => {
  const tabs: TabItem[] = [
    {
      id: 'schedule',
      label: 'Scoreboard',
      icon: Calendar,
      badge: liveMatchCount > 0 ? `${liveMatchCount}` : undefined,
    },
    { id: 'standings', label: 'Standings', icon: BarChart3 },
    { id: 'tournaments', label: 'Competitions', icon: Trophy },
    {
      id: 'teams',
      label:
        sportInfo.id === 'racing'
          ? 'Teams & Drivers'
          : sportInfo.id === 'combat'
          ? 'Champions & Contenders'
          : 'Teams & Rosters',
      icon: Users,
    },
    { id: 'news', label: 'Headlines', icon: Newspaper },
  ];

  return (
    <section className="hud-frame rounded-xl border border-white/[0.08] bg-arena-900 overflow-hidden mb-6">
      <div className="p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-medium bg-arena-950 text-arena-300 border border-white/[0.08]">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: sportInfo.accentColor }}
                />
                SYS // {sportInfo.name.toUpperCase()}
              </span>

              {liveMatchCount > 0 && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                  {liveMatchCount} Live
                </span>
              )}

              <span className="text-[11px] font-mono text-arena-500 tabular-nums">
                {totalFixturesCount} fixtures loaded
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-white font-display tracking-tight">
              {sportInfo.name}
            </h1>

            <p className="text-xs sm:text-sm text-arena-400 leading-relaxed">
              {sportInfo.description}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {sportInfo.metrics.map((m, idx) => (
              <div
                key={idx}
                className="px-3.5 py-2.5 rounded-lg bg-arena-950 border border-white/[0.06] min-w-[105px]"
              >
                <div className="text-base font-bold font-mono text-white tabular-nums leading-tight">
                  {m.value}
                </div>
                <div className="text-[11px] font-medium text-arena-300 mt-0.5 truncate">
                  {m.label}
                </div>
                <div className="text-[10px] text-arena-500 truncate">{m.subtext}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* v0 Underline Sub-Navigation */}
      <div
        role="tablist"
        aria-label={`${sportInfo.name} views`}
        className="px-4 sm:px-6 border-t border-white/[0.07] bg-arena-950/50 flex gap-1 overflow-x-auto no-scrollbar"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex items-center gap-2 px-3.5 py-3 text-xs font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${
                isActive
                  ? 'text-white border-white'
                  : 'text-arena-400 hover:text-zinc-200 border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-semibold bg-rose-500/20 text-rose-300 border border-rose-500/30 tabular-nums">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
