import React from 'react';
import { SportInfo } from '../../types/sports';
import { Trophy, Calendar, BarChart3, Users, Newspaper, Flame, Activity } from 'lucide-react';

interface SportHeroProps {
  sportInfo: SportInfo;
  activeTab: 'tournaments' | 'schedule' | 'standings' | 'teams' | 'news';
  onTabChange: (tab: 'tournaments' | 'schedule' | 'standings' | 'teams' | 'news') => void;
  liveMatchCount: number;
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
  liveMatchCount
}) => {
  const tabs: TabItem[] = [
    { id: 'tournaments', label: 'Tournaments & Leagues', icon: Trophy },
    { id: 'schedule', label: 'Schedule & Fixtures', icon: Calendar, badge: liveMatchCount > 0 ? `${liveMatchCount} Live` : undefined },
    { id: 'standings', label: 'Points Table & Standings', icon: BarChart3 },
    { id: 'teams', label: 'Teams & Athlete Rosters', icon: Users },
    { id: 'news', label: 'Dispatches & Analysis', icon: Newspaper }
  ];

  return (
    <div className="relative w-full rounded-3xl overflow-hidden border border-white/[0.08] bg-arena-900 shadow-2xl mb-8">
      {/* Background Banner with Gradient Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={sportInfo.bannerImage}
          alt={sportInfo.name}
          className="w-full h-full object-cover opacity-25 filter saturate-150 scale-105"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${sportInfo.gradient} opacity-80 mix-blend-multiply`} />
        <div className="absolute inset-0 bg-gradient-to-t from-arena-950 via-arena-950/70 to-transparent" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3.5 max-w-2xl">
            {/* Live Indicator / Category Badge */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-white border border-white/15 backdrop-blur-md flex items-center gap-1.5 shadow-sm">
                <span
                  className="w-2 h-2 rounded-full ring-2 ring-white/20"
                  style={{ backgroundColor: sportInfo.accentColor }}
                />
                Telemetry Channel
              </span>

              {liveMatchCount > 0 && (
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500 text-white flex items-center gap-1.5 animate-pulse shadow-lg shadow-rose-500/25">
                  <Flame className="w-3.5 h-3.5 fill-white" />
                  {liveMatchCount} In-Play Fixtures
                </span>
              )}
            </div>

            {/* Title & Subtext */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-display text-balance">
              {sportInfo.name}{' '}
              <span style={{ color: sportInfo.accentColor }}>Telemetry Arena</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              {sportInfo.tagline} — <span className="text-slate-400">{sportInfo.description}</span>
            </p>
          </div>

          {/* Metric Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-arena-950/85 p-4 rounded-2xl border border-white/[0.08] backdrop-blur-xl shadow-2xl">
            {sportInfo.metrics.map((m, idx) => (
              <div key={idx} className="text-center px-2 py-1">
                <div className="text-xl sm:text-2xl font-black font-mono text-white tabular-nums">
                  {m.value}
                </div>
                <div className="text-[11px] font-bold text-slate-200 uppercase tracking-wider mt-0.5">
                  {m.label}
                </div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">
                  {m.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="mt-8 pt-6 border-t border-white/[0.08] flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 active:scale-95 ${
                  isActive
                    ? 'bg-white text-arena-950 shadow-lg shadow-white/10 scale-[1.01]'
                    : 'bg-arena-950/70 hover:bg-arena-850 text-slate-300 hover:text-white border border-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-arena-950' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    isActive ? 'bg-rose-500 text-white' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
